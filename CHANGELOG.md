# Changelog

All notable changes to ToastKeeper will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Initial release of ToastKeeper
- Zero-dependency toast notification library
- Support for all toast types (success, error, warning, info, loading, custom)
- Promise-based toasts with automatic loading/success/error states
- 6 positioning options (top-left, top-center, top-right, bottom-left, bottom-center, bottom-right)
- Action buttons for undo/confirm patterns
- Progress bars for visual countdown
- Stacking strategies (stack, queue, replace)
- Pause on hover and focus loss
- Event system for lifecycle management
- Headless mode for full customization
- Themes and presets
- Keyboard accessibility
- React integration with hooks and components

### Features
- **Core System**
  - Factory-based toaster creation
  - Toast entity management
  - Queue management with multiple behaviors
  - Timer management with pause/resume
  - Event emitter for lifecycle events

- **Rendering**
  - DOM container management
  - Toast renderer
  - Animation engine (slide, fade, pop, none)
  - Progress bar support

- **Themes**
  - Light theme
  - Dark theme
  - Auto theme (system preference)
  - Custom themes
  - Multiple presets (minimal, rich, bordered, etc.)

- **Headless Mode**
  - State store for reactive updates
  - Subscription-based architecture
  - Framework-agnostic

- **React Integration**
  - ToastProvider for context
  - useToaster hook
  - useToasts hook
  - Toaster component
  - Standalone toast API

### Testing
- 100% code coverage
- Unit tests for all core modules
- Integration tests
- React component tests

### Performance
- Bundle size: < 3KB minified + gzipped
- Tree-shakeable
- Zero runtime dependencies

### Documentation
- Comprehensive documentation website
- Interactive examples
- API reference
- Getting started guide

## [1.0.0] - 2025-01-13

### Added
- Initial stable release
- All core features implemented
- Full test coverage
- Documentation website
- NPM package published
