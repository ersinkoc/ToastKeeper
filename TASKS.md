# ToastKeeper - Implementation Tasks

## Phase 1: Project Setup & Configuration

### Task 1.1: Initialize Project Structure
**Priority**: HIGH
**Estimated Time**: 30 minutes
**Dependencies**: None

Create the complete directory structure:

```
toastkeeper/
├── src/
│   ├── index.ts
│   ├── types.ts
│   ├── core/
│   ├── render/
│   ├── themes/
│   ├── styles/
│   ├── adapters/
│   └── utils/
├── tests/
├── examples/
└── website/
```

**Deliverables**:
- [ ] Directory structure created
- [ ] Initial empty files created

---

### Task 1.2: Create package.json
**Priority**: HIGH
**Estimated Time**: 15 minutes
**Dependencies**: Task 1.1

Create package.json with:
- Package metadata
- Zero dependencies
- Build scripts
- Test configuration
- TypeScript configuration

**Deliverables**:
- [ ] package.json created
- [ ] Dependencies section empty
- [ ] Build scripts configured

---

### Task 1.3: Setup TypeScript Configuration
**Priority**: HIGH
**Estimated Time**: 15 minutes
**Dependencies**: Task 1.2

Create tsconfig.json with:
- Strict mode enabled
- Module resolution
- Output configuration
- Declaration generation

**Deliverables**:
- [ ] tsconfig.json created
- [ ] Strict mode enabled
- [ ] Path mapping configured

---

### Task 1.4: Setup Build Configuration (tsup)
**Priority**: HIGH
**Estimated Time**: 20 minutes
**Dependencies**: Task 1.3

Create tsup.config.ts with:
- Multiple entry points (index, react, headless)
- ESM + CJS output
- TypeScript declarations
- Tree-shaking enabled
- Minification

**Deliverables**:
- [ ] tsup.config.ts created
- [ ] Build command works
- [ ] Output under 3KB target

---

### Task 1.5: Setup Testing Configuration (Vitest)
**Priority**: HIGH
**Estimated Time**: 20 minutes
**Dependencies**: Task 1.3

Create vitest.config.ts with:
- Test environment
- Coverage configuration
- Mock setup
- Test file patterns

**Deliverables**:
- [ ] vitest.config.ts created
- [ ] Coverage threshold set to 100%
- [ ] Test command works

---

### Task 1.6: Create Base CSS Styles
**Priority**: MEDIUM
**Estimated Time**: 30 minutes
**Dependencies**: Task 1.1

Create base CSS files:
- base.css: Toast container and base styles
- animations.css: Animation keyframes

**Deliverables**:
- [ ] src/styles/base.css created
- [ ] src/styles/animations.css created
- [ ] All animation types defined

---

## Phase 2: Core Types & Utilities

### Task 2.1: Implement Core Types (src/types.ts)
**Priority**: HIGH
**Estimated Time**: 45 minutes
**Dependencies**: Phase 1 Complete

Define all TypeScript interfaces and types:
- Toast interface
- ToastOptions interface
- ToastAction interface
- ToasterConfig interface
- ThemeConfig interfaces
- Event types
- Animation types
- Position types

**Deliverables**:
- [ ] All interfaces defined
- [ ] Type exports complete
- [ ] No any types used
- [ ] Strict mode compliant

---

### Task 2.2: Create ID Generator (src/utils/id.ts)
**Priority**: HIGH
**Estimated Time**: 10 minutes
**Dependencies**: Task 2.1

Implement unique ID generation:
- Counter-based
- Prefix support
- TypeScript types

**Deliverables**:
- [ ] generateId() function
- [ ] Tests for ID uniqueness
- [ ] Export in index.ts

---

### Task 2.3: Create DOM Utilities (src/utils/dom.ts)
**Priority**: HIGH
**Estimated Time**: 20 minutes
**Dependencies**: Task 2.1

Implement DOM helper functions:
- createElement()
- appendChild()
- removeElement()
- addClass()
- removeClass()
- hasClass()

**Deliverables**:
- [ ] All helper functions
- [ ] TypeScript types
- [ ] Tests for all functions

