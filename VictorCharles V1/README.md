# Victor Charles Consulting Website

A modern, professional React-based consulting website showcasing business solutions and services.

## Features

- **React Framework**: Built with React 18 for modern, component-based architecture
- **Professional Icons**: Uses React Icons library (Font Awesome) for beautiful, scalable icons
- **Responsive Design**: Fully responsive across all devices (desktop, tablet, mobile)
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Brand Integration**: Uses your Victor Charles logos throughout
- **Smooth Scrolling**: Seamless navigation with react-scroll
- **Interactive Elements**: Hover effects, animations, and dynamic interactions
- **Contact Form**: Functional contact form with React state management

## Tech Stack

- **React 18.2.0** - UI framework
- **React Icons** - Professional icon library
- **React Scroll** - Smooth scrolling navigation
- **CSS3** - Modern styling with CSS variables

## File Structure

```
VictorCharles V1/
├── public/
│   ├── index.html          # HTML entry point
│   └── Images/             # Your logo files
│       ├── icon.jpg
│       └── WhatsApp Image 2025-12-16 at 12.33.55_ccdb0121.jpg
├── src/
│   ├── components/         # React components
│   │   ├── Navbar.js
│   │   ├── Hero.js
│   │   ├── Services.js
│   │   ├── Solutions.js
│   │   ├── About.js
│   │   ├── Contact.js
│   │   ├── Footer.js
│   │   └── *.css          # Component-specific styles
│   ├── App.js              # Main App component
│   ├── App.css
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
├── package.json            # Dependencies and scripts
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm start
   ```

3. **Open your browser**:
   The app will automatically open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Customization

### Colors
The website uses a dark green color scheme matching your logo. To change colors, edit the CSS variables in `src/index.css`:

```css
:root {
    --primary-green: #1a4d3a;
    --dark-green: #0d2e1f;
    --accent-gold: #d4af37;
    /* ... */
}
```

### Content
- **Services**: Edit the services array in `src/components/Services.js`
- **Contact Info**: Update email, phone, and location in `src/components/Contact.js`
- **About Section**: Modify the about text and statistics in `src/components/About.js`

### Icons
Icons are from React Icons (Font Awesome). To change icons, import different icons from `react-icons/fa`:

```javascript
import { FaBriefcase, FaCogs } from 'react-icons/fa';
```

Available icon sets:
- `react-icons/fa` - Font Awesome
- `react-icons/md` - Material Design
- `react-icons/io` - Ionicons
- And many more!

### Contact Form
The contact form uses React state management. To make it fully functional:
1. Connect it to a backend service (e.g., Formspree, EmailJS, or your own API)
2. Update the form submission handler in `src/components/Contact.js`

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Sections

1. **Hero**: Eye-catching introduction with your logo
2. **Services**: Six service cards with professional icons
3. **Solutions**: Three-step process explanation
4. **About**: Company information and statistics
5. **Contact**: Contact form and information

## Component Structure

Each component is self-contained with its own CSS file:
- **Navbar**: Fixed navigation with mobile menu
- **Hero**: Full-screen hero section with logo
- **Services**: Grid of service cards with icons
- **Solutions**: Step-by-step process display
- **About**: Company info with statistics
- **Contact**: Contact form and information
- **Footer**: Footer with links and logo

## Next Steps

- Add your actual contact information
- Connect the contact form to a backend service
- Add more content or sections as needed
- Consider adding a blog or case studies section
- Optimize images for web (compress if needed)
- Add animations with Framer Motion (optional)

## Design Notes

- Uses Google Fonts (Playfair Display for headings, Inter for body text)
- Smooth scroll animations with react-scroll
- Mobile-first responsive design
- Professional color palette matching your brand
- Accessible navigation and structure
- Component-based architecture for easy maintenance

---

Built with React and modern web standards.
