# QRable - Poster Editor with QR Blocks

A minimal, browser-only rich-text editor built with React, TypeScript, and Tailwind CSS. Features a special QR block element that cannot be deleted and supports poster creation with embedded QR codes.

## Features

- **Rich Text Editing**: Bold text, font sizes (XS-XL), paragraphs, and headings
- **Special QR Block**: Always present, non-deletable, resizable, moveable QR code element
- **Print Support**: Optimized for printing single-sheet posters
- **Fullscreen Mode**: Distraction-free editing experience
- **Responsive Design**: Works on desktop and mobile devices
- **Accessibility**: Full keyboard navigation and screen reader support

## Tech Stack

- **Build Tool**: Vite
- **Framework**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Editor**: Slate.js with custom plugins
- **QR Generation**: @liquid-js/qr-code-styling
- **Testing**: Vitest + Testing Library
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- Modern web browser

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Or with Bun
bun install
bun dev
```

### Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build

# Testing
npm run test         # Run tests
npm run test:watch   # Run tests in watch mode

# Linting
npm run lint         # Run ESLint
```

## Architecture

### Core Components

- **RichTextEditor**: Main editor component with Slate integration
- **QRBlock**: Special non-deletable QR code component with resize handles
- **Toolbar**: Text formatting and QR block controls
- **Toast**: User notifications (e.g., deletion prevention)

### Slate Plugins

- **withGuards**: Prevents QR block deletion and handles user feedback
- **withLayout**: Ensures document always contains a QR block through normalization
- **withHistory**: Enables undo/redo functionality

### Key Features Implementation

#### QR Block Protection
The QR block is protected through multiple mechanisms:
1. **Deletion Guards**: Intercept `deleteBackward`, `deleteForward`, and `removeNodes` operations
2. **Normalization**: Automatically restore QR block if missing
3. **User Feedback**: Show toast notification when deletion is attempted

#### Responsive Design
- Mobile-first approach with Tailwind CSS
- Fullscreen mode for focused editing
- Print-optimized layout for poster creation

## Usage

1. **Text Editing**: Click in the editor and start typing
2. **Formatting**: Use toolbar buttons for bold text, font sizes, and headings
3. **QR Block**: 
   - Resize by dragging the corner handle
   - Move up/down with toolbar buttons
   - Change alignment (left/center/right)
   - Adjust size with the slider
4. **Printing**: Use browser's print function (Ctrl/Cmd+P) for poster output
5. **Fullscreen**: Click the fullscreen button for distraction-free editing

## Testing

The project includes tests for critical functionality:

```bash
npm run test
```

Key test scenarios:
- QR block deletion prevention
- Automatic QR block restoration via normalization
- Editor state management

## Print Optimization

The editor is optimized for printing single-sheet posters:
- Clean print layout with no UI elements
- "Produced by QRable" branding footer
- Optimized QR code rendering for print quality
- Responsive text sizing for readability

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

MIT License - see LICENSE file for details