---

### Task 2.4: Create Position Calculator (src/utils/position.ts)
**Priority**: HIGH
**Estimated Time**: 30 minutes
**Dependencies**: Task 2.1

Implement position utilities:
- Calculate container positions (6 positions)
- Offset handling
- Z-index management

**Deliverables**:
- [ ] getPositionStyles() function
- [ ] All 6 positions supported
- [ ] Tests for each position

---

## Phase 3: Core System Implementation

### Task 3.1: Implement Toast Entity (src/core/toast.ts)
**Priority**: HIGH
**Estimated Time**: 60 minutes
**Dependencies**: Task 2.1

Create Toast class with:
- Constructor with validation
- Computed properties (isPaused, progress, isExpired)
- Update method (immutable updates)
- Time tracking

**Deliverables**:
- [ ] Toast class implemented
- [ ] All properties validated
- [ ] Time calculations accurate
- [ ] 100% test coverage

---

### Task 3.2: Implement Timer Manager (src/core/timer.ts)
**Priority**: HIGH
**Estimated Time**: 45 minutes
**Dependencies**: Task 3.1

Create TimerManager class:
- Start/stop/pause/resume timers
- Time calculation
- Cleanup methods

**Deliverables**:
- [ ] TimerManager class
- [ ] Pause/resume functionality
- [ ] Memory leak prevention
- [ ] 100% test coverage

---

### Task 3.3: Implement Event Emitter (src/core/events.ts)
**Priority**: HIGH
**Estimated Time**: 30 minutes
**Dependencies**: Task 2.1

Create EventEmitter class:
- on/off methods
- emit functionality
- Multiple listeners support
- Unsubscribe capability

**Deliverables**:
- [ ] EventEmitter class
- [ ] All event types supported
- [ ] Type-safe handlers
- [ ] 100% test coverage

---

### Task 3.4: Implement Queue Manager (src/core/queue.ts)
**Priority**: HIGH
**Estimated Time**: 90 minutes
**Dependencies**: Task 3.1, Task 3.2, Task 3.3

Create ToastQueue class:
- Add/remove toasts
- Stack behavior (stack, queue, replace)
- maxVisible enforcement
- Gap handling
- Expand on hover

**Deliverables**:
- [ ] ToastQueue class
- [ ] All stack behaviors
- [ ] Queue management
- [ ] 100% test coverage

---

### Task 3.5: Implement Toaster Factory (src/core/toaster.ts)
**Priority**: HIGH
**Estimated Time**: 120 minutes
**Dependencies**: Task 3.1, Task 3.2, Task 3.3, Task 3.4

Create createToaster() function:
- Configuration merging
- Method implementations:
  - show()
  - success()
  - error()
  - warning()
  - info()
  - loading()
  - custom()
  - promise()
  - update()
  - dismiss()
  - dismissAll()
  - pause()
  - resume()
  - pauseAll()
  - resumeAll()
  - isActive()
  - getAll()
  - getById()
  - on()
  - off()
  - destroy()

**Deliverables**:
- [ ] Full Toaster API implemented
- [ ] Promise toast support
- [ ] Event system integration
- [ ] 100% test coverage

---

## Phase 4: Rendering System

### Task 4.1: Implement Container Manager (src/render/container.ts)
**Priority**: HIGH
**Estimated Time**: 60 minutes
**Dependencies**: Task 2.4

Create ContainerManager class:
- Create/destroy containers
- Position management
- Multiple containers support
- Style application

**Deliverables**:
- [ ] ContainerManager class
- [ ] All 6 positions supported
- [ ] Style handling
- [ ] 100% test coverage

---

### Task 4.2: Implement Toast Renderer (src/render/toast.ts)
**Priority**: HIGH
**Estimated Time**: 90 minutes
**Dependencies**: Task 3.1, Task 4.1

Create ToastRenderer class:
- DOM element creation
- Content rendering (title, message, icon)
- Action buttons rendering
- Progress bar rendering
- Theme application
- Custom class/style handling

