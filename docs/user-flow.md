# User Flow

This document describes the intended MVP journey from a real-world challenge to a personalized action plan.

## End-to-end journey

```mermaid
flowchart TD
    A[Enter a real workplace problem] --> B{Choose a suggested scenario or describe it}
    B --> C[Set available reading time]
    C --> D[Upload EPUB or text-based PDF]
    D --> E[Prepare the book and identify relevant passages]
    E --> F[Create a focused reading route]
    F --> G[Transition: explain where the passage fits]
    G --> H[Reader shares an initial approach - optional]
    H --> I[Read the original passage]
    I --> J[Open contextual guidance if useful]
    J --> K[Revise the approach into the plan]
    K --> L{More plan sections?}
    L -- Yes --> G
    L -- No --> M[Review key passages and personal takeaway]
    M --> N[Receive personalized action plan and method card]
    N --> O[Optionally continue along the whole-book route]
```

## Entry: start with a real situation

The reader describes what they need to handle. The system may suggest three to five scenarios based on the uploaded book, while keeping free-form input available. For the first MVP, suggestions are centered on difficult workplace conversations.

The reader can also indicate the time available. A short window leads to a focused route through the most relevant passages; without a time limit, the fuller route is available.

## Preparation: make the book usable

After upload, the system prepares the book for the selected problem. The interface should make the preparation state understandable without exposing technical implementation details. The reader can see that the book is being analyzed and that relevant passages and a reading route are being assembled.

## Guided step: four beats

Each step is organized around four beats:

1. **Transition** — explain where the passage appears in the book and why it is relevant to this part of the plan.
2. **Initial approach** — invite the reader to say what they would do or say. This is optional and is not a knowledge test.
3. **Original passage** — let the reader read a short, relevant section of the book. Optional guidance nodes appear beside meaningful points and expand only when opened.
4. **Revise into the plan** — help the reader adapt their initial approach using the method in the passage. Show the source evidence and allow the reader to return to the surrounding text.

Steps are ordered by the structure of the action plan. Because relevant passages may be in different chapters, each transition provides enough context to make the change of location feel intentional.

## Completion: turn reading into an action plan

At the end of the guided route, the reader receives:

- The goal of the upcoming conversation.
- The other person's likely situation and concerns.
- Suggested opening language and key points to communicate.
- Possible reactions and ways to respond.
- The method's steps, supporting passages, conditions, and pitfalls.
- A compact method card that can be reused in a future situation.

The reader can revisit key passages, leave a personal takeaway or unresolved question, and continue reading the book if desired.

## Reader control

- Every prompt can be skipped.
- The reader can request the plan directly.
- No forced quiz, completion streak, or pressure-oriented remaining-step counter is required.
- Guidance should not automatically turn pages or interrupt the original reading flow.

## Flow states to design for

| State | User-facing behavior |
|---|---|
| Uploading | Show a clear upload state and supported formats. |
| Preparing | Explain that the book and relevant passages are being prepared. |
| Ready | Present the selected scenario and the first reading step. |
| Reading | Keep the original passage primary and guidance secondary. |
| Revising | Capture the reader's revised approach in the relevant plan section. |
| Completed | Present the personalized plan, source links, and method card. |
| Continue reading | Offer the next relevant chapter or broader book route without pressure. |

[executed on device: appledeMacBook-Pro.local (3931b947-2b37-4ca8-b3e8-9d8d44e81839)]