# AGENTS

Purpose: help coding agents become productive quickly in this repository.

## Fast Start Checklist

- Use Node.js 22 or newer.
- Install dependencies: `npm install`
- Required verification before finishing implementation work:
  - `npm run lint`
  - `npm run test`
  - `npm run build`
- For local development: `npm run dev` (Vite default: http://localhost:5173)

## Project Map

- Entry and app routing by game state: [src/App.tsx](src/App.tsx)
- Core game state and persistence logic: [src/hooks/useBingoGame.ts](src/hooks/useBingoGame.ts)
- Presentational game screen: [src/components/GameScreen.tsx](src/components/GameScreen.tsx)
- Board generation and bingo rules: [src/utils/bingoLogic.ts](src/utils/bingoLogic.ts)
- Question content: [src/data/questions.ts](src/data/questions.ts)
- Unit tests for bingo logic: [src/utils/bingoLogic.test.ts](src/utils/bingoLogic.test.ts)

## Architecture Conventions

- Keep game rules pure in utilities. Put React state/effects in hooks/components.
- Preserve the existing split:
  - Hook owns lifecycle and persistence.
  - Components render UI from props and callbacks.
- Persisted game state uses versioned localStorage data. If schema changes, update validation and migration strategy in [src/hooks/useBingoGame.ts](src/hooks/useBingoGame.ts).
- Do not break free-space behavior (center square is always marked).

## Frontend And Styling Guidance

- For design-heavy UI tasks, follow: [.github/instructions/frontend-design.instructions.md](.github/instructions/frontend-design.instructions.md)
- Before writing Tailwind, follow: [.github/instructions/tailwind-4.instructions.md](.github/instructions/tailwind-4.instructions.md)

## Existing Custom Agents

- TDD orchestrator and roles live in [.github/agents](.github/agents)
- Quiz and UI-focused helpers also live there for delegated workflows

## Documentation Links

- Main project overview and run/build instructions: [README.md](README.md)
- Workshop setup and context engineering: [workshop/01-setup.md](workshop/01-setup.md)
- Workshop design workflow: [workshop/02-design.md](workshop/02-design.md)
- Contribution policy and CLA: [CONTRIBUTING.md](CONTRIBUTING.md)

## Pitfalls To Avoid

- Skipping the lint/test/build gate before concluding a change.
- Mixing game-rule logic into UI components instead of utility and hook layers.
- Editing Tailwind patterns without checking v4 guidance first.
