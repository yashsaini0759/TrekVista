# TrekMonk - Adventure Travel Website

A complete, fully responsive travel website built with React, featuring smooth animations, modern UI, and a premium feel for Indian adventure tourism.

## 🚀 Tech Stack

- **Framework**: React with Vite
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **Routing**: React Router v6
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Form Handling**: React Hook Form with Zod validation
- **TypeScript**: Full type safety

## ✨ Features

### Pages
1. **Home Page**
   - Full-width animated hero with gradient text
   - Search bar for destination/date/budget
   - Trending treks section with cards
   - Popular categories grid
   - Why Choose Us section
   - Testimonials carousel
   - CTA section

2. **Treks Listing Page**
   - Filterable trek grid by state, difficulty, duration, and budget
   - Smooth hover animations on cards
   - Real-time filtering

3. **Trek Details Page**
   - Large hero banner with trek info
   - Overview and highlights
   - Day-by-day itinerary timeline
   - What's included/excluded sections
   - FAQ accordion
   - Sticky booking sidebar

4. **Booking Page**
   - Comprehensive booking form
   - Dynamic price calculation
   - Booking summary card
   - Form validation

5. **About Us Page**
   - Company story and mission
   - Core values showcase
   - Team members grid
   - Statistics section

6. **Contact Page**
   - Contact information cards
   - Contact form with validation
   - Map placeholder

### Components
- **Navbar**: Sticky navigation with scroll effect and mobile menu
- **Footer**: Multi-column footer with links and social media
- **TrekCard**: Reusable card component with hover effects
- **FilterBar**: Multi-filter dropdown system
- **TestimonialCarousel**: Auto-rotating testimonials slider
- **FAQAccordion**: Expandable FAQ component

## 🎨 Design System

The project uses a comprehensive design system defined in `src/index.css` and `tailwind.config.ts`:

### Color Palette
- **Primary**: Mountain Blue (`hsl(210 65% 45%)`)
- **Accent**: Sunrise Orange (`hsl(25 95% 55%)`)
- **Teal**: Adventure accent (`hsl(180 65% 45%)`)
- **Gradients**: Hero and sunset gradients for CTAs

### Design Tokens
- Custom shadows and transitions
- Semantic color tokens (background, foreground, primary, secondary, etc.)
- Responsive border radius and spacing
- Custom animations (fade-in, slide-up, scale-in)

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   Navigate to `http://localhost:8080`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🗂️ Project Structure

```
src/
├── assets/              # Images and static assets
│   └── hero-mountains.jpg
├── components/          # Reusable components
│   ├── ui/             # shadcn/ui components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── TrekCard.tsx
│   ├── FilterBar.tsx
│   ├── TestimonialCarousel.tsx
│   └── FAQAccordion.tsx
├── data/               # Mock data
│   └── treks.ts
├── pages/              # Page components
│   ├── Home.tsx
│   ├── Treks.tsx
│   ├── TrekDetails.tsx
│   ├── Booking.tsx
│   ├── About.tsx
│   ├── Contact.tsx
│   └── NotFound.tsx
├── hooks/              # Custom hooks
├── lib/                # Utility functions
├── App.tsx            # Main app component with routing
├── main.tsx           # App entry point
└── index.css          # Global styles & design system
```

## 🎯 Key Features Explained

### Animations
- Framer Motion powers all page transitions and scroll animations
- Smooth hover effects on cards and buttons
- Staggered animations for list items
- Auto-rotating testimonial carousel

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Hamburger menu for mobile navigation
- Responsive grid layouts

### Data Management
- Mock trek data in `src/data/treks.ts`
- Type-safe interfaces using TypeScript
- Easy to replace with real API calls

### Filtering System
- Multi-criteria filtering (state, difficulty, duration, budget)
- Real-time results update
- No page reload required

## 🚀 Future Enhancements

Potential features to add:
- Integration with Razorpay for payments
- User authentication and profiles
- Real-time booking availability
- Integration with a backend API
- Reviews and ratings system
- Social sharing functionality
- SEO optimization with meta tags
- Google Maps integration
- Photo gallery with lightbox
- Blog section for trek stories

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

This is a template project. Feel free to customize it according to your needs!

## 📄 License

Open source - feel free to use for personal or commercial projects.

## 🎉 Credits

- Design inspiration: TrekPanda.in
- Icons: Lucide React
- UI Components: shadcn/ui
- Images: AI-generated + Unsplash

---

**Built with ❤️ for adventure lovers**
