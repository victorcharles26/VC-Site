# Quick Start Guide

## First Time Setup

1. **Install Node.js** (if not already installed)
   - Download from https://nodejs.org/
   - Version 14 or higher recommended

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm start
   ```

4. **View Your Website**
   - Browser will automatically open to http://localhost:3000
   - The page will reload when you make changes

## What's New in React Version

✅ **Professional Icons**: Replaced emoji icons with React Icons (Font Awesome)
- Business Strategy: Briefcase icon
- Technology Solutions: Cogs icon
- Creative Solutions: Palette icon
- Process Optimization: Chart icon
- Change Management: Handshake icon
- Growth Consulting: Rocket icon

✅ **React Components**: Modular, reusable components
✅ **Smooth Scrolling**: Using react-scroll for better navigation
✅ **State Management**: React hooks for interactive features
✅ **Better Performance**: Optimized React rendering

## Project Structure

```
src/
├── components/        # All React components
│   ├── Navbar.js     # Navigation bar
│   ├── Hero.js       # Hero section
│   ├── Services.js   # Services grid
│   ├── Solutions.js  # Solutions process
│   ├── About.js      # About section
│   ├── Contact.js    # Contact form
│   └── Footer.js     # Footer
├── App.js            # Main app component
└── index.js          # React entry point
```

## Making Changes

### Update Services
Edit `src/components/Services.js` - modify the services array

### Change Icons
Edit `src/components/Services.js` - import different icons from react-icons

### Update Colors
Edit `src/index.css` - modify CSS variables in `:root`

### Update Content
Each component has its own file - edit directly in `src/components/`

## Building for Production

```bash
npm run build
```

This creates an optimized build in the `build` folder ready for deployment.

## Troubleshooting

**Port 3000 already in use?**
- React will ask to use a different port
- Or stop the other process using port 3000

**Dependencies not installing?**
- Try deleting `node_modules` and `package-lock.json`
- Run `npm install` again

**Images not showing?**
- Make sure Images folder is in `public/Images/`
- Image paths should start with `/Images/`

## Need Help?

Check the main README.md for detailed documentation.

