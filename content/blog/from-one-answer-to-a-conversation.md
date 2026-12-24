---
title: From one answer to a conversation
date: 2026-12-15
summary: Many mental health datasets hold one question and one answer. For my thesis, we turned them into full conversations with a language model.
thumbnail: /uploads/from-one-answer-to-a-conversation.webp
thumbnailAlt: One long chat message becoming a conversation of many short ones
topics: [NLP, LLM]
sample: true
---

People rarely explain a problem in one message. They say a little, get a question back, and say more. Many datasets for mental health chatbots do not look like that. They hold one long message and one long reply.

My undergraduate thesis, with Asif Abrar and Shajeed Hossain, starts with that gap.

## Rewriting the data

We used Psych8k, a dataset of question and answer pairs. Gemini 2.0 Flash rewrote each pair as a conversation of at least ten messages. The prompt set a few rules:

- The patient does not repeat the whole story in the first message.
- The psychiatrist asks follow-up questions.
- No new details appear. If something is missing, the psychiatrist asks.

The last rule matters most. A model that fills gaps with invented symptoms would teach the next model to do the same.

## Training on it

We fine-tuned Llama 3.1 8B Instruct on 6,425 of these conversations. We used LoRA, which trains a small set of extra weights and leaves the original ones alone. That made it possible on a single Tesla T4 GPU.

## Testing it

Reading every conversation by hand does not scale, so we used models for both sides of the test:

| Role    | Model                             |
| ------- | --------------------------------- |
| Patient | Llama 3.3 70B                     |
| Judges  | DeepSeek-R1, Qwen 2.5 and Gemma 3 |

Each judge scored the conversations on six qualities, such as safety and empathy.

This is research, not a medical tool. The [thesis page](/research/mental-health-dialogue) has the full method and the code.
