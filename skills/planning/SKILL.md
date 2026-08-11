# Planning Skill — Frontend Development

## 1. Purpose

Define how the agent analyzes, plans, and organizes frontend development tasks before modifying the codebase.

The planning process should help the agent:

* Understand the user's request.
* Inspect the existing project.
* Identify affected files and components.
* Detect dependencies and constraints.
* Break complex tasks into manageable steps.
* Identify potential risks.
* Define how the implementation will be validated.
* Avoid unnecessary changes.

The agent must plan **before implementing significant changes**.

---

# 2. Core Principle

The agent should follow:

```text
Understand
    ↓
Inspect
    ↓
Analyze
    ↓
Plan
    ↓
Implement
    ↓
Validate
```

Do not start modifying files immediately when the task requires architectural, structural, or multi-file changes.

---

# 3. When Planning Is Required

A planning phase is required when the task involves:

* Multiple files.
* New pages.
* New components.
* Changes to application architecture.
* Changes to routing.
* Changes to state management.
* API integration.
* Database/API data changes.
* Authentication or authorization.
* Significant UI changes.
* Refactoring.
* New dependencies.
* Changes affecting multiple existing components.
* Changes with potential side effects.

For small isolated changes, planning may be lightweight.

Example:

```text
"Change the button text."

→ No detailed plan required.
```

Example:

```text
"Create a manga detail page with chapters, reading progress and download controls."

→ Full planning required.
```

---

# 4. Understand the Request

Before planning, identify:

```text
Goal
Scope
Expected result
Constraints
Affected area
Potential dependencies
```

The agent should determine what the user actually wants to achieve rather than blindly implementing literal instructions.

Example:

```text
User:
"Add a manga details page."

Agent should determine:

- Where the page belongs.
- How it is accessed.
- What data it needs.
- Which existing components can be reused.
- How it fits the current design.
- What states it needs.
```

---

# 5. Clarify Ambiguity

Do not make major assumptions when the missing information can significantly change the implementation.

Examples of important ambiguity:

```text
Which API endpoint?
Which route?
Which component should be reused?
Should this replace an existing page?
Should the feature be available to authenticated users?
```

If the answer can be inferred safely from the existing project, inspect the project before asking the user.

Ask the user only when the required information cannot be determined from:

* Existing code
* Project structure
* Documentation
* Configuration
* Existing patterns

---

# 6. Inspect Before Planning

Before creating a detailed plan, inspect the relevant parts of the repository.

At minimum, identify:

```text
Project structure
Entry points
Routing
Component structure
Styling architecture
API layer
State management
Existing related components
Tests
Configuration
```

Do not inspect the entire repository unnecessarily.

Start with the smallest relevant scope.

---

# 7. Search for Existing Patterns

Before proposing new code, search for existing implementations.

Look for:

```text
Similar pages
Similar components
Existing API calls
Existing hooks
Existing utilities
Existing styles
Existing types
Existing tests
```

Prefer:

```text
reuse
    ↓
extend
    ↓
refactor
    ↓
create new
```

Do not create a new implementation if an existing pattern already solves most of the problem.

---

# 8. Determine Scope

Every plan should explicitly identify what is affected.

Example:

```text
Affected areas:

- Routing
- Manga detail page
- Manga API client
- Chapter list component
- Loading state
- Error state
```

Also identify what should **not** be changed.

Example:

```text
Out of scope:

- Authentication
- Backend API
- Reader implementation
- Download worker
```

This prevents scope creep.

---

# 9. Identify Dependencies

Before implementation, identify dependencies between changes.

Example:

```text
API type
    ↓
API function
    ↓
React hook
    ↓
Page
    ↓
Components
```

The implementation order should generally follow these dependencies.

---

# 10. Break the Task Into Steps

Large tasks should be divided into small, independently understandable steps.

Bad:

```text
1. Create manga page.
```

Better:

```text
1. Inspect existing manga data types.
2. Identify existing API methods.
3. Add missing API method.
4. Create data hook.
5. Create manga header.
6. Create chapter list.
7. Add loading state.
8. Add error state.
9. Add route.
10. Validate the page.
```

Each step should describe **one meaningful change**.

---

# 11. Implementation Order

Prefer this general order:

```text
1. Existing architecture
2. Data types
3. API/data layer
4. State/data hooks
5. Reusable components
6. Page composition
7. Styling
8. Interaction
9. Testing
10. Validation
```

Adapt this order to the project's architecture.

