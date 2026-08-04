**Pages** : https://akshithaanagireddy.github.io/Responsive_Navbar/

**⚡ SmartNav | Enterprise Corporate Platform**
SmartNav is a modern, responsive single-page corporate web application and navigation framework. Built with pure Vanilla Web Technologies, it delivers an adaptive, high-performance user experience with zero external framework dependencies.

**🎯 Executive Summary**
The platform addresses common user navigation issues by providing smooth single-page routing, dedicated authentication states, dark/light theme switching, and deep multi-service navigation. It mirrors the design patterns used by modern corporate platforms like Microsoft, Apple, and Vercel.

**✨ Primary Features
🛠️ Advanced Navigation**
Sticky Glassmorphism Header: Pins to the top of the viewport on scroll with a backdrop blur filter and dynamic elevation shadow.
Scroll Progress Indicator: A real-time gradient bar across the top header tracking page reading depth.
Scroll-Spy Active Highlighting: Automatically detects visible viewport sections and updates the active navigation link.
Multi-Service Dropdown: Categorized sub-menu providing direct access to specialized service sections.
Animated Mobile Hamburger: Transforms fluidly into an "X" toggle icon on narrow screens.

**🔒 User Session & Authentication Engine**
Dedicated Full-Screen Views: Dedicated routing views for Log In (#login-view) and Sign Up (#signup-view).
Live Authentication State: Logging in dynamically transforms the navbar—replacing the Log In / Sign Up CTA buttons with an active User Profile badge chip.
Persistent LocalStorage State: User credentials, session state, and theme preferences remain saved across browser reloads.
Session Termination: Standard logout functionality that returns the user interface back to an unauthenticated state.

**🎨 Accessibility & Theme Controls**
Theme Switching: Dark and light mode toggle synchronized across all cards, forms, and background elements.
Full-Width Search Overlay: Expandable search input focused directly inside the header.
Accessibility Context: Comprehensive tooltips and ARIA label definitions for all icon elements.

**🛠️ Technology Stack**
HTML5: Semantic architecture (<header>, <nav>, <main>, <section>, <footer>).
CSS3: Custom CSS Variables (Design Tokens), Flexbox, CSS Grid, Glassmorphism effects, and Media Queries.
JavaScript (ES6+): Vanilla DOM manipulation, Hash Routing, Event Delegation, and localStorage API.
Icons & Fonts: FontAwesome 6.5.1 vector icon suite and Google Fonts Inter family.

**🔄 User Authentication Flow**
Unauthenticated Visitor:
The user browses the landing page with Log In and Sign Up buttons visible in the navigation header.
Accessing Auth Views:
Clicking Log In or Sign Up navigates smoothly to dedicated full-screen views (#login-view / #signup-view).
Form Submission:
Submitting credentials saves the active user session token into browser localStorage.
Authenticated State:
The application redirects back to the main view. The navbar automatically updates to display a personalized User Profile Badge and a Logout button.
Logout Action:
Clicking logout clears the stored session and returns the navigation bar to its default unauthenticated state.

**📱 Responsive Breakpoints**
SmartNav adapts across five distinct screen size categories:
Desktop (1200px and above): Full horizontal menu with maximum container alignment.
Laptop (992px to 1199px): Compact flex spacing with persistent primary actions.
Tablet (768px to 991px): Adaptive multi-column grid layouts.
Mobile (576px to 767px): Slide-in side drawer menu triggered via the hamburger icon.
Small Mobile (320px to 575px): Compact control layout with stacked call-to-action buttons.

**📁 Project Folder Structure**
index.html — Main HTML document housing page sections, service details, and full-screen auth views.
style.css — Central stylesheet containing design tokens, layout grids, animations, and breakpoint rules.
script.js — JavaScript controller handling routing, session states, scroll-spy, search overlay, and theme toggles.
