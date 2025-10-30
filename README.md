# Mourya's Cybersecurity Portfolio

A cutting-edge cybersecurity portfolio website built with React, TypeScript, and Tailwind CSS, featuring a Matrix-inspired hacker aesthetic with terminal interfaces and cyberpunk styling.

## 🚀 Features

### Design & Aesthetics
- **Matrix Rain Animation**: Animated background with falling Matrix-style characters
- **Terminal Interface**: Authentic terminal windows with proper styling
- **Glitch Effects**: CSS animations for glitchy text and hover effects
- **Neon Glow**: Matrix green and cyan neon glowing elements
- **Typewriter Animation**: Realistic typing effects throughout the site
- **Scan Lines**: CRT monitor-style scan line overlays
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### Pages & Sections
1. **Landing Page**: Boot sequence animation with hacker-style intro and resume download
2. **About**: Terminal-style skills showcase with cybersecurity expertise and stats
3. **Projects**: Interactive project cards featuring security tools and research
4. **Blog**: Cybersecurity writeups, CVE analysis, and vulnerability research
5. **Certifications**: Digital badges and professional credentials with verification
6. **Contact**: Secure terminal-style contact form with social links and PGP info

### Technical Features
- **React 18** with TypeScript for type safety
- **Framer Motion** for smooth animations and transitions
- **React Simple Typewriter** for realistic typing effects
- **Tailwind CSS** with custom cyberpunk color palette
- **Modular Components** for maintainable code architecture
- **Form Handling** with validation and submission states
- **Accessible Design** following WCAG guidelines

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS with custom configurations
- **Animations**: Framer Motion
- **Typewriter Effects**: React Simple Typewriter
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Fonts**: Fira Code, JetBrains Mono (Google Fonts)

## 🎨 Color Palette

```css
/* Primary Colors */
--matrix-green: #00ff41    /* Main accent color */
--terminal-green: #00ff00  /* Terminal text */
--dark-bg: #0a0a0a        /* Main background */
--terminal-bg: #1a1a1a    /* Terminal backgrounds */

/* Accent Colors */
--neon-cyan: #00ffff      /* Secondary accents */
--neon-blue: #0080ff      /* Project highlights */
--neon-red: #ff003c       /* Error/warning states */
--gray-terminal: #333333  /* UI elements */
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── MatrixRain.tsx  # Animated background
│   ├── Navigation.tsx  # Site navigation
│   ├── TerminalWindow.tsx
│   ├── GlitchText.tsx  # Glitch effects
│   └── ScanLines.tsx   # CRT scan lines
├── pages/              # Main page components
│   ├── Landing.tsx     # Home page with boot sequence
│   ├── About.tsx       # About section with skills
│   ├── Projects.tsx    # Projects showcase
│   ├── Blog.tsx        # Blog posts and articles
│   ├── Certifications.tsx # Professional credentials
│   └── Contact.tsx     # Contact form and info
└── App.tsx             # Main application component
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mourya/cybersec-portfolio.git
   cd cybersec-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

## 🌐 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Deploy automatically on git push

### Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "homepage": "https://yourusername.github.io/cybersec-portfolio",
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
3. Run: `npm run deploy`

## 🎛 Customization

### Personal Information
Edit the content in each page component to match your profile:
- Update personal info in `src/pages/About.tsx`
- Modify projects in `src/pages/Projects.tsx`
- Change blog posts in `src/pages/Blog.tsx`
- Update certifications in `src/pages/Certifications.tsx`
- Modify contact information in `src/pages/Contact.tsx`

### Styling
Customize the color scheme in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      'matrix-green': '#00ff41',
      'terminal-green': '#00ff00',
      // Add your custom colors
    }
  }
}
```

### Content
- Replace placeholder text with your actual content
- Update social media links in Contact page
- Add your real project URLs and GitHub links
- Include your actual certifications and credentials
- Replace resume file in `public/` directory

## 🔒 Security Features

- **No sensitive data exposure**: All displayed credentials are examples
- **Secure contact form**: Basic XSS protection and validation
- **PGP encryption**: Option for secure communications
- **Professional security practices**: Following cybersecurity best practices

## 📱 Browser Support

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Matrix digital rain effect inspired by the classic Matrix movies
- Terminal aesthetics inspired by retro computing and hacker culture
- Cyberpunk color palette following industry design trends
- Security-first approach reflecting professional cybersecurity practices

## 📞 Support

If you have questions or need help customizing this portfolio:
- Open an issue on GitHub
- Check the documentation
- Review the code comments for implementation details

---

**Built with ❤️ for the cybersecurity community**

*"In a world of locks, I am the key. In a system of walls, I find the door."*

## 🔧 Backend Integration (Optional)

For full functionality, you can integrate with:

### Firebase Setup
1. Create a Firebase project
2. Enable Firestore for storing contact messages
3. Add Firebase config to environment variables
4. Update contact form to use Firebase SDK

### Node.js + Express Backend
1. Create Express server for handling contact form submissions
2. Set up MongoDB for storing messages and blog posts
3. Implement API endpoints for blog content
4. Add authentication for admin features

### Environment Variables
Create a `.env` file for sensitive configuration:
```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
```

This portfolio is production-ready and can be deployed immediately with static hosting, or enhanced with backend services for dynamic functionality.