**Deliverables**:
- [ ] ToastRenderer class
- [ ] All toast types
- [ ] Customization support
- [ ] 100% test coverage

---

### Task 4.3: Implement Animation Engine (src/render/animation.ts)
**Priority**: HIGH
**Estimated Time**: 60 minutes
**Dependencies**: Task 4.2

Create AnimationEngine class:
- Enter animations
- Exit animations
- 4 animation types (slide, fade, pop, none)
- Direction handling (based on position)
- Promise-based completion

**Deliverables**:
- [ ] AnimationEngine class
- [ ] All animation types
- [ ] Direction mapping
- [ ] 100% test coverage

---

### Task 4.4: Implement Progress Bar (src/render/progress.ts)
**Priority**: MEDIUM
**Estimated Time**: 45 minutes
**Dependencies**: Task 4.2

Create ProgressBar manager:
- Update progress visually
- Time-based calculation
- Pause/resume handling
- Custom colors

**Deliverables**:
- [ ] ProgressBar updates
- [ ] Time calculations
- [ ] Pause/resume support
- [ ] 100% test coverage

---

## Phase 5: Theme System

### Task 5.1: Create Light Theme (src/themes/light.ts)
**Priority**: MEDIUM
**Estimated Time**: 30 minutes
**Dependencies**: Task 2.1

Implement light theme:
- All toast types
- Color definitions
- Icon definitions

**Deliverables**:
- [ ] LightTheme constant
- [ ] All toast types
- [ ] Color scheme

---

### Task 5.2: Create Dark Theme (src/themes/dark.ts)
**Priority**: MEDIUM
**Estimated Time**: 30 minutes
**Dependencies**: Task 5.1

Implement dark theme:
- All toast types
- Dark color scheme
- Icon definitions

**Deliverables**:
- [ ] DarkTheme constant
- [ ] All toast types
- [ ] Color scheme

---

### Task 5.3: Create Presets (src/themes/presets.ts)
**Priority**: MEDIUM
**Estimated Time**: 60 minutes
**Dependencies**: Task 5.1, Task 5.2

Implement style presets:
- default
- minimal
- rich
- bordered

**Deliverables**:
- [ ] All presets
- [ ] Different styling approaches
- [ ] Configuration objects

---

### Task 5.4: Create Theme Engine (src/themes/index.ts)
**Priority**: MEDIUM
**Estimated Time**: 45 minutes
**Dependencies**: Task 5.1, Task 5.2, Task 5.3

Implement theme utilities:
- Theme selection
- System preference detection (auto)
- Theme merging
- Rich colors handling

**Deliverables**:
- [ ] Theme resolver
- [ ] Auto theme detection
- [ ] Merge functionality
- [ ] 100% test coverage

---

## Phase 6: Headless Mode

### Task 6.1: Implement State Store (src/headless/store.ts)
**Priority**: HIGH
**Estimated Time**: 60 minutes
**Dependencies**: Task 3.4, Task 3.5

Create StateStore class:
- Subscribe/unsubscribe
- State management
- Listener notifications
- Reactivity

**Deliverables**:
- [ ] StateStore class
- [ ] Subscription system
- [ ] State updates
- [ ] 100% test coverage

---

### Task 6.2: Implement Headless Toaster (src/headless/index.ts)
**Priority**: HIGH
**Estimated Time**: 90 minutes
**Dependencies**: Task 3.5, Task 6.1

Create createHeadlessToaster() function:
- State store integration
- Queue management
- Timer management
- Event system
- Full API (no DOM)

**Deliverables**:
- [ ] Headless toaster
- [ ] Full API without rendering
- [ ] State subscription
- [ ] 100% test coverage

---

## Phase 7: React Adapter

### Task 7.1: Create React Context (src/adapters/react/context.ts)
**Priority**: HIGH
**Estimated Time**: 45 minutes
**Dependencies**: Task 3.5

Create React context:
- Context creation
- Provider component
- Context hook

**Deliverables**:
- [ ] ToastContext
- [ ] ToastProvider component
- [ ] useToastContext hook

---

