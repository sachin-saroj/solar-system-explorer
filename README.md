# 🌌 Solar System Explorer

An immersive, interactive journey through our solar system with cinematic scrolling animations and detailed planetary information.

![Solar System](https://img.shields.io/badge/Planets-6-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![Made with Love](https://img.shields.io/badge/Made%20with-❤️-red)

## ✨ Features

- 🪐 **Interactive Planet Exploration** - Click any planet for detailed information
- 🎬 **Cinematic Scrolling** - Smooth, butter-like scroll experience
- 📱 **Fully Responsive** - Perfect on desktop, tablet, and mobile
- ♿ **Accessible** - WCAG AA compliant with keyboard navigation
- 🎨 **Premium Design** - NASA × Apple quality aesthetics
- ⚡ **High Performance** - 60fps smooth animations
- 🌠 **Seamless Transitions** - No visible section boundaries
- 📊 **Rich Data** - 6 core stats + 5 advanced stats per planet

## 🚀 Live Demo

[View Live Demo](#) <!-- Add your GitHub Pages link here -->

## 📸 Screenshots

<!-- Add screenshots here -->

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with animations
- **JavaScript (ES6+)** - Interactive features
- **GSAP** - Professional animations
- **ScrollTrigger** - Scroll-based effects

## 📦 Installation

### Quick Start

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/solar-system-explorer.git
cd solar-system-explorer
```

2. **Open in browser**
```bash
# Simply open index.html in your browser
# Or use a local server:
python -m http.server 8000
# Then visit: http://localhost:8000
```

That's it! No build process required.

## 📁 Project Structure

```
solar-system-explorer/
├── index.html                  # Main HTML file
├── css/
│   ├── styles.css             # Base styles
│   ├── cinematic-planets.css  # Planet layouts
│   ├── premium-cinematic.css  # Premium effects
│   ├── seamless-space.css     # Smooth transitions
│   ├── smooth-performance.css # Performance optimizations
│   ├── modal.css              # Planet detail modal
│   └── credit-style.css       # Credits styling
├── js/
│   ├── data.js                # Planet data
│   ├── render.js              # Dynamic rendering
│   ├── script.js              # Core animations
│   └── interactions.js        # Interactive features
└── README.md                  # This file
```

## 🎮 Usage

### Navigation
- **Scroll** - Explore planets in order
- **Click planet** - Open detailed information modal
- **Hover stats** - See glow effects
- **Keyboard shortcuts:**
  - `1-6` - Jump to specific planet
  - `i` - Open current planet details
  - `Escape` - Close modal
  - `↑↓` - Navigate between planets

### Customization

#### Change Planet Data
Edit `js/data.js`:
```javascript
{
    id: 'mars',
    name: 'MARS',
    description: 'Your custom description...',
    stats: [...],
    image: { src: 'your-image.jpg', alt: 'Mars' }
}
```

#### Modify Colors
Edit CSS custom properties in `css/styles.css`:
```css
:root {
    --color-bg: #000000;
    --color-text-primary: #ffffff;
    --color-accent: #667eea;
}
```

#### Adjust Animation Speed
Edit `js/script.js`:
```javascript
const CONFIG = {
    animationDuration: 1.2,  // seconds
    scrollScrub: 1           // 0-3
};
```

## 🌟 Features Breakdown

### Planets Included
1. **Mercury** - First rock from the Sun
2. **Venus** - The morning star
3. **Earth** - The blue planet
4. **Mars** - The red planet
5. **Jupiter** - The gas giant
6. **Saturn** - The ringed planet

### Interactive Elements
- Click-to-detail modal with Earth comparisons
- Scroll-based planet rotation
- Hover micro-interactions
- Animated stat reveals
- Smooth section transitions

### Performance Optimizations
- Hardware acceleration (GPU)
- Lazy loading images
- Content visibility API
- Efficient GSAP animations
- Mobile-optimized rendering

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Made by Sachin 🤙**

- GitHub: [@sachin-saroj](https://github.com/YOUR_USERNAME)
- Portfolio: [your-website.com](#)

## 🙏 Acknowledgments

- Planet images from [Unsplash](https://unsplash.com)
- Fonts from [Google Fonts](https://fonts.google.com)
- Animations powered by [GSAP](https://greensock.com/gsap/)
- Inspired by NASA's space exploration

## 📊 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari 14+, Chrome Android 90+)

## 🐛 Known Issues

None currently. If you find any, please [open an issue](https://github.com/YOUR_USERNAME/solar-system-explorer/issues).

## 🔮 Future Enhancements

- [ ] Add Uranus, Neptune, and Pluto
- [ ] 3D planet models with WebGL
- [ ] Sound effects
- [ ] Quiz mode
- [ ] Multi-language support
- [ ] Dark/Light theme toggle

---

**⭐ If you like this project, please give it a star on GitHub!**

Made with ❤️ by Sachin | © 2025