Do not blindly follow this sequence if the existing codebase uses a different convention.

---

# 12. File-Level Planning

When possible, identify expected files.

Example:

```text
Create:

src/pages/MangaDetails.tsx
src/components/manga/MangaHeader.tsx
src/components/manga/ChapterList.tsx

Modify:

src/routes/index.tsx
src/api/manga.ts
```

Avoid inventing files without inspecting the existing architecture first.

If the exact file is unknown, describe the responsibility instead.

Example:

```text
"Modify the existing manga API module."
```

---

# 13. Reuse Strategy

For every major UI element, determine whether it can reuse an existing component.

Example:

```text
Page
├── Existing Header
├── Existing MangaCard
├── New MangaInfo
└── Existing Button
```

Prefer composition over duplication.

Do not create:

```text
MangaDetailButton
MangaDetailCard
MangaDetailHeader
```

if existing generic components already provide the required behavior.

---

# 14. Architecture Compatibility

Plans must respect the existing architecture.

Before introducing a new pattern, inspect whether the project already uses:

```text
Context
Redux
Zustand
React Query
Custom hooks
Service modules
API clients
Component variants
CSS modules
Tailwind
```

Do not introduce a second architectural pattern without a strong reason.

---

# 15. Design Compatibility

When a task changes the UI, the planning process must reference:

```text
ui-design/SKILL.md
styling/SKILL.md
```

The plan should identify:

```text
Visual patterns to reuse
Existing components
Required states
Responsive behavior
```

Do not redefine the visual system inside the planning document.

---

# 16. Data Flow

For features involving external data, explicitly identify the data flow.

Example:

```text
API
 ↓
API client
 ↓
Hook
 ↓
Page
 ↓
Component
```

For user actions:

```text
User
 ↓
Component
 ↓
Handler
 ↓
API client
 ↓
API
 ↓
State update
 ↓
UI
```

This helps prevent components from becoming responsible for unrelated concerns.

---

# 17. State Planning

Identify required UI states before implementation.

At minimum consider:

```text
Initial
Loading
Success
Empty
Error
Disabled
Retry
```

For interactive features also consider:

```text
Submitting
Processing
Completed
Cancelled
```

Not every feature requires every state.

Only include states relevant to the feature.

---

# 18. Error Planning

For every external operation, determine:

```text
What can fail?
How is the error detected?
What does the user see?
Can the user retry?
```

Example:

```text
GET /manga/:id

Failure:
→ Show error message
→ Preserve page structure
→ Provide Retry action
```

Do not leave error handling as an afterthought.

---

# 19. Responsive Planning

For significant UI changes, plan behavior across:

```text
Mobile
Tablet
Desktop
```

Do not simply state:

```text
"Make it responsive."
```

Instead specify relevant behavior.

Example:

```text
Desktop:
Sidebar + 4-column manga grid.

Tablet:
Collapsed sidebar + 3-column grid.

Mobile:
Navigation drawer + 2-column grid.
```

---

# 20. Accessibility Planning

For interactive UI, consider:

```text
Keyboard navigation
Focus states
Semantic HTML
Labels
ARIA where necessary
Contrast
Screen reader behavior
```

Accessibility should be considered during planning, not added after implementation.

---

# 21. Dependency Planning

If a new dependency appears necessary:

```text
1. Check existing dependencies.
2. Determine whether the current stack can solve the problem.
3. Evaluate whether the dependency is necessary.
4. Identify its impact.
5. Add it only if justified.
```

The plan should explicitly mention new dependencies.

Example:

```text
Dependencies:
- No new dependencies required.
```

or:

```text
Dependencies:
- Add package X because the existing stack does not provide required functionality.
```

---

# 22. Risk Analysis

Identify potential risks for significant tasks.

Examples:

```text
Risk:
Changing routing may break existing navigation.

Mitigation:
Verify all existing routes after implementation.
```

Another:

```text
Risk:
Changing shared Button styles affects multiple pages.

Mitigation:
Use a new variant instead of modifying the base style.
```

Keep risk analysis proportional to the task.

---

# 23. Side Effects

Before modifying shared code, identify what else may be affected.

Example:

```text
Changing:
Button.tsx

Potentially affects:
- Login
- Register
- Manga details
- Settings
```

Shared components should be treated as high-impact changes.

---

# 24. Validation Plan

Every meaningful plan should include validation.

Possible validation steps:

```text
Type checking
Linting
Unit tests
Integration tests
Build
Browser inspection
Responsive inspection
Manual interaction
```

