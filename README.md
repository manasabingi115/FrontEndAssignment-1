# Klikshik Frontend Assignment

A React TypeScript application with image upload and carousel functionality, built with Material-UI and Redux Toolkit.

## Features

### Upload Screen
- **Multi-file selection** with drag-and-drop support
- **File validation** (JPG/JPEG/PNG, max 5MB each)
- **Progress tracking** with visual progress bars
- **Upload controls** (pause/resume/retry functionality)
- **Status indicators** for each file (pending, uploading, paused, completed, error)
- **Uploaded images list** showing successfully uploaded files

### Carousel Screen
- **Large image viewer** with navigation controls
- **Thumbnail strip** showing 7 visible thumbnails at a time
- **Lazy loading** for optimal performance
- **Keyboard navigation** (← → arrow keys, Enter)
- **Auto-centering** of active thumbnail
- **Responsive design** for different screen sizes

### General Features
- **Light/Dark mode toggle** with persistent theme
- **Responsive navigation** between screens
- **Accessibility features** (ARIA labels, keyboard support)
- **TypeScript** for type safety
- **Redux Toolkit** for state management

## Tech Stack

- **React 18** with TypeScript
- **Material-UI (MUI)** for components and theming
- **Redux Toolkit** for state management
- **React Router** for navigation
- **Jest & React Testing Library** for testing

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd klikshik-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Layout/          # App layout with navigation
│   ├── Upload/          # Upload-related components
│   ├── Carousel/        # Carousel-related components
│   └── __tests__/       # Component tests
├── screens/             # Main screen components
│   ├── UploadScreen.tsx
│   └── CarouselScreen.tsx
├── store/               # Redux store configuration
│   ├── slices/          # Redux slices
│   └── __tests__/       # Store tests
├── hooks/               # Custom React hooks
├── theme/               # MUI theme configuration
├── App.tsx              # Main app component
└── index.tsx            # Entry point
```

## Key Features Implementation

### Upload Functionality
- File validation with size and type checking
- Simulated upload progress with pause/resume capability
- Error handling and retry mechanisms
- Visual feedback with progress bars and status chips

### Carousel Navigation
- Smooth keyboard navigation with arrow keys
- Thumbnail strip with auto-scrolling to keep active image centered
- Lazy loading for performance optimization
- Responsive image display with proper aspect ratios

### Theme System
- Custom MUI theme with light/dark mode variants
- Consistent color scheme and component styling
- Theme persistence across page reloads

### State Management
- Redux Toolkit for predictable state updates
- Separate slices for theme, upload, and images
- Typed hooks for type-safe Redux usage

## Testing

The application includes unit tests for:
- Redux slices and state management
- Component rendering and user interactions
- Theme toggle functionality

Run tests with:
```bash
npm test
```

## Accessibility

- ARIA labels for screen readers
- Keyboard navigation support
- Focus management
- Alt text for images
- Semantic HTML structure

## Performance Optimizations

- Lazy loading for images
- Efficient thumbnail rendering (only 7 visible at a time)
- Optimized re-renders with React.memo and useCallback
- Smooth scrolling and transitions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Real backend integration
- Image editing capabilities
- Bulk upload operations
- Advanced filtering and search
- Image metadata display
- Export functionality

## License

This project is created as part of the Klikshik Frontend Developer Assignment.
