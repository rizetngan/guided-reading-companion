# Product Requirements — Public Overview

> **Product:** 引领式阅读 · Guided Reading Companion  
> **Stage:** Product concept / MVP design  
> **Document type:** Public product overview

## 1. Product vision

Guided Reading Companion is an AI-guided reading experience that helps people use the books they already own to work through real-world problems.

Instead of asking AI to summarize a whole book or provide a generic answer, readers bring a specific situation, read the most relevant original passages, and use contextual guidance to adapt the book's ideas to their own circumstances.

**Promise:** Read with purpose. Turn knowledge into action.

## 2. Problem statement

Readers often know that a book may help with a challenge, but face three obstacles:

1. **Finding the starting point is difficult.** A full book is too large to navigate when the problem is urgent.
2. **Generic answers lack personal context.** Direct AI advice may not reflect the reader's situation or the source author's actual method.
3. **Insight does not automatically become action.** Summaries and passive consumption rarely produce a plan that fits the reader's next move.

The product connects a real problem to selected source passages, guided reflection, and a practical outcome.

## 3. Target users and initial use case

### Target users

People dealing with workplace and management challenges who have access to a relevant digital book and want to apply its ideas to a situation they are facing.

### Initial MVP scenario

Preparing for a difficult conversation, such as:

- Raising a concern or request with a manager.
- Giving constructive feedback to a direct report.
- Resolving a disagreement with a colleague.
- Setting expectations or boundaries in a working relationship.

The first release focuses on one scenario family so that the end-to-end reading and action-planning experience can be evaluated clearly.

## 4. Core user journey

1. **Describe the situation.** The reader explains the problem or selects a suggested scenario.
2. **Set available time.** The reader may indicate how much time they have; the reading route adapts accordingly.
3. **Provide a book.** The reader uploads an EPUB or text-based PDF.
4. **Prepare a focused route.** The system identifies relevant passages and arranges them around the structure of the intended plan.
5. **Read and reflect.** At each step, the reader can state an initial approach, read a short original passage, and revise their thinking with optional guidance.
6. **Build the plan.** The system organizes the reader's revised thinking into a personalized action plan with source references.
7. **Continue reading (optional).** After addressing the immediate problem, the reader may follow a broader route through the book.

## 5. Functional scope

| Area | MVP intent |
|---|---|
| Book input | Accept reader-provided EPUB and text-based PDF files. |
| Book preparation | Read the supplied book and prepare problem-relevant reading material. |
| Problem entry | Offer a small set of suggested scenarios and free-form problem description. |
| Time-aware route | Adjust the amount of reading to the time the reader has available. |
| Guided steps | Structure each step around a transition, an optional first attempt, a short source passage, and a revision into the plan. |
| Reading view | Keep original text central; provide optional contextual guidance and passage selection help. |
| Source evidence | Link plan elements to their supporting original passages. |
| Personalized plan | Capture the goal, the other person's likely perspective, opening language, possible reactions and responses, method steps, conditions, and pitfalls. |
| Method card | Provide a compact reusable version of the method. |
| Whole-book route | Offer an optional continuation path after the immediate problem is addressed. |

## 6. Product behavior

- The reader is not tested and does not need to prove comprehension to continue.
- The reader may skip any step or request a plan without completing every prompt.
- The product should encourage engagement with key original passages without forcing a rigid reading sequence.
- Guidance should be available on demand and should not interrupt ordinary reading.
- The final plan should reflect the reader's own context and revised thinking, not merely restate generic advice.

## 7. MVP boundaries

The initial MVP does not include:

- Account registration, subscription, points, or payment flows.
- A public book catalogue or external book-service integrations.
- Scanned-book OCR.
- Social reading, community features, or multi-user collaboration.
- A full-featured e-reader with extensive annotation, typography, and theme controls.
- Cross-book synthesis or long-term reader personalization.
- Role-play simulation of the difficult conversation.

## 8. Platform and input direction

- **Initial platform:** Web / PWA.
- **Supported input formats:** EPUB and text-based PDF.
- **Book source:** files supplied by the reader.
- **Initial content domain:** workplace communication and management.

## 9. Success definition

The experience is useful when the reader has clarified the problem or obtained a next step they can act on. Completing every guided step is not required for success. The product should nevertheless make the relevant original passages compelling and useful enough that readers choose to engage with them.

## 10. Privacy direction

The product direction prioritizes local-first handling of original book content, purpose-limited temporary processing when required, separation of personal derived data, and user-controlled deletion. These are product requirements for future architecture and implementation, not claims that a production security system already exists.

## 11. Current status

This repository contains the public product direction and MVP design. It does not yet contain a production implementation. Interface images in the repository are concept illustrations only.

[executed on device: appledeMacBook-Pro.local (3931b947-2b37-4ca8-b3e8-9d8d44e81839)]