### Task 7.2: Implement useToaster Hook (src/adapters/react/hooks/useToaster.ts)
**Priority**: HIGH
**Estimated Time**: 30 minutes
**Dependencies**: Task 7.1

Implement useToaster hook:
- Context access
- TypeScript types
- Error handling

**Deliverables**:
- [ ] useToaster hook
- [ ] TypeScript types
- [ ] Error boundaries

---

### Task 7.3: Implement useToasts Hook (src/adapters/react/hooks/useToasts.ts)
**Priority**: HIGH
**Estimated Time**: 30 minutes
**Dependencies**: Task 7.1

Implement useToasts hook:
- State subscription
- State management
- Derived state

**Deliverables**:
- [ ] useToasts hook
- [ ] State array
- [ ] Helper methods

---

### Task 7.4: Implement Toaster Component (src/adapters/react/components/Toaster.tsx)
**Priority**: HIGH
**Estimated Time**: 60 minutes
**Dependencies**: Task 4.1, Task 4.2, Task 4.3, Task 7.2, Task 7.3

Create Toaster component:
- Props interface
- State management
- Render logic
- Event handling

**Deliverables**:
- [ ] Toaster component
- [ ] Props interface
- [ ] Render logic
- [ ] Cleanup on unmount

---

### Task 7.5: Implement Toast Component (src/adapters/react/components/Toast.tsx)
**Priority**: MEDIUM
**Estimated Time**: 45 minutes
**Dependencies**: Task 7.4

Create Toast component:
- Individual toast rendering
- Animation integration
- Event handlers

**Deliverables**:
- [ ] Toast component
- [ ] Render logic
- [ ] Animation support

---

### Task 7.6: Implement Standalone Toast (src/adapters/react/standalone.ts)
**Priority**: HIGH
**Estimated Time**: 60 minutes
**Dependencies**: Task 3.5

Create standalone toast system:
- Global instance
- Default export
- All methods
- Provider-less usage

**Deliverables**:
- [ ] Standalone toast
- [ ] Global instance
- [ ] All methods
- [ ] Provider optional

---

### Task 7.7: Create React Adapter Index (src/adapters/react/index.ts)
**Priority**: LOW
**Estimated Time**: 15 minutes
**Dependencies**: Task 7.1-7.6

Create barrel export:
- All exports
- Type exports

**Deliverables**:
- [ ] Barrel export
- [ ] Type exports

---

## Phase 8: Testing (100% Coverage)

### Task 8.1: Unit Tests - Core
**Priority**: HIGH
**Estimated Time**: 180 minutes
**Dependencies**: Phase 3 Complete

Create unit tests:
- toast.ts tests
- timer.ts tests
- events.ts tests
- queue.ts tests
- toaster.ts tests

**Coverage Requirements**:
- [ ] 100% line coverage
- [ ] 100% branch coverage
- [ ] All edge cases

---

### Task 8.2: Unit Tests - Render
**Priority**: HIGH
**Estimated Time**: 120 minutes
**Dependencies**: Phase 4 Complete

Create render tests:
- container.ts tests
- toast.ts tests
- animation.ts tests
- progress.ts tests

**Coverage Requirements**:
- [ ] 100% line coverage
- [ ] All scenarios

---

### Task 8.3: Unit Tests - Themes
**Priority**: MEDIUM
**Estimated Time**: 60 minutes
**Dependencies**: Phase 5 Complete

Create theme tests:
- light.ts tests
- dark.ts tests
- presets.ts tests
- index.ts tests

**Coverage Requirements**:
- [ ] 100% line coverage

---

### Task 8.4: Integration Tests - Toaster
**Priority**: HIGH
**Estimated Time**: 120 minutes
**Dependencies**: Task 8.1, Task 8.2

Create integration tests:
- Full lifecycle
- Multiple toasts
- Stack behaviors
- Positioning
- Animations

---

### Task 8.5: Integration Tests - Promise
**Priority**: HIGH
**Estimated Time**: 90 minutes
**Dependencies**: Task 8.1

Create promise tests:
- Loading state
- Success state
- Error state
- Custom messages
- Chaining

---

