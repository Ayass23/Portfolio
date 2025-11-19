# Andreas Margono - Portfolio Website

A modern, professional web portfolio showcasing my projects, experiences, and skills as an iOS Developer and Full Stack Engineer.

## Tech Stack

- **Framework:** Next.js 14+ with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Forms:** Formspree
- **Deployment:** Vercel (recommended)

## Features

- ✨ Modern, minimalist design
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 Smooth animations and transitions
- ♿ Accessibility-first approach
- 🚀 Optimized performance
- 📧 Working contact form
- 🎯 SEO optimized

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/andreasmargono/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Formspree form ID:
```
NEXT_PUBLIC_FORMSPREE_FORM_ID=your_formspree_form_id
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
portfolio/
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout with Navbar & Footer
│   ├── page.tsx             # Home page
│   ├── about/               # About page
│   ├── projects/            # Projects page
│   ├── experiences/         # Experiences page
│   └── contact/             # Contact page
├── src/
│   ├── components/          # React components
│   │   ├── layout/         # Navbar, Footer, ScrollToTop
│   │   ├── home/           # Home page components
│   │   ├── about/          # About page components
│   │   ├── projects/       # Project components
│   │   ├── experiences/    # Experience components
│   │   ├── contact/        # Contact components
│   │   └── ui/             # Reusable UI components
│   ├── data/               # Data files (projects, experiences, etc.)
│   ├── lib/                # Utility functions and animations
│   └── types/              # TypeScript type definitions
└── public/                  # Static assets
    └── images/             # Project images and assets
```

## Customization

### Update Personal Information

Edit the following files with your information:

1. **Site Configuration** (`src/data/siteConfig.ts`):
   - Name, email, location
   - Availability status
   - Languages

2. **Projects** (`src/data/projects.ts`):
   - Add/edit your projects
   - Update project images, links, and descriptions

3. **Experiences** (`src/data/experiences.ts`):
   - Add your work experiences
   - Update organizational experiences

4. **Skills** (`src/data/skills.ts`):
   - Update your tech stack
   - Modify stats

5. **Social Links** (`src/data/socialLinks.ts`):
   - Update your social media URLs

### Add Project Images

Place your project images in `public/images/projects/`:
- `projectname-hero.png` - Main project image
- `projectname-1.png`, `projectname-2.png` - Additional screenshots

Recommended dimensions: 1200x675px (16:9 aspect ratio)

### Set Up Contact Form

1. Create a free account at [Formspree](https://formspree.io/)
2. Create a new form and get your form ID
3. Update `NEXT_PUBLIC_FORMSPREE_FORM_ID` in `.env.local`
4. Update the form ID in `src/components/contact/ContactForm.tsx`

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub

2. Go to [Vercel](https://vercel.com) and import your repository

3. Set environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_FORMSPREE_FORM_ID`
   - `NEXT_PUBLIC_SITE_URL` (your production URL)

4. Deploy!

### Build for Production

```bash
npm run build
npm run start
```

## Performance Optimization

The portfolio is optimized for performance:

- ✅ Image optimization with Next.js Image component
- ✅ Code splitting and lazy loading
- ✅ Font optimization with next/font
- ✅ Minimal bundle size
- ✅ Fast page loads

Target Lighthouse scores: 90+ across all metrics

## Accessibility

The portfolio follows WCAG 2.1 AA standards:

- ✅ Semantic HTML
- ✅ Proper heading hierarchy
- ✅ ARIA labels where needed
- ✅ Keyboard navigation support
- ✅ Sufficient color contrast
- ✅ Screen reader friendly

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

- **Email:** andreasmargono.23@gmail.com
- **LinkedIn:** [linkedin.com/in/andreas-margono](https://linkedin.com/in/andreas-margono)
- **GitHub:** [github.com/andreasmargono](https://github.com/andreasmargono)

---

Built with Next.js, TypeScript, and Tailwind CSS
# Portfolio
