Portfolio Website
Overview
This is a personal portfolio website for John Doe, a Full Stack Developer. The project is a static website built with vanilla HTML, CSS, and JavaScript, featuring a modern, responsive design with advanced animations and interactive effects. The site includes sections for home, about, skills, projects, and contact information, all presented in a single-page application format with smooth scrolling navigation.

User Preferences
Preferred communication style: Simple, everyday language.

System Architecture
Frontend Architecture
The application follows a traditional static website architecture with a single-page application (SPA) approach:

HTML Structure: Single index.html file containing all sections with semantic markup
CSS Organization: Modular CSS split into main.css for core styles and animations.css for animation definitions
JavaScript Architecture: Vanilla JavaScript organized into multiple files:
main.js: Core application logic, navigation, and DOM manipulation
animations.js: Advanced animation controller with scroll-triggered animations and interactive effects
Design System
The project implements a comprehensive design system using CSS custom properties:

Color Palette: Primary, secondary, accent colors with consistent theming
Typography: Inter font family with predefined font sizes and weights
Spacing System: Consistent spacing scale using CSS variables
Component-based Styling: Reusable CSS classes for buttons, cards, and layout components
Animation System
Advanced animation framework built with:

Scroll Animations: Intersection Observer API for triggering animations on scroll
Interactive Effects: Mouse tracking, hover animations, and particle systems
Performance Optimization: Reduced motion support for accessibility
Animation Controller: Class-based architecture for managing complex animations
Navigation System
Single-page navigation with:

Smooth Scrolling: JavaScript-powered smooth scrolling between sections
Active Link Highlighting: Dynamic navigation state management
Mobile-Responsive Menu: Hamburger menu for mobile devices
Sticky Navigation: Fixed navbar with scroll-based styling
Loading and Performance
Loading Screen: Custom loading animation with progress indicators
Lazy Loading: Optimized resource loading for better performance
Responsive Images: Adaptive image loading based on viewport size
External Dependencies
CDN Resources
Font Awesome 6.4.0: Icon library for UI elements and social media icons
Google Fonts (Inter): Primary typography font family with multiple weights
External Assets: Logo SVG and other graphic assets referenced from local assets directory
Browser APIs
Intersection Observer API: For scroll-triggered animations and lazy loading
matchMedia API: For detecting user motion preferences and responsive behavior
DOM APIs: Extensive use of native DOM manipulation methods
No Backend Dependencies
This is a static frontend-only application with no server-side dependencies, databases, or backend APIs. All functionality is implemented using client-side JavaScript and modern browser APIs.