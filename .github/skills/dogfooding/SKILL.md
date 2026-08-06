---
name: dogfooding
description: 'Critically dogfood an app, feature, or prototype and report blunt product feedback. Use when testing fun, friction, clarity, replay value, onboarding, payoff, mobile behavior, or whether a product feels worth using beyond basic correctness.'
argument-hint: 'What should be dogfooded? Include the app, feature, or flow to test.'
user-invocable: true
---

# Dogfooding

Use this skill to test a working product like a critical internal user, not just a bug checker. The goal is to answer whether the experience is usable, engaging, and worth repeating.

## When To Use

- The user wants product feedback, not just implementation review.
- The task is to test a local app or preview build end to end.
- The focus is fun, energy, payoff, clarity, replay value, or user friction.
- The user wants blunt dogfooding notes from real interaction with the product.

## What This Produces

- A short statement of overall product quality from actual use.
- Critical findings about friction, confusion, weak payoff, or missing loops.
- Notes on whether the experience feels fun, sticky, social, or disposable.
- Concrete improvement suggestions ranked by likely impact.

## Procedure

1. Establish the most concrete testing anchor.
   - Prefer the running local app, dev server URL, preview page, or a clearly named feature.
   - If the app is not reachable, identify the minimal step needed to run it before testing.

2. Confirm the app is actually running.
   - Check the current task or terminal output instead of assuming the preview is fresh.
   - Open the app in the browser and verify the initial screen renders.

3. Form one falsifiable product hypothesis before broad exploration.
   - Example: "This flow is functional but may feel flat because it lacks payoff after completion."
   - Pick one cheap check that could disconfirm that hypothesis.

4. Walk the main user path first.
   - Start where a new user starts.
   - Complete the shortest plausible core loop.
   - Note whether the UI explains itself without outside narration.

5. Probe for the moment of value.
   - Force the success state, win state, completion state, or main output.
   - Check whether the experience becomes more satisfying, or merely ends.

6. Test one or two adjacent failure or handoff paths.
   - Try restart, back, refresh, replay, undo, or resume.
   - On touch-heavy products, test whether interaction is too easy to misfire.
   - On responsive UIs, test at least one phone-sized viewport.

7. Evaluate as a product, not just a build.
   - Separate basic correctness from actual appeal.
   - Ask whether the digital layer adds value over a simpler offline version.
   - Look for missing tension, weak reward, unclear stakes, or low replay value.

8. Report findings in descending order of product risk.
   - Lead with what makes the experience less fun, less clear, or less worth returning to.
   - Then mention what is solid enough to keep.
   - End with the few highest-leverage improvements.

## Decision Points

- If the product cannot be exercised directly, report the blocker and gather the minimum available evidence instead of inventing impressions.
- If the app is technically correct but emotionally flat, prioritize product feedback over code-level praise.
- If multiple areas are weak, focus on the main loop, payoff, and replay value before polish issues.
- If the user asks specifically about fun, judge the experience as entertainment or social software, not merely as a functional UI.

## Quality Checks

- Did you interact with the real product rather than reviewing code only?
- Did you verify at least one success path and one adjacent edge path?
- Did you comment on engagement, payoff, and repeatability, not only defects?
- Did you distinguish what works from what feels weak?
- Did you give direct, actionable criticism instead of generic approval?

## Response Shape

Use a concise structure:

1. Overall verdict.
2. What works.
3. What feels weak or unfun.
4. Highest-leverage next improvements.

Be blunt, specific, and evidence-based.