# Frontend Mentor - Social links profile solution

This is a solution to the [Social links profile challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/social-links-profile-UG32l9m6dQ). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- See hover and focus states for all interactive elements on the page

### Screenshot

![Social Links Profile Screenshot](./src/assets/images/screenshot.png)

### Links

- Solution URL: [GitHub Repository](https://github.com/jabssdev/social-links-profile-webpack)
- Live Site URL: [Live Demo](https://social-links-profile-jabssdev.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (CSS variables)
- Flexbox
- BEM methodology for CSS naming
- Modern CSS units (rem, clamp, dvh)
- Webpack 5 - Module bundler
- html-loader - For processing HTML templates
- MiniCssExtractPlugin - For CSS extraction
- Webpack Dev Server - For local development

### What I learned

Through this project, I strengthened my understanding of several key concepts:

**1. BEM Methodology for Scalable CSS**

I implemented BEM (Block Element Modifier) naming convention for better CSS organization and maintainability:

```css
.profile-card__avatar {
	width: 9.6rem;
	height: 9.6rem;
	border-radius: 50%;
}

.profile-card__social-link:hover {
	color: var(--clr-grey-900);
	background-color: var(--clr-green);
}
```

**2. Programmatic Font Preloading**

I created a JavaScript function to dynamically preload fonts for better performance:

```js
function preloadFont(href) {
	const link = document.createElement("link");
	link.rel = "preload";
	link.href = href;
	link.as = "font";
	link.type = "font/ttf";
	link.crossOrigin = "crossorigin";
	document.head.appendChild(link);
}

preloadFont(InterRegular);
preloadFont(InterSemiBold);
```

**3. Comprehensive Accessibility with ARIA Labels**

Ensuring external links are properly labeled for screen reader users:

```html
<a href="https://www.frontendmentor.io?ref=challenge" target="_blank" rel="noopener noreferrer" aria-label="Go to the Frontend Mentor website"> Frontend Mentor </a>
```

**4. Focus States for Keyboard Navigation**

Implementing visible focus indicators for better accessibility:

```css
.profile-card__social-link:focus,
.profile-card__social-link:focus-visible {
	outline: 2px solid var(--clr-green);
	outline-offset: 2px;
}
```

**5. Respecting User Preferences**

Adding support for reduced motion to improve accessibility:

```css
@media (prefers-reduced-motion: reduce) {
	.profile-card__social-link {
		transition: none;
	}
}
```

### Continued development

In future projects, I want to continue focusing on:

- **Advanced CSS**: Exploring CSS Grid layouts and container queries for more sophisticated responsive designs
- **Accessibility**: Implementing skip links and testing with screen readers for comprehensive keyboard navigation
- **JavaScript Frameworks**: Learning React to build more interactive and dynamic user interfaces
- **Performance Optimization**: Implementing lazy loading, code splitting, and advanced Webpack optimization techniques
- **Modern Build Tools**: Exploring Vite and other modern alternatives to Webpack for faster development
- **CSS Architecture**: Deepening understanding of CSS Modules and CSS-in-JS solutions for component-based architectures
- **Testing**: Implementing unit and accessibility testing to ensure code quality and inclusivity

### Useful resources

- [Webpack Documentation](https://webpack.js.org/concepts/) - Essential for understanding module bundling and asset management. The guides on loaders and plugins were particularly helpful.
- [CSS-Tricks: A Complete Guide to Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) - Great visual reference for Flexbox properties and centering techniques.
- [MDN Web Docs: CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/--*) - Comprehensive guide on using CSS variables effectively.
- [MDN Web Docs: clamp()](https://developer.mozilla.org/en-US/docs/Web/CSS/clamp) - Helped me understand fluid typography and responsive font sizing.
- [BEM Methodology](https://getbem.com/) - Clear explanation of BEM naming convention and its benefits for CSS architecture.
- [web.dev: Link rel="noopener"](https://web.dev/external-anchors-use-rel-noopener/) - Explained the security implications of external links and best practices.
- [MDN Web Docs: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) - Understanding how to respect user accessibility preferences.
- [Webpack html-loader](https://webpack.js.org/loaders/html-loader/) - Critical for understanding how to process HTML files and their assets in Webpack.

## Author

- LinkedIn - [@jabssdev](https://www.linkedin.com/in/jabssdev/)
- Frontend Mentor - [@jabssdev](https://www.frontendmentor.io/profile/jabssdev)
- Instagram - [@jabssdev](https://www.instagram.com/jabssdev/)
