# Product Requirements — Guided Reading Companion

> **Product:** Guided Reading Companion · 引导式阅读
> **Product model:** Book-first, choice-led guided reading
> **Current deliverable:** Bilingual interactive demo on GitHub Pages
> **Planned product input:** Reader-owned EPUB and text-based PDF

## 1. Product vision

Guided Reading Companion helps people understand the books they already own through contextual, choice-led reading.

The reader brings a book. The experience keeps the author's original text at the center, then introduces lightweight questions at meaningful points. Readers choose an interpretation, compare perspectives, connect an idea to a situation, or decide what to explore next. Each choice provides context and can open a related passage.

**The outcome is deeper understanding, not a generated task list.**

## 2. Product principles

1. **Reader-owned books first.** The reader's own library is the primary content source. A public catalogue is not the product's center.
2. **Original text first.** The book remains visible and readable. AI explanations support the source; they do not replace it.
3. **Choice before typing.** The main reading loop uses two-to-four clear options. Free-form notes are optional and secondary.
4. **Guidance, not testing.** A choice is a way to explore an idea, not a scored answer. No grades, streaks, rankings, or blocked progression.
5. **Branches serve understanding.** A selected option can recommend a related passage, alternative perspective, or deeper explanation.
6. **Reader controls the pace.** Skip a prompt, hide guidance, move through the contents, revisit a passage, or read without guidance.
7. **Insights, not action plans.** The session preserves key ideas, selected perspectives, source highlights, and a reading trail. It does not turn reading into tasks.
8. **Traceable explanations.** Every guided question and explanation is tied to a specific source passage and its surrounding context.
9. **Privacy by design.** Personal books and reading records remain reader-controlled. Minimize retention and provide clear deletion and export paths.

## 3. Target users and core job

Readers who own or can provide digital books and want to understand ideas more deeply than passive reading or a generic AI summary allows.

The first demonstration uses original material about communication and understanding. This is sample content, not a restriction on the product's future subject areas.

## 4. Core reading loop

1. **Open the library.** The reader sees their own books and can resume a previous reading position.
2. **Choose a reading direction.** For example: understand the key ideas, explore a concept in depth, or compare perspectives.
3. **Read the original passage.** The reader sees the chapter context and full passage.
4. **Meet a contextual prompt.** A lightweight question appears beside or immediately after the relevant passage.
5. **Choose an option.** Two to four options express distinct interpretations or reading interests.
6. **Receive a grounded response.** Explain why the chosen perspective matters, refer back to the source, and suggest a meaningful next passage.
7. **Continue freely.** Follow the suggested branch, continue linearly, skip the prompt, or hide guidance.
8. **Review reading insights.** Revisit key ideas, selected perspectives, saved passages, and the reading trail.

## 5. Interaction types

| Type | Purpose | Expected behavior |
|---|---|---|
| Understanding choice | Explore the meaning of a source idea | Explain how the selected interpretation relates to the passage |
| Perspective comparison | Notice differences between viewpoints | Show what each perspective emphasizes and what it may overlook |
| Situation connection | Connect an abstract idea to a concrete context | Explain the connection without prescribing an action |
| Further exploration | Let the reader choose what to investigate next | Open a relevant passage, concept, or counter-perspective |

Each prompt has two to four options. A prompt is optional and never blocks access to the original text.

## 6. Book input and library

The planned product is centered on reader-provided books.

- **EPUB:** import and render chapters, navigation, and text using a mature EPUB reader component.
- **Text-based PDF:** extract and display selectable text with page references.
- **Scanned PDF / OCR:** outside the first MVP.
- **Library:** locally managed books, reading position, bookmarks, and session history.
- **Resume:** reopen a book at the last reading position.
- **Remove:** reader-controlled deletion of a book and its derived reading data.

The current public demo intentionally uses one built-in original sample book. It does not pretend to upload or parse a user's files.

## 7. Reading insights

The end-of-session view may contain:

- A concise synthesis of the main ideas encountered.
- The reader's selected interpretations and perspectives.
- Saved original passages with chapter references.
- The route taken through the book.
- Questions or concepts the reader chose to explore further.
- Links back to the exact source passages.

No action plan, task list, deadline, or productivity score is generated.

## 8. AI and content architecture

The future AI layer may help identify concepts, propose contextual prompts, explain options, and select related passages. It must return structured content tied to source anchors.

Suggested content model:

```text
Book
  └── Chapter
       └── Passage (stable source anchor)
            ├── Original text
            ├── Context
            └── Guided node
                 ├── Type
                 ├── Question
                 ├── Options
                 ├── Grounded feedback
                 └── Related passage IDs
```

The demo uses curated, pre-authored material with the same shape. It makes no live AI request and requires no API key.

## 9. MVP boundaries

Included in the product direction:
- Reader-owned EPUB and text-based PDF input.
- A personal library and reading-position persistence.
- Original-text-first reader.
- Contextual, choice-led guided prompts.
- Related passage navigation.
- Bookmarks and reading insights.
- Bilingual interface foundations.

Not in the first MVP:
- Public book marketplace or catalogue.
- Scanned-book OCR.
- Social reading or collaboration.
- Gamification, scores, streaks, or leaderboards.
- Task generation, action plans, or workplace productivity workflows.
- Subscription and payment.
- Cross-book knowledge graph or long-term AI personalization.

## 10. Success measures

Measure reading quality rather than task completion:

- Time spent with original passages.
- Prompt participation and skip rates.
- Branch-follow rate after a choice.
- Saved passage and insight usage.
- Return-to-book and resume rate.
- Reader feedback on whether the guidance improved understanding.

Do not rank readers by correctness or speed.

## 11. Demo status

The GitHub Pages demo is a functional, bilingual prototype using one original sample book, three chapters, nine passages, and pre-authored guided nodes. It supports reading-direction selection, choice feedback, related-passage navigation, bookmarks, reading trail, insights, and Markdown export.

It does not yet include EPUB/PDF upload, a persistent personal library, or live AI services.
