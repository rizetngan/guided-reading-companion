# User Flow — Book-first Guided Reading

## End-to-end journey

```mermaid
flowchart TD
    A[Open personal library] --> B[Choose a book]
    B --> C[Choose a reading direction]
    C --> D[Read original passage]
    D --> E{Contextual guide available?}
    E -- No --> F[Continue reading]
    E -- Yes --> G[Choose an interpretation or perspective]
    G --> H[Receive source-grounded feedback]
    H --> I{Choose what to do next]
    I -- Follow related idea --> J[Open related passage]
    I -- Continue in order --> F
    I -- Skip / hide guide --> F
    J --> D
    F --> K[Review reading insights]
    K --> L[Resume or continue the book]
```

## 1. Library and entry

The reader's own books are the primary product entry.

- Show book cover, title, author, last reading position, and saved state.
- Provide a clear import action for EPUB and text-based PDF in the full product.
- Allow the reader to resume a book without repeating setup.
- Keep the reading direction optional. It should personalize the route, not create a task.

**Demo behavior:** show one built-in original sample book. Make clear that the online prototype uses curated content; do not display a fake upload control.

## 2. Choose a reading direction

Offer a small set of clear choices, such as:

- Understand the key ideas.
- Explore a concept in depth.
- Compare different perspectives.

The choice may influence the first recommended passage and later suggestions. The reader can change direction at any time.

## 3. Read the original passage

- Preserve chapter title, section position, and surrounding context.
- Keep original text visually dominant.
- Mark a relevant sentence subtly when useful.
- Allow normal reading without requiring a prompt response.
- Keep previous / next passage and chapter navigation accessible.

## 4. Contextual guided node

A guided node appears near the passage it refers to.

### Node structure

1. A short type label.
2. One focused question.
3. Two to four selectable options.
4. An explanation for the selected option.
5. One or more related passage suggestions.

### Interaction states

| State | Behavior |
|---|---|
| Unanswered | Show the question and options; no pressure to respond |
| Selected | Highlight the selected option and explain its perspective |
| Follow-up | Offer a related passage or another angle |
| Skipped | Keep the reader in the original text flow |
| Guide hidden | Preserve a reading-only layout; allow the guide to be reopened |
| Revisiting | Restore the previous choice and reading position |

The response must not be framed as a score, grade, or pass/fail judgment.

## 5. Reading branches

A selected option may suggest a different passage based on the idea the reader wants to explore.

- Explain why the next passage is related.
- Keep the chapter and source location visible.
- Preserve a clear way back to the previous passage.
- Never force a branch; linear reading remains available.
- Avoid dead ends. Every passage retains a way to continue or return to the contents.

## 6. Reading insights

The reading-insights view collects:

- Key ideas from the sample or source book.
- Selected interpretations and perspectives.
- Saved original passages.
- The reading trail, in the order visited.
- Links back to source passages.

It does not create tasks, deadlines, action plans, or productivity scores.

## 7. State persistence

Persist locally in the prototype:

- Current reading direction.
- Current passage.
- Visited passage IDs.
- Selected options.
- Bookmarks.
- Whether the guidance panel is visible.

Language switching must preserve this state. Refreshing the page should resume the last session.

## 8. Accessibility and responsive behavior

- All choices are real buttons with visible focus and selected states.
- Support keyboard navigation and semantic headings.
- Respect reduced-motion preferences.
- At desktop widths, use a chapter rail, reading column, and guidance panel.
- At narrow widths, stack the chapter navigation, reading text, and guidance card vertically.
- Do not require horizontal scrolling for the reading content or choices.