### Task 8.6: Integration Tests - Queue
**Priority**: HIGH
**Estimated Time**: 90 minutes
**Dependencies**: Task 8.1

Create queue tests:
- Stack behavior
- Queue behavior
- Replace behavior
- maxVisible
- Gap handling

---

### Task 8.7: Headless Tests
**Priority**: HIGH
**Estimated Time**: 90 minutes
**Dependencies**: Phase 6 Complete

Create headless tests:
- State subscription
- Store updates
- Reactivity

---

### Task 8.8: React Tests
**Priority**: HIGH
**Estimated Time**: 150 minutes
**Dependencies**: Phase 7 Complete

Create React tests:
- Provider tests
- useToaster tests
- useToasts tests
- Component tests
- Standalone tests

---

### Task 8.9: E2E Tests
**Priority**: MEDIUM
**Estimated Time**: 180 minutes
**Dependencies**: All tests complete

Create E2E tests:
- Real browser interaction
- Keyboard navigation
- Screen reader
- Cross-browser

---

## Phase 9: Main Entry Point

### Task 9.1: Create Main Index (src/index.ts)
**Priority**: HIGH
**Estimated Time**: 30 minutes
**Dependencies**: Phase 3, 4, 5, 6 Complete

Create main exports:
- createToaster
- createHeadlessToaster
- All types
- All themes
- All presets

**Deliverables**:
- [ ] Barrel export
- [ ] Type exports
- [ ] Re-exports

---

## Phase 10: Documentation Website

### Task 10.1: Setup Website Project
**Priority**: MEDIUM
**Estimated Time**: 60 minutes
**Dependencies**: Phase 1 Complete

Create website with:
- React + Vite
- TypeScript
- Tailwind CSS
- shadcn/ui
- Routing

**Deliverables**:
- [ ] Website project setup
- [ ] Dependencies installed
- [ ] Build works

---

### Task 10.2: Build Home Page
**Priority**: HIGH
**Estimated Time**: 180 minutes
**Dependencies**: Task 10.1

Create home page:
- Hero section
- Live demo
- Feature list
- Install instructions
- Navigation

**Deliverables**:
- [ ] Home page complete
- [ ] Responsive design
- [ ] Dark mode

---

### Task 10.3: Build Documentation Pages
**Priority**: HIGH
**Estimated Time**: 360 minutes
**Dependencies**: Task 10.1

Create docs pages:
- Getting Started
- Toast Types
- Features (promise, actions, positioning, etc.)
- API Reference
- Customization
- React Guide

**Deliverables**:
- [ ] All documentation pages
- [ ] Code examples
- [ ] Live demos

---

### Task 10.4: Build Examples
**Priority**: MEDIUM
**Estimated Time**: 240 minutes
**Dependencies**: Task 10.3

Create examples:
- Basic usage
- Promise toasts
- Actions
- Custom rendering
- React examples

**Deliverables**:
- [ ] All examples
- [ ] Copy-paste ready
- [ ] Interactive

---

### Task 10.5: Build Playground
**Priority**: MEDIUM
**Estimated Time**: 240 minutes
**Dependencies**: Task 10.4

Create playground:
- Live code editor
- Real-time preview
- Code export
- Shareable links

**Deliverables**:
- [ ] Playground page
- [ ] Code editor
- [ ] Live preview

---

### Task 10.6: Setup GitHub Actions
**Priority**: LOW
**Estimated Time**: 60 minutes
**Dependencies**: Task 10.1

Create GitHub workflow:
- Deploy on push
- Build website
- Publish to Pages

**Deliverables**:
- [ ] GitHub Actions workflow
- [ ] Auto-deploy

---

## Phase 11: Finalization

### Task 11.1: Bundle Size Analysis
**Priority**: HIGH
**Estimated Time**: 60 minutes
**Dependencies**: Phase 9 Complete

Analyze bundle:
- Check size < 3KB
- Tree-shaking verification
- Optimization opportunities

**Deliverables**:
- [ ] Bundle analysis report
- [ ] Size under 3KB
- [ ] Optimization applied

---

### Task 11.2: Final Testing
**Priority**: HIGH
**Estimated Time**: 120 minutes
**Dependencies**: All tests complete

