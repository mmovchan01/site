# Путь Крыма — visual system

## Product and audience

An educational history-and-geography guide for curious readers, students, and teachers. Its core action is to follow a dated event, understand its location and context, then move on. This is a **Read / Explore** surface: clarity and trust lead; the subject supplies the character.

## Visual direction

**Coastal field atlas.** Think of a modern museum's map room: cool chalk paper, the dark ink of a maritime chart, restrained mineral red, and brass reserved for milestones. The homepage opens with an editorial introduction beside the source map; the chronology's route and dated entries carry the signature. Decoration should never compete with evidence or reading.

Use the existing Crimea emblem and content as the subject-specific elements. Do not add generic dashboards, gradients, glass blur, decorative grids, or stacks of same-shaped cards. Prefer grouped lists, clear dividers, and cards only where a separate action or information unit needs its own surface.

## Tokens

| Role | Value | Use |
|---|---|---|
| Sea ink | `#17475b` | Primary navigation and action |
| Deep ink | `#192e38` | Main text and headings |
| Sea mist | `#f1f5f3` | Secondary surface |
| Chalk | `#fcfdfb` | Reading surface |
| Slate | `#687b80` | Supporting text |
| Mineral red | `#a83f45` | Rare emphasis / state |
| Brass | `#a88745` | Milestones and provenance |
| Rule | `rgba(25,46,56,.15)` | Separators and full outlines |

Dark mode uses deep blue-green surfaces and cool, high-contrast text; keep semantic color roles consistent.

## Type and layout

- Georgia for historical headlines and dates; system sans-serif for controls and long UI copy. No remote font request.
- Sentence case; no decorative all-caps eyebrow above a heading.
- A single clear page title, readable body measure, and generous separation between unrelated sections.
- Timeline dates and event titles form a two-column reading rhythm on wide screens and a stacked rhythm on phones.
- Keep the page background static, the app surface opaque, and motion limited to feedback for a user action.

## Interaction

- A timeline entry reveals its detail only when opened; one action should have one clear visual response.
- Search and era filters stay close to the timeline they affect.
- Preserve visible keyboard focus, touch-sized controls, reduced-motion support, and readable dark mode.
