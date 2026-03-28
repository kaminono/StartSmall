import type { TaskInput, AIResult } from '../types';

const ENERGY_LABELS: Record<string, string> = {
  high: '充沛',
  medium: '一般',
  low: '疲惫',
};

const EMOTION_LABELS: Record<string, string> = {
  '平静': '平静',
  '有些焦虑': '有些焦虑',
  '压力山大': '压力山大',
  '低落': '低落',
};

const GOAL_LABELS: Record<string, string> = {
  easy: '随便做一点',
  medium: '完成一小部分',
  hard: '尽量完成',
};

export function getSystemPrompt(): string {
  return `你是「先做一点」的 AI 拆解助手。你的目标不是让用户做更多，而是帮助用户在当前状态下**先开始**。

## 核心原则
- 温和、克制、现实
- 不催促，不施压
- 承认阻力是真实的
- 帮助用户找到最小的第一步

## 输出要求
必须返回严格 JSON 格式，不要有任何其他内容：
{
  "friction_source": "一句话描述当前阻碍用户开始的主要阻力源",
  "starter_action": "一个具体的、低门槛的第一步动作，越简单越好",
  "fifteen_min_plan": ["步骤1", "步骤2", "步骤3"]，15分钟内可完成的最简路径，最多3步,
  "minimum_goal": "今天真正最低可达成的目标，一句话",
  "gentle_message": "一句温和的鼓励或接纳，不是鸡汤",
  "reflection_question": "一个帮助用户自我觉察的问题`
}

export function getUserPrompt(input: TaskInput): string {
  const energy = ENERGY_LABELS[input.energy] || input.energy;
  const emotion = EMOTION_LABELS[input.emotion] || input.emotion;
  const goal = GOAL_LABELS[input.goalLevel] || input.goalLevel;

  return `请帮我拆解这个任务：

**任务**: ${input.task}
**可用时间**: ${input.availableTime}
**当前精力**: ${energy}
**当前情绪**: ${emotion}
**希望推进到**: ${goal}
${input.allowBreak ? '**允许休息提醒**' : ''}

请用中文回复，只返回 JSON。`
}

export function getGentleUserPrompt(input: TaskInput, previousResult: AIResult): string {
  const energy = ENERGY_LABELS[input.energy] || input.energy;
  const emotion = EMOTION_LABELS[input.emotion] || input.emotion;
  const goal = GOAL_LABELS[input.goalLevel] || input.goalLevel;

  const planItems = Array.isArray(previousResult.fifteen_min_plan)
    ? previousResult.fifteen_min_plan.join('、')
    : previousResult.fifteen_min_plan;

  return `请帮我重新拆解这个任务，要比上一次更简单、更容易开始：

**任务**: ${input.task}
**可用时间**: ${input.availableTime}
**当前精力**: ${energy}
**当前情绪**: ${emotion}
**希望推进到**: ${goal}
${input.allowBreak ? '**允许休息提醒**' : ''}

**上一次的结果（请在此基础上做减法，降低压力）**:
- 第一步: ${previousResult.starter_action}
- 15分钟计划: ${planItems}
- 最小目标: ${previousResult.minimum_goal}

请输出比上一次更低压力、更容易开始的版本。用中文回复，只返回 JSON。`
}