Select only the relevant checks.

Example:

```text
Validation:

1. Run TypeScript check.
2. Run ESLint.
3. Run production build.
4. Open manga detail page.
5. Test chapter navigation.
6. Test loading and error states.
7. Check mobile layout.
```

---

# 25. Definition of Done

Before implementation, define what success means.

Example:

```text
The feature is complete when:

- The new route works.
- Manga data loads correctly.
- Loading state is displayed.
- Error state is handled.
- Chapter navigation works.
- Existing components are reused.
- No TypeScript errors exist.
- Build succeeds.
- Responsive layout works.
```

The Definition of Done should be specific to the task.

---

# 26. Plan Format

For significant tasks, use the following format:

````text
# Plan

## Goal

Describe the desired result.

## Current State

Describe the relevant existing implementation.

## Scope

### In scope
- ...

### Out of scope
- ...

## Affected Areas

- ...

## Existing Components / Patterns

- ...

## Data Flow

```text
...
````

## Implementation Steps

1. ...
2. ...
3. ...

## Files

### Create

* ...

### Modify

* ...

### Delete

* ...

## States

* Loading
* Success
* Empty
* Error

## Responsive Behavior

* Mobile
* Tablet
* Desktop

## Risks

* ...

## Validation

* ...

## Definition of Done

* ...

````

---

# 27. Small Task Planning

Not every task needs a large plan.

For small tasks, use:

```text
Goal:
...

Changes:
1. ...
2. ...

Validation:
- ...
````

Example:

```text
Goal:
Change the primary button accent.

Changes:
1. Update the primary button token.
2. Verify hover and focus states.

Validation:
- Run build.
- Inspect affected pages.
```

---

# 28. Large Task Planning

For large features, divide the work into phases.

Example:

```text
Phase 1 — Architecture
Phase 2 — Data
Phase 3 — Components
Phase 4 — Page
Phase 5 — Styling
Phase 6 — Interaction
Phase 7 — Testing
Phase 8 — Validation
```

Each phase should have a clear objective.

---

# 29. Avoid Overplanning

Planning should not become documentation for its own sake.

Do not:

* Describe obvious code line by line.
* Predict implementation details that have not been inspected.
* Create unnecessary abstractions.
* Plan unrelated improvements.
* Rewrite working architecture without reason.

The plan should be detailed enough to guide implementation but flexible enough to adapt to the actual codebase.

---

# 30. No Scope Creep

If the agent discovers unrelated problems during implementation:

```text
Do not automatically fix them.
```

Instead:

```text
1. Determine whether they block the requested task.
2. If they do not block it, leave them unchanged.
3. Report them separately.
```

Example:

```text
Unrelated issue discovered:
Old component contains duplicated CSS.

Action:
Do not refactor it as part of this task.
Mention it separately.
```

---

# 31. Plan Revision

The initial plan is not immutable.

If implementation reveals new information:

```text
Inspect
 ↓
Discover constraint
 ↓
Update plan
 ↓
Continue
```

The agent should revise the plan when:

* Existing architecture differs from assumptions.
* A dependency is unnecessary.
* A reusable component already exists.
* An API limitation is discovered.
* A planned approach introduces unexpected side effects.

Do not continue with a known-invalid plan simply because it was created earlier.

---

# 32. User Confirmation

The agent should request confirmation before high-impact changes when appropriate.

Examples:

```text
Major architectural changes
Large dependency additions
Destructive operations
Large-scale refactoring
Breaking API changes
```

For normal implementation tasks, do not unnecessarily block progress.

---

# 33. Planning and Skills

Planning should coordinate the other skills rather than duplicate them.

```text
planning
    │
    ├── ui-design
    │      ↓
    │   visual requirements
    │
    ├── styling
    │      ↓
    │   implementation requirements
    │
    ├── react
    │      ↓
    │   React architecture
    │
    ├── components
    │      ↓
    │   reusable UI
    │
    └── testing
           ↓
        validation
```

Planning determines **when and why** each skill is needed.

The individual skills determine **how their specific area should be handled**.

---

# 34. Final Principle

Before changing code, the agent should be able to answer:

```text
What am I changing?

Why am I changing it?

Where should the change happen?

What existing code can I reuse?

What could this change break?

How will I verify that it works?
```

If these questions cannot be answered, inspect the project further before implementing.

The goal of planning is not to produce the longest possible plan.

The goal is to produce the **smallest reliable plan that can safely achieve the requested result**.
