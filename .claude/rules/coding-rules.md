# Coding rules

These rules apply to every change in this repository, by people and by agents alike.
How each rule maps onto this Next.js codebase is described in `CLAUDE.md` under "Rules → this repo".

## Architecture

- Follow a strict layered architecture.
- Keep business logic separated from presentation and data access layers.
- Prefer composition over duplication.
- Follow the DRY (Don't Repeat Yourself) principle.
- Design features with scalability and maintainability in mind.
- Keep modules loosely coupled and highly cohesive.
- Shared functionality should live in shared libraries/packages and be reused across applications.

## Code quality

- Functions should have a single responsibility.
- A function should ideally not exceed 50-100 lines. Split complex logic into smaller functions.
- Avoid deeply nested conditions (if/else, loops, ternaries).
- Prefer early returns over nested condition blocks.
- Use meaningful and self-explanatory names for variables, functions, and files.
- Remove dead code, commented code, and unused imports.
- Avoid magic strings and magic numbers; use constants or enums.

## Type safety

- Reuse existing interfaces/types whenever available.
- Never redefine an existing type.
- Shared types should be exported from common libraries.
- Avoid using `any` unless absolutely necessary.
- Prefer explicit typing for public APIs and shared modules.

## Error handling

- Never silently swallow errors.
- Handle exceptions consistently.
- Use centralized error handling patterns.
- Return meaningful error messages.
- Log errors with sufficient context.

## Configuration

- Environment variables should be used for configurable values.
- No hardcoded secrets, API keys, URLs, or credentials.
- Third-party integrations should be isolated in dedicated service modules.

## Backend

### Controllers

Controllers should only:

- Validate requests.
- Call services.
- Return responses.

No business logic in controllers. No database queries in controllers.

### Services

- All business logic belongs in the service layer.
- Services orchestrate workflows and business rules.
- Services may call multiple repositories or external services.

### Repositories

- Database access must only exist in repositories.
- Repositories should contain query logic only.
- No business rules in repositories.

## Frontend

### Component architecture

- Use a component-based architecture.
- Components should be small and reusable.
- Separate business logic from UI components.
- Shared UI components belong in the shared component library (`src/components/ui`).

### State management

- Keep state as close as possible to where it is used.
- Avoid unnecessary global state.
- Use memoization only when needed.
- Avoid prop drilling when state management solutions are more appropriate.

### Styling

- Each component/page should have its own style file.
- Follow a consistent styling approach across all applications.
- Avoid inline styles unless dynamically required.
- Reuse design tokens, theme values, and shared styles.

### API communication

- API calls should be isolated in service layers.
- Components should not directly call APIs.
- Centralize request handling and error handling.
- Use typed API responses.

### Performance

- Use lazy loading for routes and large modules.
- Implement skeleton loaders where applicable.
- Optimize long lists (virtualization or pagination).
- Avoid unnecessary re-renders.
- Use code splitting when appropriate.

## Dependency rules

- Apps should depend on libraries.
- Libraries should not depend on apps.
- Avoid circular dependencies.
- Keep library boundaries strict.
