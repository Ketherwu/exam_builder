#### 1. 核心底层基础结构 (Base Contracts)
所有的题目和答案都**必须**包裹在以下基础结构中。这是系统流转的骨架，任何人不得修改。

```typescript
/**
 * 基础题目外壳 (BaseQuestionConfig)
 * 说明：这是后端传递给前端的单道题目的标准结构。
 * Agent 须知：前端在拿到这个对象时，主要根据 `question_type` 来决定渲染哪个组件。
 */
export interface BaseQuestionConfig<TContent = any, TEvalConfig = any> {
  // 【必填】题目的全局唯一标识符。前端在提交答案时必须原样带回此 ID。
  question_id: string;

  // 【必填】题型字符串枚举。前端路由组件的唯一凭证（例如：'SINGLE_CHOICE', 'AUDIO_SYNC', 'VIDEO_TAG'）。
  question_type: string;

  // 【必填】能力标签数组。代表这道题考察了用户的哪些能力（例如：['communication_skill', 'logic']）。前端仅做展示或直接忽略，无需处理。
  capability_tags: string[];

  // 【核心】题目的具体展现内容。
  // Agent 须知：这是一个泛型（TContent）。针对不同的 question_type，这里面的字段完全不同。你需要为新题型单独定义 Content 结构。
  content: TContent;

  // 【核心】自动判题配置。
  // 说明：后端用于自动算分的规则设定。前端通常不需要关心此字段的内容，直接作为黑盒透传或不展示即可。
  auto_eval_config: TEvalConfig;
}

/**
 * 基础答案外壳 (BaseAnswerData)
 * 说明：这是前端收集到用户作答后，单道题目的标准提交结构。
 */
export interface BaseAnswerData<TAnswer = any> {
  // 【必填】对应作答的题目 ID。必须与 BaseQuestionConfig 中的 question_id 完全一致。
  question_id: string;

  // 【核心】用户具体的作答结果。
  // Agent 须知：这也是一个泛型（TAnswer）。如果是单选题，这里可能只存一个选项ID；如果是实操题，这里可能存的是一段 JSON 坐标或音频切片时间。
  answer_data: TAnswer;

  // 【必填】时间戳（毫秒）。记录用户完成这道题具体操作的时间，后端用于校验耗时和防作弊。
  submit_timestamp: number;
}

/**
 * 最终交卷载荷 (ExamSubmissionPayload)
 * 说明：前端点击"交卷"按钮后，发送给 `POST /api/v1/exam/submit` 接口的整体数据。
 */
export interface ExamSubmissionPayload {
  // 【必填】本次考试会话的唯一 ID
  exam_id: string;

  // 【必填】当前答题人的用户 ID
  user_id: string;

  // 【必填】考卷中所有题目的作答结果集合
  answers: BaseAnswerData[];
}
```

---

#### 2. 题型 Content 与 Answer 具体定义

##### 单选题 (SINGLE_CHOICE)
```typescript
export interface SingleChoiceContent {
  text: string;           // 题干主文本
  options: Array<{        // 选项列表
    option_id: string;    // 选项的唯一ID (如 opt_a, opt_b)
    content: string;      // 选项的文本内容
  }>;
}

export interface SingleChoiceAnswer {
  selected_option_id: string; // 用户选中的选项ID
}

export interface SingleChoiceEvalConfig {
  correct_option_id: string;  // 正确选项ID
}
```

##### 多选题 (MULTIPLE_CHOICE)
```typescript
export interface MultipleChoiceContent {
  text: string;
  options: Array<{
    option_id: string;
    content: string;
  }>;
}

export interface MultipleChoiceAnswer {
  selected_option_ids: string[]; // 用户选中的所有选项ID
}

export interface MultipleChoiceEvalConfig {
  correct_option_ids: string[]; // 所有正确选项ID
  partial_score: boolean;       // 是否允许部分得分（漏选得半分）
}
```

##### 判断题 (TRUE_FALSE)
```typescript
export interface TrueFalseContent {
  text: string;           // 题干主文本
}

export interface TrueFalseAnswer {
  selected: boolean;      // 用户的判断 (true=对, false=错)
}

export interface TrueFalseEvalConfig {
  correct_answer: boolean; // 正确答案
  explanation: string;     // 解析说明
}
```

##### 填空题 (FILL_IN_BLANK)
```typescript
export interface FillInBlankContent {
  text: string;           // 题干文本，空白处用 ____ 标记
  blank_count: number;    // 空白数量
}

export interface FillInBlankAnswer {
  filled_values: string[]; // 用户填入的各个答案，按空白顺序排列
}

export interface FillInBlankEvalConfig {
  correct_answers: string[][]; // 每个空的可接受答案列表（支持多个正确表述）
  match_mode: 'exact' | 'keyword'; // 匹配模式
}
```

##### 简答题 (SHORT_ANSWER)
```typescript
export interface ShortAnswerContent {
  text: string;            // 题干主文本
}

export interface ShortAnswerAnswer {
  answer_text: string;     // 用户的作答文本
}

export interface ShortAnswerEvalConfig {
  reference_answer: string;   // 参考答案
  scoring_points: string[];   // 评分要点列表（可选）
}
```
