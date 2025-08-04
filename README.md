# GitHub Pages Website

A modern, responsive static website template designed for GitHub Pages hosting. This project provides a clean foundation for creating professional websites with automatic deployment.

## 🌟 Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern CSS**: Uses CSS Grid, Flexbox, and custom properties
- **Vanilla JavaScript**: No dependencies, fast loading
- **GitHub Actions**: Automated deployment to GitHub Pages
- **SEO Friendly**: Semantic HTML structure
- **Accessible**: Follows web accessibility guidelines

## 🚀 Quick Start

### 1. Repository Setup
1. Create a new repository on GitHub
2. Upload these files to your repository
3. Go to your repository's Settings > Pages
4. Set Source to "GitHub Actions"

### 2. Local Development
1. Clone your repository:
   ```bash
   git clone https://github.com/yourusername/your-repo-name.git
   cd your-repo-name
   ```

2. Open the project in your preferred code editor

3. Open `index.html` in your browser to preview locally

### 3. Customization
- Edit HTML files to change content
- Modify `styles/main.css` for styling changes
- Update `scripts/main.js` for functionality changes
- Replace placeholder content with your own

## 📁 Project Structure

```
├── index.html          # Homepage
├── about.html          # About page
├── contact.html        # Contact page
├── styles/
│   └── main.css       # Main stylesheet
├── scripts/
│   └── main.js        # JavaScript functionality
├── .github/
│   ├── workflows/
│   │   └── deploy.yml # GitHub Actions deployment
│   └── copilot-instructions.md
└── README.md          # This file
```

## 🎨 Customization Guide

### Colors
The website uses CSS custom properties for easy color customization. Edit these in `styles/main.css`:

```css
:root {
    --primary-color: #007acc;      /* Main brand color */
    --primary-dark: #005a99;       /* Darker shade */
    --secondary-color: #f8f9fa;    /* Light background */
    --text-color: #333;            /* Main text color */
    --text-light: #666;            /* Secondary text */
}
```

### Content
- Replace placeholder text in HTML files
- Update navigation links and page titles
- Add your own images (replace placeholder sections)
- Modify contact information

### Styling
- The CSS is organized with clear sections
- Mobile-first responsive design
- Uses modern CSS features (Grid, Flexbox, custom properties)

## 🛠️ Development

### Prerequisites
- A modern web browser
- Text editor or IDE (VS Code recommended)
- Git (for version control)

### Local Development
1. Make changes to your files
2. Refresh your browser to see changes
3. Test on different screen sizes
4. Commit and push changes to GitHub

### Deployment
The site automatically deploys to GitHub Pages when you push to the main branch. The deployment process:

1. GitHub Actions workflow triggers
2. Files are processed and uploaded
3. Site becomes available at `https://yourusername.github.io/repository-name`

## 📱 Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Support

If you need help or have questions:
- Check the GitHub Pages documentation
- Open an issue in the repository
- Review the code comments for guidance

## 🔗 Useful Links

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Web Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

Built with ❤️ for GitHub Pages
