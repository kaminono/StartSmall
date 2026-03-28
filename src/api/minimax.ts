import type { AIResult, Settings, TaskInput } from '../types';
import { getSystemPrompt, getUserPrompt, getGentleUserPrompt } from '../prompts';

export class APIError extends Error {
  statusCode?: number;
  isNetworkError?: boolean;

  constructor(message: string, statusCode?: number, isNetworkError?: boolean) {
    super(message);
    this.name = 'APIError';
    this.statusCode = statusCode;
    this.isNetworkError = isNetworkError;
  }
}

function parseAIResponse(text: string): AIResult {
  const cleaned = text.trim();

  let jsonStr = cleaned;
  const jsonMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (jsonMatch) {
    jsonStr = jsonMatch[1];
  }

  jsonStr = jsonStr.replace(/^[\s\S]*?({[\s\S]*})[\s\S]*$/, '$1');

  try {
    const parsed = JSON.parse(jsonStr);

    if (
      !parsed.friction_source ||
      !parsed.starter_action ||
      !parsed.fifteen_min_plan ||
      !parsed.minimum_goal ||
      !parsed.gentle_message ||
      !parsed.reflection_question
    ) {
      throw new Error('Missing required fields');
    }

    return {
      friction_source: String(parsed.friction_source),
      starter_action: String(parsed.starter_action),
      fifteen_min_plan: Array.isArray(parsed.fifteen_min_plan)
        ? parsed.fifteen_min_plan.slice(0, 3)
        : parsed.fifteen_min_plan,
      minimum_goal: String(parsed.minimum_goal),
      gentle_message: String(parsed.gentle_message),
      reflection_question: String(parsed.reflection_question),
    };
  } catch (e) {
    throw new APIError(`JSON 解析失败: ${e instanceof Error ? e.message : '未知错误'}`);
  }
}

interface MiniMaxContentBlock {
  type: 'text' | 'thinking';
  text?: string;
  thinking?: string;
}

interface MiniMaxResponse {
  id: string;
  type: string;
  role: string;
  model: string;
  content: MiniMaxContentBlock[];
  usage?: {
    input_tokens: number;
    output_tokens: number;
  };
  stop_reason?: string;
  base_resp?: {
    status_code: number;
    status_msg: string;
  };
}

function extractTextFromResponse(data: unknown): string {
  if (typeof data === 'string') return data;

  if (Array.isArray(data)) {
    return data.map(item => extractTextFromResponse(item)).join('');
  }

  if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>;

    if (typeof obj.text === 'string') return obj.text;
    if (typeof obj.content === 'string') return obj.content;

    if (Array.isArray(obj.content)) {
      const response = obj as unknown as MiniMaxResponse;
      if (response.content && Array.isArray(response.content)) {
        const textBlocks = response.content.filter(
          (block: MiniMaxContentBlock) => block.type === 'text' && block.text
        );
        return textBlocks.map((block: MiniMaxContentBlock) => block.text || '').join('');
      }
      return obj.content.map((item: unknown) => extractTextFromResponse(item)).join('');
    }

    if (Array.isArray(obj.choices)) {
      const choice = obj.choices[0] as Record<string, unknown>;
      if (choice) {
        if (typeof choice.text === 'string') return choice.text;
        if (typeof choice.message === 'string') return choice.message;
        if (choice.message && typeof choice.message === 'object') {
          const msg = choice.message as Record<string, unknown>;
          if (typeof msg.content === 'string') return msg.content;
        }
      }
    }
  }

  return '';
}

export async function generateTaskBreakdown(
  input: TaskInput,
  settings: Settings,
  gentleMode: boolean = false,
  previousResult?: AIResult
): Promise<AIResult> {
  if (!settings.apiKey) {
    throw new APIError('请先在设置中配置 API Key');
  }

  // 使用代理路径避免 CORS 问题（开发环境），生产环境直接使用 baseUrl
  const isDev = import.meta.env.DEV;
  const baseUrl = isDev ? '/api/minimax' : settings.baseUrl.replace(/\/$/, '');
  const url = `${baseUrl}/v1/messages`;

  const systemPrompt = getSystemPrompt();
  const userPrompt = gentleMode && previousResult
    ? getGentleUserPrompt(input, previousResult)
    : getUserPrompt(input);

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt }
  ];

  const requestBody: Record<string, unknown> = {
    model: settings.model || 'MiniMax-M2.7-highspeed',
    max_tokens: 2000,
    temperature: 0.8,
    messages,
  };

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': settings.apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(requestBody),
    });
  } catch {
    throw new APIError(
      '网络请求失败，请检查网络连接',
      undefined,
      true
    );
  }

  if (!response.ok) {
    let errorMessage = `请求失败 (${response.status})`;
    try {
      const errorData = await response.json();
      if (errorData.error?.message) {
        errorMessage = errorData.error.message;
      } else if (errorData.base_resp?.status_msg) {
        errorMessage = errorData.base_resp.status_msg;
      }
    } catch {
      // Ignore parsing errors
    }

    if (response.status === 401) {
      errorMessage = 'API Key 无效，请检查设置';
    } else if (response.status === 429) {
      errorMessage = '请求过于频繁，请稍后重试';
    } else if (response.status === 400) {
      errorMessage = '请求格式有误，请检查模型设置';
    }

    throw new APIError(errorMessage, response.status);
  }

  const data = await response.json();
  const responseText = extractTextFromResponse(data);

  if (!responseText) {
    throw new APIError('API 返回内容为空');
  }

  return parseAIResponse(responseText);
}