Final validation:
- All tests pass
- Coverage 100%
- No TypeScript errors
- No lint errors

**Deliverables**:
- [ ] All tests passing
- [ ] Coverage report
- [ ] No build errors

---

### Task 11.3: Create README
**Priority**: HIGH
**Estimated Time**: 60 minutes
**Dependencies**: Phase 9 Complete

Create README.md:
- Description
- Installation
- Quick start
- Examples
- API reference
- Links

**Deliverables**:
- [ ] Complete README
- [ ] Badges
- [ ] Examples

---

### Task 11.4: Create CHANGELOG
**Priority**: LOW
**Estimated Time**: 30 minutes
**Dependencies**: Task 11.3

Create CHANGELOG.md:
- Version history
- Changes
- Migration guide

**Deliverables**:
- [ ] CHANGELOG.md
- [ ] Version entries

---

### Task 11.5: Create LICENSE
**Priority**: LOW
**Estimated Time**: 15 minutes
**Dependencies**: None

Create LICENSE file:
- MIT license
- Author: Ersin KOÇ

**Deliverables**:
- [ ] LICENSE file

---

### Task 11.6: Final Build & Package
**Priority**: HIGH
**Estimated Time**: 30 minutes
**Dependencies**: Task 11.2

Final package:
- Build project
- Generate types
- Verify exports
- Test publish

**Deliverables**:
- [ ] Build successful
- [ ] Package ready
- [ ] NPM publish ready

---

## Task Dependencies Graph

```
Phase 1 (Setup)
  ↓
Phase 2 (Types & Utils)
  ↓
Phase 3 (Core System)
  ↓ Phase 4 (Rendering) ← Phase 3.1 (Toast)
  ↓
Phase 5 (Themes) ← Phase 2.1 (Types)
  ↓
Phase 6 (Headless) ← Phase 3.5 (Toaster)
  ↓
Phase 7 (React) ← Phase 3.5 & Phase 6
  ↓
Phase 8 (Testing) ← All Phases
  ↓
Phase 9 (Entry Point) ← Phase 3,4,5,6
  ↓
Phase 10 (Website) ← Phase 1
  ↓
Phase 11 (Finalization) ← All Phases
```

## Critical Path

1. Task 1.1 - 1.5 (Setup)
2. Task 2.1 (Types)
3. Task 3.1 - 3.5 (Core)
4. Task 4.1 - 4.3 (Render)
5. Task 9.1 (Entry)
6. Task 8.1 - 8.3 (Core Tests)
7. Task 11.1 - 11.2 (Finalize)
8. Task 11.6 (Package)

## Estimated Total Time

- **Phase 1**: 2 hours
- **Phase 2**: 2 hours
- **Phase 3**: 6 hours
- **Phase 4**: 4.5 hours
- **Phase 5**: 3 hours
- **Phase 6**: 2.5 hours
- **Phase 7**: 5 hours
- **Phase 8**: 16 hours
- **Phase 9**: 0.5 hours
- **Phase 10**: 20 hours
- **Phase 11**: 4 hours

**Total Estimated Time**: 65 hours (8-10 days)

## Quality Gates

Each phase must complete before moving to next:
- ✅ All tests pass
- ✅ 100% coverage
- ✅ No TypeScript errors
- ✅ Bundle size under 3KB
- ✅ All features working

## Risk Mitigation

### High-Risk Tasks
1. **Promise Toast Implementation** (Task 3.5)
   - Risk: Complex async state management
   - Mitigation: Start early, test thoroughly

2. **Stack Behaviors** (Task 3.4)
   - Risk: Logic complexity
   - Mitigation: Break into smaller parts

3. **React Adapter** (Phase 7)
   - Risk: Integration issues
   - Mitigation: Test with real React apps

4. **Bundle Size** (Task 11.1)
   - Risk: Over 3KB limit
   - Mitigation: Optimize early, check frequently

5. **100% Test Coverage** (Phase 8)
   - Risk: Hard to achieve
   - Mitigation: Write tests first (TDD)
