# ToastKeeper Examples

This directory contains various examples demonstrating ToastKeeper features.

## Examples

### [Basic](basic/)
Shows the basic toast types:
- Success
- Error
- Warning
- Info
- Loading

### [Promise](promise/)
Demonstrates promise-based toasts:
- Auto loading → success/error flow
- Using result data in success message
- Custom messages per state
- Full options example

### [Actions](actions/)
Shows toasts with action buttons:
- Undo pattern
- Multiple actions (Accept/Decline)
- Confirmation dialogs
- Inline actions

### [Custom Render](custom-render/)
Demonstrates custom rendering:
- Custom toast content
- Custom styling
- Custom animations

### [React](react/)
React-specific examples:
- Using hooks
- Provider setup
- Standalone usage
- Component examples

## Running Examples

### Vanilla JS Examples

Open any HTML file in the basic, promise, or actions directories in your browser.

```bash
# Using a simple HTTP server
npx serve .
# Then navigate to http://localhost:3000/examples/basic/
```

### React Examples

The React examples require a build setup. See the main package documentation for setup instructions.

## Learn More

- [Documentation](https://toastkeeper.oxog.dev)
- [API Reference](https://toastkeeper.oxog.dev/docs/api)
- [GitHub Repository](https://github.com/ersinkoc/toastkeeper)
