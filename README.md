# Quality Cargo 51 🛸

**Out of This World Moving & Delivery Services**

A modern, space-themed website for Quality Cargo 51 - a professional box truck moving and delivery business.

## 🌟 Features

- **5 Responsive Pages**: Home, Services, About, Contact, and Quote Request
- **Space/Alien Theme**: Unique cosmic design with UFO graphics and starfield animations
- **Working Contact Forms**: Integrated with Netlify Forms for easy submission handling
- **Mobile-Responsive**: Looks great on all devices - phones, tablets, and desktops
- **SEO-Friendly**: Proper meta tags and semantic HTML structure
- **Fast Loading**: Static HTML/CSS/JavaScript with Tailwind CSS via CDN
- **Accessibility**: WCAG compliant with keyboard navigation support

## 🎨 Design

- **Color Palette**:
  - Space Dark: `#0B0D21`
  - Space Blue: `#1a1d3f`
  - Cosmic Purple: `#5B21B6` & `#7C3AED`
  - Alien Cyan: `#06B6D4`
  - Alien Green: `#10B981`

- **Theme**: Professional moving company meets friendly aliens
- **Animations**: Floating UFO, starfield background, smooth transitions
- **Typography**: Clean, modern sans-serif fonts

## 📁 Project Structure

```
Box-Truck/
├── index.html          # Home page
├── services.html       # Services page
├── about.html          # About page
├── contact.html        # Contact page
├── quote.html          # Quote request page
├── css/
│   └── styles.css      # Custom styles and animations
├── js/
│   └── main.js         # JavaScript for interactivity
├── images/             # Image directory (add your photos here)
├── netlify.toml        # Netlify configuration
└── README.md           # This file
```

## 🚀 Deployment to Netlify

### Method 1: Drag & Drop (Easiest)

1. **Prepare your files**:
   - Make sure all files are in the `Box-Truck` directory
   - Add any custom images to the `images/` folder

2. **Go to Netlify**:
   - Visit [app.netlify.com](https://app.netlify.com)
   - Sign up or log in

3. **Deploy**:
   - Drag and drop the entire `Box-Truck` folder onto the Netlify dashboard
   - Wait for deployment to complete (usually takes 30-60 seconds)
   - Your site is live! 🎉

### Method 2: Git Integration (Recommended)

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit - Quality Cargo 51 website"
   git push origin main
   ```

2. **Connect to Netlify**:
   - Go to [app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose GitHub and select your repository
   - Configure build settings:
     - **Build command**: Leave empty
     - **Publish directory**: `.` (root)
   - Click "Deploy site"

3. **Enable Forms**:
   - Forms are already configured with `data-netlify="true"`
   - Netlify will automatically detect and enable them
   - View form submissions in: Site settings → Forms

### Method 3: Netlify CLI

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login**:
   ```bash
   netlify login
   ```

3. **Deploy**:
   ```bash
   cd Box-Truck
   netlify deploy --prod
   ```

## ⚙️ Configuration

### Custom Domain

1. Go to your Netlify site dashboard
2. Site settings → Domain management
3. Add your custom domain
4. Follow DNS configuration instructions

### Form Notifications

1. Go to Site settings → Forms → Form notifications
2. Set up email notifications for new submissions
3. Optionally integrate with Slack or other services

### Environment Variables (if needed)

Add in Site settings → Environment variables

## 📝 Customization Guide

### Update Contact Information

1. Open any HTML file in a text editor
2. Find and replace these placeholders:
   - `(555) 051-0051` → Your phone number
   - `hello@qualitycargo51.com` → Your email
   - `Serving Your Area` → Your service area

### Add Real Photos

1. Add your photos to the `images/` directory
2. Update the image placeholders in the HTML files
3. Recommended formats: JPG, PNG, WebP
4. Optimize images before uploading (use tools like TinyPNG)

### Change Colors

Edit `css/styles.css` and update the Tailwind config in each HTML file:
```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        'space-dark': '#YourColor',
        // ... update other colors
      }
    }
  }
}
```

### Modify Content

All content is in the HTML files. Simply open and edit:
- `index.html` - Home page content
- `services.html` - Services descriptions
- `about.html` - Company story and team
- `contact.html` - Contact information
- `quote.html` - Quote form fields

## 🧪 Testing

### Local Testing

Simply open `index.html` in your web browser. All pages should work locally.

### Test Forms

Forms will only work when deployed to Netlify. To test:
1. Deploy to Netlify
2. Fill out and submit a form
3. Check Site settings → Forms in Netlify dashboard

### Cross-Browser Testing

Test on:
- Chrome/Edge (Chromium)
- Firefox
- Safari (iOS and macOS)
- Mobile browsers

## 📱 Mobile Optimization

The site is fully responsive with:
- Mobile-friendly navigation menu
- Touch-optimized buttons
- Readable text sizes
- Optimized images
- Fast loading times

## 🔒 Security Features

- HTTPS enabled by default on Netlify
- Form spam protection with honeypot
- Security headers configured in `netlify.toml`
- XSS and clickjacking protection

## 📊 Analytics (Optional)

To add Google Analytics:
1. Get your GA tracking ID
2. Add this before `</head>` in all HTML files:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🎯 SEO Checklist

- ✅ Meta descriptions on all pages
- ✅ Semantic HTML structure
- ✅ Alt text for images (add when you upload photos)
- ✅ Mobile-responsive design
- ✅ Fast loading times
- ✅ Clean URLs
- 📝 TODO: Submit sitemap to Google Search Console
- 📝 TODO: Set up Google Business Profile

## 🐛 Troubleshooting

### Forms not working
- Make sure you're testing on the deployed Netlify site (not localhost)
- Check that `data-netlify="true"` is in the form tag
- Verify the hidden `form-name` input matches the form name

### Styles not loading
- Clear browser cache
- Check that `css/styles.css` path is correct
- Verify Tailwind CDN link is working

### Mobile menu not working
- Check browser console for JavaScript errors
- Ensure `js/main.js` is loading correctly

## 📞 Support

For questions about the website code, check:
- HTML/CSS issues: Validate at [validator.w3.org](https://validator.w3.org)
- JavaScript issues: Check browser console for errors
- Netlify issues: [docs.netlify.com](https://docs.netlify.com)

## 📄 License

This website is proprietary to Quality Cargo 51. All rights reserved.

## 🎉 Launch Checklist

Before going live, make sure to:

- [ ] Replace all placeholder contact info with real details
- [ ] Add real business photos to images folder
- [ ] Test all forms (contact and quote)
- [ ] Test on mobile devices
- [ ] Update social media links (if applicable)
- [ ] Set up form notification emails in Netlify
- [ ] Configure custom domain
- [ ] Enable HTTPS (automatic on Netlify)
- [ ] Submit to Google Search Console
- [ ] Set up Google Business Profile
- [ ] Add Google Analytics (optional)
- [ ] Test all links and pages
- [ ] Proofread all content

---

**Built with ❤️ and 👽 for Quality Cargo 51**

*Service that's out of this world!* 🚀
