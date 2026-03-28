import type { AIResult } from '../types';

export const mockResult: AIResult = {
  friction_source: '这个任务太大了，想到要完成它就觉得很累。大脑自动把它标记成了「难以完成的怪物」。',
  starter_action: '先把桌上的东西收拾一下，只需要收拾5分钟。不用收拾干净，只是让桌面能放下一本书就行。',
  fifteen_min_plan: [
    '打开书，翻到第一章',
    '读第一段话',
    '把觉得有用的一个句子划出来',
  ],
  minimum_goal: '今天就读一页书。就一页。读完之后，你想做什么都可以。',
  gentle_message: '你不需要一下子做完整件事。只需要开始一小步，剩下的明天再说也没关系。',
  reflection_question: '读完那一页之后，感觉怎么样？是不是没有想象中那么可怕？',
};

export const exampleTasks = [
  {
    task: '写毕业论文，感觉永远写不完',
    availableTime: '30分钟',
    energy: 'low',
    emotion: '有些焦虑',
    goalLevel: 'easy',
    allowBreak: true,
  },
  {
    task: '准备跳槽面试，内容太多不知道从何开始',
    availableTime: '60分钟',
    energy: 'medium',
    emotion: '平静',
    goalLevel: 'medium',
    allowBreak: true,
  },
  {
    task: '整理房间，越堆越乱完全不想动',
    availableTime: '45分钟',
    energy: 'low',
    emotion: '压力山大',
    goalLevel: 'easy',
    allowBreak: true,
  },
  {
    task: '学习新技能，觉得自己学不会',
    availableTime: '25分钟',
    energy: 'medium',
    emotion: '低落',
    goalLevel: 'easy',
    allowBreak: false,
  },
];

export const timeOptions = ['15分钟', '25分钟', '45分钟', '60分钟', '90分钟', '更久'];

export const energyOptions = [
  { value: 'high', label: '充沛' },
  { value: 'medium', label: '一般' },
  { value: 'low', label: '疲惫' },
];

export const emotionOptions = [
  { value: '平静', label: '平静' },
  { value: '有些焦虑', label: '有些焦虑' },
  { value: '压力山大', label: '压力山大' },
  { value: '低落', label: '低落' },
];

export const goalLevelOptions = [
  { value: 'easy', label: '能开始就好' },
  { value: 'medium', label: '正常推进' },
  { value: 'hard', label: '尽量完成' },
];
