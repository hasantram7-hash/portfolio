# Portfolio Redesign Specification

**Goal**: Elevate the current portfolio to match top-tier developer portfolios (almeida-matheus.com, rubenmarcus.dev, mhabir.dev) while preserving all existing data in `content-data.js`.

---

## Current State Analysis

### Strengths to Keep
- Glassmorphism cards with backdrop-filter
- Terminal boot animation
- Custom cursor (desktop)
- AI assistant widget (rule-based)
- Command palette (`/`)
- Case study & gallery modals
- Firebase + local fallback architecture
- All content in `content-data.js`
- Scroll reveal animations
- Responsive design

### Gaps vs Top Portfolios
| Area | Current | Top Portfolios |
|------|---------|----------------|
| Hero impact | Basic terminal + photo | Quantified metrics, animated counters, strong narrative |
| Project thumbnails | Placeholder glyph (✨) | Real screenshots, hover effects |
| Skills display | Progress bars | Interactive chips, categorization, proficiency badges |
| Stats | Static numbers | Animated counters, real metrics |
| Dark mode | CSS only (data-theme) | Toggle + localStorage persistence |
| Transitions | None | View Transitions API, page transitions |
| Accessibility | Basic | Reduced motion, ARIA, focus-visible |
| Writing/Blog | Missing | Technical writing section |
| Project depth | Basic case studies | Metrics, architecture diagrams, learnings |
| Micro-interactions | Hover only | Ripple, stagger, parallax, magnetic buttons |

---

## Redesign Plan

### 1. Color System Upgrade
```css
/* Refined palette - more sophisticated */
:root {
  --accent: #00d4aa;        /* Vibrant teal - primary actions */
  --accent-2: #7c5cff;      /* Purple - secondary */
  --accent-3: #ff6b6b;      /* Coral - alerts/highlights */
  --bg: #0a0e14;            /* Deeper dark */
  --bg-soft: #111820;       /* Card backgrounds */
  --panel: rgba(17, 24, 32, 0.7);
  --panel-border: rgba(120, 200, 255, 0.12);
  --text: #e7edf5;
  --text-dim: #8b98a8;
  --text-faint: #546070;
}
[data-theme='light'] {
  --bg: #f5f8fb;
  --bg-soft: #ffffff;
  --panel: rgba(255, 255, 255, 0.85);
  --panel-border: rgba(10, 143, 120, 0.1);
  --text: #0f1a26;
  --text-dim: #3d4a5a;
  --text-faint: #7a8a9a;
}
```

### 2. Hero Section Redesign
- **Animated counter stats** (years, projects, lines of code, coffee cups)
- **Typewriter role** with more roles: "Self-Taught Developer", "AI Tinkerer", "Class 11 Student", "Open Source Contributor", "Content Creator"
- **Real profile photo** with magnetic hover effect
- **CTA row**: "View Projects" (primary) + "Download Resume" (ghost) + "Contact Me" (outline)
- **Live status indicator** with pulse animation

### 3. Projects Section Overhaul
- **Real thumbnails**: Use gallery images as card backgrounds with overlay
- **Hover effects**: Scale + glow + tag reveal
- **Metric badges**: "Live", "Open Source", "AI-Powered", "Mobile"
- **Tech stack chips**: Clickable, filter projects by tech
- **Case study link**: Prominent "Read Case Study" button

### 4. Skills Section Redesign
- **Categorized skills**: Frontend, Backend, Tools, AI/ML, Creative
- **Interactive chips** instead of progress bars
- **Proficiency levels**: Beginner → Learning → Proficient → Expert
- **Hover**: Show years of experience, projects used in
- **Filter by category**

### 5. New Sections to Add

#### Writing / Content Section
- Your AI-assisted content creation work
- Technical articles, tutorials
- YouTube/TikTok content highlights
- Link to external platforms

#### Impact Metrics (About Section)
- Animated counters: Projects shipped, Lines of code, Hours coded, Cups of coffee
- Real numbers from your data

#### Timeline Enhancement
- Visual timeline with icons per milestone
- Expandable details
- Connect to projects/certificates

### 6. Interactions & Animations
- **View Transitions API** for theme toggle, modal open/close
- **Staggered reveal** for grid items (0.1s delay each)
- **Magnetic buttons** (cursor attraction)
- **Ripple effect** on clicks
- **Parallax** on hero photo (subtle)
- **Reduced motion** media query support
- **Focus-visible** outlines for keyboard nav

### 7. Dark Mode Toggle
- Header button (sun/moon icon)
- Persists to localStorage
- Smooth transition (View Transitions API)
- Respects system preference initially

### 8. Accessibility Improvements
- Semantic HTML landmarks
- ARIA labels on all interactive elements
- Focus management in modals
- Skip to main content link
- Color contrast AA+ compliance
- Reduced motion support

### 9. Performance
- Lazy load images (IntersectionObserver)
- Preload critical assets
- Defer non-critical JS
- Optimize background canvas

### 10. Data Preservation
All existing `content-data.js` fields remain unchanged:
- `profile`, `about`, `stats`, `timeline`, `skills`, `projects`, `certificates`, `socials`
- New optional fields can be added (backward compatible)

---

## Implementation Priority

| Phase | Tasks | Effort |
|-------|-------|--------|
| 1 | Color system, dark mode toggle, hero counters | Medium |
| 2 | Project cards with real thumbnails, hover effects | Medium |
| 3 | Skills redesign (chips + categories) | Medium |
| 4 | View Transitions, reduced motion, accessibility | High |
| 5 | Writing section, timeline enhancement | Low |
| 6 | Micro-interactions (magnetic, ripple, parallax) | Medium |
| 7 | Performance optimization, testing | Medium |

---

## File Changes Required

### Modify
- `css/style.css` - Complete redesign
- `js/main.js` - New interactions, dark mode toggle, counters, View Transitions
- `js/bg.js` - Optimize canvas, reduce motion support
- `js/content-data.js` - Add optional new fields (writing, metrics)
- `index.html` - Dark mode toggle button, writing section, semantic landmarks

### New Files (Optional)
- `js/transitions.js` - View Transitions helpers
- `js/counters.js` - Animated counter utility
- `js/magnetic.js` - Magnetic button effect

---

## Success Criteria
- [ ] Lighthouse score > 95 (Performance, Accessibility, Best Practices, SEO)
- [ ] Works without JS (progressive enhancement)
- [ ] Smooth 60fps animations
- [ ] Dark mode persists across sessions
- [ ] All existing data displays correctly
- [ ] Mobile experience equals desktop
- [ ] Keyboard navigable everywhere