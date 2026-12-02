---
name: new-component
description: Scaffold a rule-compliant CampusDrop React component with its own SCSS Module and a unit test. Use when the user asks for a new UI primitive or feature component, e.g. "/new-component ui Tooltip" or "/new-component store FilterSheet".
argument-hint: "<ui|landing|store|cart|checkout|layout> <ComponentName>"
---

# New component

Arguments: `$ARGUMENTS`, meaning a layer (`ui` or a feature area) and a PascalCase name.

1. **Reuse first**: search `src/components/ui`, `src/lib`, `src/types` and `src/styles/_mixins.scss` for
   something that already does the job. If it exists, propose extending it instead and stop.
2. **Location**:
   - `ui` → `src/components/ui/<Name>/<Name>.tsx` + `<Name>.module.scss` (a generic primitive with no
     product knowledge).
   - a feature area → `src/components/feature/<area>/<Name>.tsx` + `<Name>.module.scss`.
3. **Component**:
   - A Server Component unless it needs state, effects or event handlers.
   - Explicit props interface; reuse types from `src/types`.
   - No `fetch`: data comes from props, or from a typed function in `src/services/*`.
   - Constants come from `src/lib/constants.ts`.
   - TSDoc only if exported for reuse beyond its folder.
4. **Styles**:
   - Start the module with `@use "mixins" as *;`.
   - Mobile-first, using `@include bp("md")` for larger screens.
   - Only `var(--token)` values: no hex colours, and no inline styles unless the value is dynamic.
   - Animate only transform and opacity.
5. **Test**: `tests/unit/<Name>.test.tsx` with Testing Library. Render it, and query by role or label.
6. **Check**: `npm run lint && npm run lint:styles && npm run typecheck && npm test`.
7. Report the created files and show a one-line usage example.
