# Cultural Explorer Guanajuato - Project Brief

## Project Overview
Create a responsive web application showcasing cultural experiences in Guanajuato, Mexico. Focus on mobile-first design with a rustic-modern aesthetic.

## Technology Stack
- HTML5, CSS3, JavaScript (ES6+)
- Bootstrap 5
- Google Fonts (Playfair Display, Montserrat)
- Font Awesome icons
- Free images from Unsplash/Pexels

## Design System

### Color Palette
```css
--primary: #C65D3B;      /* Terracotta */
--secondary: #E8D5C4;    /* Warm Sand */
--accent: #2B6777;       /* Deep Turquoise */
--earth: #8B4513;        /* Earth Brown */
--cream: #FFF8E7;        /* Cream */
--dark: #2C1810;         /* Dark Text */
```

### Typography
- Headers: 'Playfair Display' (serif)
- Body: 'Montserrat' (sans-serif)
- Accent: 'Satisfy' (handwritten style)

## Pages to Build

### 1. Homepage (index.html)

**Header**
- Logo: "Cultural Explorer Guanajuato"
- Nav: Home | Communities | About
- Mobile hamburger menu

**Hero Section**
- Background image (Mexican marketplace)
- Headline: "Discover the Soul of Guanajuato"
- Subheadline: "Authentic experiences in Mexico's hidden communities"
- CTA: "Start Your Journey"

**Why Small Communities Matter**
3 cards with icons:
- Preserve Culture: "Supporting local traditions and artisans"
- Economic Impact: "Direct benefit to families and communities"
- Authentic Connection: "Real stories, real people, real Mexico"

**Community Selection**
Scrollable cards with 6 communities:
1. San Miguel de Allende - "Colonial Gem & Art Haven"
2. Dolores Hidalgo - "Cradle of Independence"
3. Mineral de Pozos - "Ghost Town Revival"
4. Salvatierra - "Agricultural Heritage"
5. Yuriria - "Lakeside Tranquility"
6. Comonfort - "Artisan Traditions"

Each card: Image, name, tagline, "Explore" button

**Experience Filters**
- Type: All | Gastronomy | Artisan Crafts | Traditions | Nature | Festivals
- Duration: Half-day | Full-day | Multi-day
- Season: Any | Spring | Summer | Fall | Winter
- Search input

**Pre-built Experiences** (6-8 cards)
Example experiences:
1. "Talavera Pottery Workshop in Dolores Hidalgo" - Artisan, 4h, $$
2. "Traditional Mole Cooking Class" - Gastronomy, 3h, $$
3. "Day of the Dead Celebration" - Traditions, Full day, $
4. "Artisan Market Tour & Tasting" - Culture, 5h, $$
5. "Historic Hacienda Visit with Mezcal" - Culture, 6h, $$$
6. "Textile Weaving with Local Artisans" - Artisan, 3h, $$

Card structure:
- Image
- Title
- Community badge
- Category icon
- Duration & price
- Short description
- "Add to Route" button

**Footer**
- Social icons
- Contact info
- Copyright

### 2. Community Page (community.html)

**Hero**
- Large community image
- Community name overlay
- Breadcrumb: Home > Communities > [Town]

**Overview (2 columns)**
Left:
- Description (3-4 paragraphs)
- Key facts: Population, Founded, Known for
- "Add to Route" button

Right:
- Map (simple embed)
- Quick stats

**Why Visit Section**
3-4 highlight boxes with unique selling points

**Available Experiences**
- Tabs: All | Gastronomy | Culture | Artisan | Traditions
- Grid of experience cards
- Filter by date

**Local Highlights**
- Photo gallery (3-4 images)
- Captions

**Getting There**
- Directions
- Distance from major cities
- Transportation tips

### 3. Build Your Experience (builder.html)

**Header**
- Progress: "Selected Experiences (0)"
- "Save Route" & "Clear All" buttons

**Two-Panel Layout**

Left Panel:
- Search & filter controls
- Scrollable experience list
- "+ Add" buttons
- Collapsible categories

Right Panel:
- "Your Custom Experience" header
- Empty state message
- Timeline view (when items added):
  - Day numbers
  - Experience cards
  - Drag to reorder
  - Remove buttons
- Auto-calculate totals

**Summary Card**
- Total duration
- Communities visited
- Estimated cost
- Print/Download button
- Share button

**Map Toggle**
- Switch between timeline and map view

## Mock Data Structure

### Communities Array
```javascript
const communities = [
  {
    id: 1,
    name: "San Miguel de Allende",
    tagline: "Colonial Gem & Art Haven",
    description: "A UNESCO World Heritage site known for baroque architecture...",
    image: "san-miguel.jpg",
    population: "174,615",
    founded: "1542",
    knownFor: ["Colonial architecture", "Art galleries", "Cultural festivals"]
  }
  // ... more communities
];
```

### Experiences Array
```javascript
const experiences = [
  {
    id: 1,
    title: "Talavera Pottery Workshop",
    communityId: 1,
    communityName: "San Miguel de Allende",
    category: "artisan",
    duration: "4 hours",
    price: "$$",
    priceAmount: 800,
    image: "pottery.jpg",
    description: "Learn traditional Talavera techniques from master artisans...",
    tags: ["hands-on", "family-friendly", "authentic"],
    season: "year-round"
  }
  // ... more experiences
];
```

## File Structure
```
cultural-explorer/
├── index.html
├── community.html
├── builder.html
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   ├── main.js
│   └── builder.js
├── images/
│   └── (free stock photos)
└── README.md
```

## Key Features to Implement

1. **Responsive Design**
   - Mobile: < 768px (stacked, 1 col)
   - Tablet: 768-1024px (2 cols)
   - Desktop: > 1024px (3 cols)

2. **Interactive Filters**
   - Dynamic filtering without page reload
   - Category badges
   - Search functionality

3. **Add to Route**
   - Button state changes
   - Counter updates
   - Local storage (optional)

4. **Route Builder**
   - Drag and drop timeline
   - Add/remove experiences
   - Calculate totals
   - Display map markers

5. **Smooth UX**
   - Smooth scrolling
   - Hover effects
   - Loading states
   - Mobile-friendly touch interactions

## Style Guidelines

- Rustic-modern aesthetic
- Warm color palette
- Natural photography
- Textured backgrounds (subtle)
- Hand-drawn style dividers
- Rounded corners with shadows
- Bootstrap components customized with theme colors

## Implementation Notes

- Use Bootstrap grid system for responsive layout
- Font Awesome for icons (CDN)
- Google Fonts for typography (CDN)
- JavaScript for filtering and dynamic content
- No backend required - all data in JS objects
- Focus on UI/UX demonstration

## Image Resources (Free Stock Photos)

Search terms for Unsplash/Pexels:
- "mexico culture"
- "mexican artisan"
- "guanajuato mexico"
- "mexican market"
- "talavera pottery"
- "mexican food traditional"
- "colonial architecture mexico"
- "day of the dead mexico"

## Priority Order

1. **Phase 1**: Homepage structure + styling
2. **Phase 2**: Community page template
3. **Phase 3**: Builder page functionality
4. **Phase 4**: Responsive refinements

---

**Note**: This is a UI prototype. Focus on look, feel, and basic interactions. Use mock data in JavaScript - no database or authentication needed.