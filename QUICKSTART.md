# Quick Start Guide

## Your Portfolio is Ready! 🎉

The complete portfolio website has been built with all pages and features from your specification.

## Running the Development Server

```bash
cd /Users/ayas/Documents/Andreas/Portfolio/portfolio
npm run dev
```

Then open **http://localhost:3000** in your browser.

## What's Been Built

### ✅ All 5 Pages Complete

1. **Home** (`/`) - Hero, Stats, Quick About, Featured Projects
2. **About** (`/about`) - Introduction, Timeline, Skills, Motivation
3. **Projects** (`/projects`) - Featured projects, filtering, all projects
4. **Experiences** (`/experiences`) - Professional & organizational experiences
5. **Contact** (`/contact`) - Contact methods, availability, working form

### ✅ Global Components

- Navbar (responsive with mobile menu)
- Footer (links and social media)
- Scroll to Top button

### ✅ Design System

- Professional color palette (#222222, #7B7B7B, #F8F8F8)
- Inter font family
- Smooth animations with Framer Motion
- Fully responsive (mobile, tablet, desktop)

## Quick Customization

### 1. Update Your Information (5 minutes)

Edit these files in `src/data/`:

```typescript
// src/data/siteConfig.ts
export const siteConfig = {
  name: 'Andreas Margono',
  email: 'andreasmargono.23@gmail.com',
  location: 'Bali, Indonesia',
  // ... update with your info
};

// src/data/socialLinks.ts
export const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/YOUR-USERNAME', // Update this
    // ...
  },
  // ... update all social URLs
];
```

### 2. Add Your Projects (10 minutes)

Edit `src/data/projects.ts`:

```typescript
export const projects: Project[] = [
  {
    id: 'moodz',
    title: 'Moodz',
    tagline: 'AI-Powered Music for Your Mood',
    // ... your project details
    links: {
      appStore: 'YOUR_APP_STORE_LINK',
      github: 'YOUR_GITHUB_LINK',
    }
  },
  // ... add your projects
];
```

### 3. Add Project Images

Place images in `public/images/projects/`:
- `moodz-hero.png`
- `enama-hero.png`
- `paddy-hero.png`

Recommended: 1200x675px (16:9 ratio), PNG or WebP format

### 4. Set Up Contact Form (2 minutes)

1. Go to https://formspree.io/ and create a free account
2. Create a new form
3. Copy the form ID
4. Update `.env.local`:

```bash
NEXT_PUBLIC_FORMSPREE_FORM_ID=your_form_id_here
```

5. Update in `src/components/contact/ContactForm.tsx` line 8:
```typescript
const [state, handleSubmit] = useForm('your_form_id_here');
```

### 5. Add Your Resume

Add your resume PDF to `public/Resume.pdf`

## File Structure

```
portfolio/
├── app/                     # All pages
│   ├── page.tsx            # Home
│   ├── about/page.tsx      # About
│   ├── projects/page.tsx   # Projects
│   ├── experiences/page.tsx # Experiences
│   └── contact/page.tsx    # Contact
├── src/
│   ├── components/         # All components
│   │   ├── layout/        # Navbar, Footer, ScrollToTop
│   │   ├── home/          # Home page components
│   │   ├── about/         # About page components
│   │   ├── projects/      # Project components
│   │   ├── experiences/   # Experience components
│   │   ├── contact/       # Contact components
│   │   └── ui/            # Reusable components
│   ├── data/              # ⭐ UPDATE THESE FILES
│   │   ├── siteConfig.ts  # Your personal info
│   │   ├── projects.ts    # Your projects
│   │   ├── experiences.ts # Your experiences
│   │   ├── skills.ts      # Your skills & stats
│   │   └── socialLinks.ts # Your social media
│   ├── lib/               # Utilities
│   └── types/             # TypeScript types
└── public/                # ⭐ ADD IMAGES HERE
    ├── images/projects/   # Project screenshots
    └── Resume.pdf         # Your resume
```

## Testing Locally

```bash
# Start development server
npm run dev

# In another terminal, test build
npm run build
npm run start
```

Visit each page:
- http://localhost:3000 (Home)
- http://localhost:3000/about
- http://localhost:3000/projects
- http://localhost:3000/experiences
- http://localhost:3000/contact

## Deploy to Vercel (10 minutes)

### Step 1: Push to GitHub

```bash
git add .
git commit -m "Initial portfolio"
git push origin main
```

### Step 2: Deploy on Vercel

1. Go to https://vercel.com
2. Click "Add New Project"
3. Import your GitHub repository
4. Add environment variables:
   - `NEXT_PUBLIC_FORMSPREE_FORM_ID`
   - `NEXT_PUBLIC_SITE_URL`
5. Click "Deploy"

Done! Your portfolio will be live in 2-3 minutes.

## Important Files to Update

### Must Update Before Deploying:

- [ ] `src/data/siteConfig.ts` - Your name, email, location
- [ ] `src/data/socialLinks.ts` - Your social media URLs
- [ ] `src/data/projects.ts` - Your actual projects
- [ ] `src/data/experiences.ts` - Your work experiences
- [ ] `.env.local` - Formspree form ID

### Should Add:

- [ ] Project images in `public/images/projects/`
- [ ] Resume PDF in `public/Resume.pdf`
- [ ] Favicon in `public/favicon.ico`
- [ ] Open Graph image in `public/og-image.jpg`

## Features Included

✅ Fully responsive design
✅ Smooth animations
✅ SEO optimized
✅ Accessibility-first
✅ Working contact form
✅ Performance optimized
✅ TypeScript
✅ Tailwind CSS
✅ Framer Motion
✅ All pages from specification

## Need Help?

1. Check `README.md` for detailed documentation
2. Check `DEPLOYMENT.md` for deployment checklist
3. All code is well-commented
4. TypeScript provides type safety

## Next Steps

1. ✅ Portfolio is built and running
2. 📝 Update content in `src/data/` files
3. 🖼️ Add your images to `public/`
4. 📧 Set up Formspree contact form
5. 🚀 Deploy to Vercel
6. 🎉 Share your portfolio!

---

**Development Server**: `npm run dev`
**Build for Production**: `npm run build`
**Start Production Server**: `npm run start`

**Current Status**: ✅ All pages built, tested, and ready for customization!
