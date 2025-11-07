# Portfolio Design Guidelines for William Cheng

## Design Approach
**Reference-Based**: Drawing inspiration from modern developer portfolios (Linear, Vercel, Rauno's portfolio) with emphasis on dark aesthetic, stark contrast, and deliberate motion design.

## Core Design Principles
- **High Contrast Philosophy**: Maximum legibility through stark contrasts
- **Simplistic Clarity**: Clean lines, generous spacing, minimal ornamentation
- **Purposeful Motion**: Transitions enhance UX, not distract from it

## Typography System
- **Primary Font**: Inter or DM Sans (Google Fonts)
- **Accent Font**: JetBrains Mono for code snippets/tech details
- **Hierarchy**:
  - Hero Name: 4xl-6xl, bold (font-bold)
  - Section Headers: 3xl-4xl, semibold
  - Project Titles: xl-2xl, medium
  - Body Text: base-lg, normal weight
  - Caption/Meta: sm-base, light weight

## Layout System
**Spacing Primitives**: Use Tailwind units of 4, 8, 12, 16, 24, 32
- Container: max-w-6xl, centered
- Section Padding: py-24 (desktop), py-16 (mobile)
- Component Gaps: gap-8 for grids, gap-4 for card internals
- Consistent margins: mb-12 for section headers, mb-8 for subsections

## Page Structure

### 1. Hero Section (Full Viewport)
- Full-screen introduction (h-screen)
- Centered content with name prominently displayed
- Brief tagline: "Web Development Student | High School Senior"
- Scroll indicator at bottom
- **No hero image** - pure typographic focus with subtle gradient overlays

### 2. Projects Showcase
- Grid layout: grid-cols-1 md:grid-cols-2 gap-8
- 4-6 project cards minimum
- Each card includes:
  - Project thumbnail/mockup image (16:9 aspect ratio)
  - Project title and brief description
  - Tech stack badges (small pills)
  - "View Project" link
- Hover effect: Subtle lift and glow on card borders

### 3. About/Skills Section
- Two-column layout (desktop): Text content | Skills grid
- Skills displayed as clean pills/badges in 3-4 column grid
- Brief bio about web development journey
- Current learning focus

### 4. Contact Section
- Centered layout with email and social links
- Social icons: GitHub, LinkedIn, Email
- Simple form alternative or direct mailto link
- Footer with copyright

## Component Specifications

### Navigation
- Fixed header with backdrop blur
- Logo/Name (left) | Nav links (right)
- Links: Projects, About, Contact
- Minimal height: h-16 to h-20
- Smooth scroll to sections

### Project Cards
- Rounded corners: rounded-lg to rounded-xl
- Padding: p-6
- Border treatment for high contrast
- Image at top, content below
- Consistent internal spacing: space-y-4

### Buttons/Links
- Primary CTA: Larger size (px-8 py-3), prominent border
- Secondary links: Underline on hover with smooth transition
- Social icons: Consistent sizing (w-6 h-6)

## Transition Strategy
**Scroll-Triggered Animations** (subtle, performance-focused):
- Fade in + slight Y-translate on section entry
- Stagger delay for grid items (0.1s increments)
- Smooth scroll behavior for navigation
- Page load: Sequential fade-in (hero → nav → content)

**Hover Interactions**:
- Project cards: scale(1.02) + border glow
- Links: Opacity change (0.7 → 1.0)
- Buttons: Subtle background shift
- All transitions: 200-300ms cubic-bezier easing

## Images
**Project Thumbnails**: 
- 6-8 placeholder images for project cards
- Dimensions: 600x400px (3:2 ratio)
- Mockups of web interfaces, code editors, or abstract tech visuals
- Ensure high contrast fits dark theme aesthetic

**No hero background image** - keep focus on typography and clean aesthetic

## Accessibility
- High contrast ratios maintained throughout
- Focus states clearly visible with outline rings
- Semantic HTML structure (header, main, section, footer)
- Alt text for all project images
- Keyboard navigation fully supported

## Responsive Breakpoints
- Mobile: Stack all columns, full-width cards
- Tablet (md): 2-column project grid
- Desktop (lg): Full layout with optimal spacing
- Consistent padding adjustments: py-16 mobile, py-24 desktop

This design creates a professional, modern portfolio that showcases William's work with sophistication while maintaining the simplicity and high-contrast aesthetic requested.