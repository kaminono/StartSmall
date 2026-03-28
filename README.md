# 先做一点

帮你把压人的任务，拆成今天愿意开始的一步。一个适合线下活动演示的轻量任务拆解工具。

## 功能特点

- 输入你想做的任务和当前状态（时间、精力、情绪）
- AI 帮你分析阻力来源，找出最小的第一步
- 给出 15 分钟内可执行的具体计划
- 支持"再轻一点"重新生成更简单的版本
- 历史记录管理，标记完成
- 温和、克制、不施压的设计风格

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

然后在浏览器打开 http://localhost:5173

## 配置 API Key

1. 点击右上角设置图标
2. 输入你的 MiniMax API Key
3. 选择使用的模型（默认：MiniMax-M2.7-highspeed）
4. 确认 Base URL 配置正确
5. 点击保存

### 获取 MiniMax API Key

1. 访问 [MiniMax 控制台](https://platform.minimaxi.com/)
2. 注册/登录账号
3. 在 API Keys 页面创建新的 API Key
4. 复制 Key 并填入设置

## 技术栈

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- MiniMax API（Anthropic 兼容接口）

## 接口说明

本项目使用 MiniMax 提供的 Anthropic 兼容接口：

- **Base URL**: `https://api.minimaxi.com/anthropic`
- **端点**: `/v1/messages`
- **方法**: POST
- **认证**: `x-api-key` header

请求格式符合 Anthropic Messages API 规范，包含 `model`、`messages`、`max_tokens` 等字段。
