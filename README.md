# AccessHub - Web Accessibility Demo Website

A comprehensive, 6-page website demonstrating web accessibility concepts, WCAG 2.1 guidelines, and best practices. This educational resource shows both inaccessible and accessible implementations of common web components.

## Overview

AccessHub is built to help developers, designers, and quality assurance professionals understand web accessibility and WCAG 2.1 Level AA compliance. Every page includes intentional accessibility violations alongside correct implementations to provide practical learning opportunities.

## Features

### ✅ Accessibility Features Demonstrated

- **Skip Links** - Jump directly to main content
- **Semantic HTML** - Proper landmark elements (header, nav, main, footer, section, article)
- **Keyboard Navigation** - Fully keyboard accessible with visible focus indicators
- **Submenu Expansion** - Automatic submenu opening when tabbing
- **Focus Management** - Clear, golden focus outlines (3px minimum)
- **ARIA Attributes** - Proper roles, labels, and descriptions
- **Form Accessibility** - Labels, error messages, fieldsets, legends
- **Color Contrast** - WCAG AA compliant (4.5:1 for normal text)
- **Alt Text** - Descriptive alt text for all images
- **Responsive Design** - Mobile-friendly without hover requirements
- **Landmarks & Breadcrumbs** - Navigation aids for all users
- **Modal Management** - Focus trapping and Escape key support
- **Tab Panels** - Keyboard navigation and ARIA roles
- **Carousels** - Controls with no auto-play
- **Accessible Components** - Modals, dialogs, tabs, carousels

### 📖 Six Pages

1. **Home (index.html)** - Introduction to accessibility and site structure
2. **Forms (forms.html)** - Form accessibility with bad and good examples
3. **Components (components.html)** - Interactive components: modals, carousels, tabs, images
4. **WCAG Guidelines (wcag.html)** - Understanding WCAG 2.1 standards
5. **Best Practices (best-practices.html)** - Implementation strategies and checklists
6. **Resources (resources.html)** - Tools, links, and learning materials

## Files Included

```
accessibility-demo/
├── index.html          # Homepage
├── forms.html          # Form accessibility examples
├── components.html     # Interactive component examples
├── wcag.html          # WCAG guidelines reference
├── best-practices.html # Implementation best practices
├── resources.html     # Links and learning resources
├── styles.css         # Government-style CSS (1200+ lines)
├── script.js          # JavaScript for interactivity
└── README.md          # This file
```

## How to Use

### Opening the Site

1. Open `index.html` in your web browser
2. Navigate through the pages using the menu
3. All pages work offline - no internet connection required

### Testing for Accessibility

#### Keyboard Navigation
- Press **Tab** to navigate through elements
- Press **Enter** to activate links/buttons
- Use **Arrow keys** in menus and tab panels
- Press **Escape** to close modals
- Look for the golden focus indicators

#### Screen Readers (Testing)
- **Mac:** Enable VoiceOver with Cmd+F5
- **Windows:** Install and use NVDA (free)
- **Chrome/Edge:** Install Axe DevTools extension
- Listen for how elements are announced

#### Visual Testing
- Use **Axe DevTools** extension for automated testing
- Check **color contrast** with WebAIM Contrast Checker
- Test at **200% zoom** (Ctrl/Cmd + +)
- Test on **mobile devices** - touch targets should be 44x44px

### Browser Support

- Modern browsers: Chrome, Firefox, Safari, Edge
- Mobile browsers: iOS Safari, Chrome Android
- Assistive technologies: NVDA, JAWS, VoiceOver

## Key Accessibility Concepts Demonstrated

### Navigation
- Skip link for jumping to main content
- Semantic navigation with `<nav>` elements
- Keyboard-navigable submenus
- Clear focus indicators
- Breadcrumb navigation

### Forms
- Proper `<label>` associations
- Fieldsets and legends for grouped controls
- Error messages with `aria-describedby`
- Required field indicators
- Form instructions and help text

### Interactive Components
- Modal dialogs with focus trapping
- Carousels with keyboard controls
- Tab panels with ARIA roles
- Keyboard navigation patterns
- No automatic interactions

### Images & Media
- Descriptive alt text
- Complex images with extended descriptions
- Decorative images with empty alt
- Proper figure/figcaption usage

### Color & Contrast
- 4.5:1 contrast ratio for normal text (WCAG AA)
- 3:1 for large text and UI components
- Color not the only way to convey information
- Accessible color palette

### Responsiveness
- Mobile-friendly design
- Touch-friendly interactive elements
- No mouse-hover required
- Zoom support up to 500%

## Design Approach

This site intentionally demonstrates:

