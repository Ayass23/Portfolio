# Deployment Checklist

## Pre-Deployment

### 1. Content Updates

- [ ] Update all personal information in `src/data/siteConfig.ts`
  - Name, email, location
  - Availability status
  - Languages spoken

- [ ] Add all your projects in `src/data/projects.ts`
  - Update project descriptions
  - Add correct links (App Store, GitHub, etc.)
  - Set featured projects

- [ ] Update experiences in `src/data/experiences.ts`
  - Professional experiences
  - Organizational leadership roles

- [ ] Update skills in `src/data/skills.ts`
  - Tech stack
  - Soft skills
  - Update stats

- [ ] Update social media links in `src/data/socialLinks.ts`
  - LinkedIn URL
  - GitHub URL
  - Instagram URL
  - Email

### 2. Assets

- [ ] Add professional headshot/avatar to `public/avatar.jpg`
- [ ] Add project screenshots to `public/images/projects/`
  - Format: PNG or WebP
  - Dimensions: 1200x675px (16:9 ratio)
  - Naming: `projectname-hero.png`, `projectname-1.png`, etc.
- [ ] Create and add Open Graph image to `public/og-image.jpg`
  - Dimensions: 1200x630px
- [ ] Add resume PDF to `public/Resume.pdf`
- [ ] Add favicon.ico to `public/`

### 3. Forms & APIs

- [ ] Create Formspree account at https://formspree.io/
- [ ] Create a new form and get form ID
- [ ] Update `NEXT_PUBLIC_FORMSPREE_FORM_ID` in environment variables
- [ ] Test contact form submission

### 4. SEO & Meta

- [ ] Update site URL in `src/data/siteConfig.ts`
- [ ] Verify meta tags in `app/layout.tsx`
- [ ] Create `public/robots.txt`
- [ ] Create `public/sitemap.xml` (or use next-sitemap)

### 5. Code Quality

- [ ] Run linter: `npm run lint`
- [ ] Fix all linting errors and warnings
- [ ] Test build: `npm run build`
- [ ] Test production build locally: `npm run start`
- [ ] Test all pages and links
- [ ] Test mobile responsiveness
- [ ] Test contact form

### 6. Performance

- [ ] Run Lighthouse audit
  - Target: 90+ Performance
  - Target: 100 Accessibility
  - Target: 100 Best Practices
  - Target: 100 SEO

- [ ] Optimize images
  - Use WebP format
  - Compress images
  - Proper dimensions

- [ ] Check bundle size
  - Aim for < 200KB initial load

### 7. Accessibility

- [ ] Test keyboard navigation
- [ ] Test with screen reader
- [ ] Verify color contrast
- [ ] Check ARIA labels
- [ ] Verify semantic HTML

## Vercel Deployment

### 1. Prepare Repository

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial portfolio build"

# Create GitHub repository and push
git remote add origin https://github.com/andreasmargono/portfolio.git
git branch -M main
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to https://vercel.com
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: Next.js
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)

5. Add Environment Variables:
   ```
   NEXT_PUBLIC_FORMSPREE_FORM_ID=your_form_id
   NEXT_PUBLIC_SITE_URL=https://yourdomain.com
   ```

6. Click "Deploy"

### 3. Post-Deployment

- [ ] Verify deployment at Vercel URL
- [ ] Test all pages
- [ ] Test contact form
- [ ] Test all external links
- [ ] Check mobile responsiveness
- [ ] Run Lighthouse on production URL

### 4. Custom Domain (Optional)

1. Go to Vercel project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions
5. Wait for DNS propagation (can take up to 48 hours)
6. Verify SSL certificate is active

### 5. Analytics (Optional)

- [ ] Enable Vercel Analytics
- [ ] Add Google Analytics (if desired)
- [ ] Set up monitoring

## Post-Deployment

### 1. SEO

- [ ] Submit sitemap to Google Search Console
  ```
  https://yourdomain.com/sitemap.xml
  ```

- [ ] Submit URL to Google Search Console
- [ ] Verify site ownership
- [ ] Monitor indexing status

### 2. Social Media

- [ ] Update LinkedIn with portfolio URL
- [ ] Update GitHub profile with portfolio URL
- [ ] Share portfolio on social media
- [ ] Test Open Graph preview on social platforms

### 3. Testing

- [ ] Test on multiple devices
  - Desktop (Chrome, Firefox, Safari, Edge)
  - Mobile (iOS Safari, Android Chrome)
  - Tablet

- [ ] Test all user flows:
  - Navigation
  - Contact form submission
  - External links
  - Scroll animations

### 4. Monitoring

- [ ] Set up uptime monitoring
- [ ] Monitor Vercel Analytics
- [ ] Check for broken links periodically
- [ ] Monitor contact form submissions

## Maintenance

### Regular Updates

- [ ] Update projects as you complete them
- [ ] Update experiences when changing jobs
- [ ] Keep skills current
- [ ] Update resume PDF
- [ ] Respond to contact form submissions within 24 hours

### Performance Monitoring

- [ ] Run Lighthouse monthly
- [ ] Check Core Web Vitals
- [ ] Monitor bundle size
- [ ] Update dependencies regularly

### Content Updates

```bash
# Make changes to data files
# Commit changes
git add .
git commit -m "Update: [description]"
git push

# Vercel will automatically deploy
```

## Troubleshooting

### Build Failures

1. Check build logs in Vercel dashboard
2. Verify environment variables are set
3. Test build locally: `npm run build`
4. Check for TypeScript errors

### Form Not Working

1. Verify Formspree form ID is correct
2. Check environment variable is set in Vercel
3. Test form locally
4. Check Formspree dashboard for submissions

### Images Not Loading

1. Verify images are in `public/` directory
2. Check image paths are correct
3. Verify images are optimized
4. Check Next.js Image component configuration

### Styling Issues

1. Clear browser cache
2. Check Tailwind configuration
3. Verify CSS is being loaded
4. Check for CSS conflicts

## Support

If you encounter issues:

1. Check Vercel documentation: https://vercel.com/docs
2. Check Next.js documentation: https://nextjs.org/docs
3. Check GitHub issues
4. Contact support

---

**Last Updated:** 2025-11-18
