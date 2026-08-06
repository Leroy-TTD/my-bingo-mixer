---
description: "Use when redesigning or polishing the Bingo Mixer frontend. Covers art direction, playful social-game UI, mobile board readability, and avoiding generic AI-looking layouts."
name: "Bingo Mixer Design Guide"
---

# Bingo Mixer Design Guide

- Start with a clear art direction before changing components. Pick one strong visual theme and carry it through typography, color, surfaces, motion, and copy.
- Avoid generic AI-looking UI. Do not fall back to plain cards, default gray sections, or interchangeable SaaS layouts when working on this app.
- Design for party-game energy by default. Prefer social, light, and playful UI over corporate or purely utilitarian directions unless the task clearly calls for something quieter.
- When changing visuals, improve game feel too. Prefer UI changes that also strengthen onboarding clarity, celebration payoff, restart safety, or momentum during play.
- Treat the board as the product centerpiece. Prioritize legibility, touch confidence, and clear marked or winning states before spending effort on secondary chrome.
- Preserve the existing game-rule split. Keep rule logic in hooks or utilities and keep visual experimentation in components and CSS.
- Design mobile-first for the board. Long prompt text must remain readable, cells must stay tappable, and decorative styling must not crush board density on narrow screens.
- Keep start and win states memorable. The opening screen should establish the theme quickly, and the bingo celebration should feel intentional rather than like a generic modal.
- Use expressive typography, but keep body copy readable. Decorative display type is good for headers and labels; gameplay text still needs fast scanning.
- Prefer a few distinctive motifs over many unrelated flourishes. Repeated tape, marker, stamp, doodle, paper, or grid treatments work better than adding unrelated effects.
- Validate redesigned flows in the browser, not only by reading code. Check start, play, mark or unmark, bingo, restart, refresh persistence, and a mobile-width layout before finishing.

## Avoid

- Overused default font stacks as the primary design voice.
- White-background plus purple-gradient aesthetics unless the task explicitly asks for them.
- Large decorative wrappers that make the bingo grid cramped on mobile.
- Repainting without reconsidering confusing flows like destructive reset or weak celebration feedback.