1. **Bad Examples** (marked with red borders) - Common accessibility mistakes
2. **Good Examples** (marked with green borders) - Best practices and solutions
3. **Detailed Explanations** - Why certain approaches work or fail
4. **Practical Code** - Copy-paste ready code examples

## Government-Style Design

The site uses a professional government website aesthetic:

- **Colors:** Dark blue (#003f87) primary, red accents (#e31c23)
- **Typography:** System fonts for readability
- **Layout:** Clean, organized sections
- **Spacing:** Generous whitespace for clarity
- **Icons:** Minimal, meaningful icons
- **Contrast:** High contrast text for readability

## Testing Tools

To test this site's accessibility, you can use:

### Free Tools
- **Axe DevTools** - Automated testing (Chrome, Firefox)
- **WAVE** - Visual accessibility checker
- **Lighthouse** - Built into Chrome DevTools
- **WebAIM Contrast Checker** - Color contrast testing
- **NVDA** - Free screen reader (Windows)

### Built-in Accessibility
- Mac VoiceOver (Cmd+F5)
- Windows High Contrast mode
- Browser zoom (up to 500%)

## WCAG 2.1 Compliance

This site aims for **WCAG 2.1 Level AA** compliance:

- ✅ Perceivable - Text alternatives, sufficient contrast, distinguishable
- ✅ Operable - Keyboard accessible, no traps, navigable
- ✅ Understandable - Readable, predictable, input assistance
- ✅ Robust - Valid HTML, proper ARIA, compatible with assistive tech

## Learning Paths

### For Web Developers
1. Start with **Home** - understand accessibility basics
2. Read **Forms** - learn form accessibility
3. Explore **Components** - see interactive patterns
4. Review **Best Practices** - implementation strategies
5. Check **Resources** - find tools and references

### For Designers
1. Start with **Home** - understand principles
2. Check **WCAG Guidelines** - understand requirements
3. Review **Best Practices** - design considerations
4. Explore **Resources** - design tools

### For QA/Testing
1. Start with **Components** - test interactive elements
2. Review **Forms** - test form accessibility
3. Check **Resources** - find testing tools
4. Use **Best Practices** - testing checklist

## Keyboard Shortcuts

- **Tab** - Navigate forward
- **Shift+Tab** - Navigate backward
- **Enter** - Activate button/link
- **Arrow Keys** - Navigate menus and tabs
- **Escape** - Close modals
- **Space** - Toggle checkboxes/radio buttons

## Mobile Testing

On mobile devices:
- Test with touch (no mouse required)
- Check that interactive elements are 44x44px minimum
- Test with VoiceOver (iOS) or TalkBack (Android)
- Test landscape and portrait orientations
- Verify zoom works (pinch to zoom)

## Resources Included

- Links to official WCAG 2.1 guidelines
- Recommendations for testing tools
- Learning resources and tutorials
- Screen reader guides
- Legal/regulatory references
- Books on accessibility

## Common Issues Demonstrated

This site intentionally shows common accessibility failures:

1. **Missing Labels** - Placeholder as label instead of `<label>`
2. **Ungrouped Controls** - Radio buttons without `<fieldset>`
3. **No Focus Indicators** - Removed with `outline: none`
4. **Keyboard Traps** - User gets stuck and can't escape
5. **Missing Alt Text** - Empty or generic alt attributes
6. **Auto-Playing Carousels** - With no pause control
7. **Inaccessible Modals** - No focus trap or Escape key
8. **Poor Contrast** - Text that's hard to read
9. **No Error Messages** - Forms that fail silently
10. **Unclear Links** - "Click here" instead of descriptive text

## Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile Chrome/Safari

## Performance

- Lightweight - No frameworks or dependencies
- Fast load times - CSS + JavaScript only
- Responsive - Adapts to all screen sizes
- Accessible - Works with all assistive technologies

## Future Enhancements

Potential additions (not currently included):

- Video with captions and transcripts
- Audio descriptions for complex diagrams
- Sign language interpretation
- Multiple language support
- Dark mode with high contrast
- Print stylesheets
- PDF alternatives for downloadable content

## Attribution

This educational website was created to demonstrate web accessibility concepts and WCAG 2.1 Level AA compliance.

## License

This educational resource is provided as-is for learning purposes.

## Getting Started

1. Open `index.html` in your web browser
2. Use keyboard (Tab key) to navigate
3. Test with a screen reader (VoiceOver, NVDA)
4. Run Axe DevTools for automated testing
5. Read the explanations for why examples are good or bad
6. Check the Resources page for tools and learning materials

---

**Start learning:** Open `index.html` in your browser!
