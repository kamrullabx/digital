# 🚀 ELITE DIGITAL TOOL

<div align="center">

**Premium Digital Products E-Commerce Platform**

Modern, responsive React website for selling digital products with fast delivery, secure checkout, and 24/7 support.

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1.12-646CFF?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.14-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Private-red)]()

</div>

---

## ✨ Features

### 🎨 Modern Design
- **Gradient Backgrounds** - Beautiful gradient themes with animated blobs
- **Responsive Layout** - Perfect on mobile, tablet, and desktop
- **Smooth Animations** - Hover effects, transitions, and micro-interactions
- **Dark Theme** - Professional dark mode with glassmorphism effects

### 🛍️ Product Showcase
- **Product Cards** - Eye-catching cards with icons, prices, and discounts
- **Buy Now Modal** - Quick contact popup with WhatsApp
- **Discount Display** - Shows original price vs. discounted price
- **Product Variants** - Support for multiple product options (100GB, 2TB, etc.)

### 📱 Features
- **Auto-hiding Navbar** - Smart navbar that hides on scroll down
- **Floating Contact Button** - Quick access to WhatsApp
- **Testimonials Section** - Customer reviews with country flags
- **Free Tools Page** - Collection of free utilities (Student ID Generator, FixLab, IP8)
- **404 Page** - Beautiful animated error page

### 🔍 SEO Optimized
- **Meta Tags** - Complete Open Graph and Twitter Card support
- **Structured Data** - JSON-LD schema for Organization and Products
- **Sitemap & Robots.txt** - Search engine friendly
- **Semantic HTML** - Proper heading hierarchy and ARIA labels
- **Canonical URLs** - Prevents duplicate content issues

### 📞 Contact Integration
- **WhatsApp** - Direct deep linking to native app (+1 415 326-3630)
- **Fast Response** - Optimized for instant app opening

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3.1 | UI framework |
| **React Router** | 6.28.0 | Client-side routing |
| **Vite** | 7.1.12 | Build tool & dev server |
| **Tailwind CSS** | 3.4.14 | Utility-first CSS |
| **React Icons** | 5.3.0 | Icon library |
| **React Helmet Async** | Latest | Dynamic meta tags |
| **html2canvas** | 1.4.1 | Image generation |

---

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd digital-products-seller
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

---

## 📁 Project Structure

```
digital-products-seller/
├── public/
│   ├── favicon.svg          # Favicon
│   ├── logo.svg             # Logo
│   ├── robots.txt           # SEO robots file
│   ├── sitemap.xml          # SEO sitemap
│   └── student-id/          # Student ID tool files
├── src/
│   ├── components/
│   │   ├── BuyModal.jsx     # Buy Now popup
│   │   ├── Flag.jsx         # Country flag component
│   │   ├── FloatingContact.jsx  # Floating WhatsApp button
│   │   ├── Footer.jsx       # Footer component
│   │   ├── GoogleWord.jsx   # Brand name with Google colors
│   │   ├── Header.jsx       # Navigation bar
│   │   ├── ProductCard.jsx  # Product card component
│   │   └── SEO.jsx          # SEO meta tags component
│   ├── pages/
│   │   ├── About.jsx        # About page
│   │   ├── Contact.jsx      # Contact page
│   │   ├── FreeTools.jsx    # Free tools page
│   │   ├── Home.jsx         # Home page
│   │   ├── NotFound.jsx     # 404 error page
│   │   └── Privacy.jsx      # Privacy policy
│   ├── styles/
│   │   └── index.css        # Global styles
│   ├── App.jsx              # Main app component
│   └── main.jsx             # Entry point
├── index.html               # HTML template
├── package.json             # Dependencies
├── tailwind.config.js       # Tailwind configuration
└── vite.config.js           # Vite configuration
```

---

## 🎯 Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero section, product cards, testimonials |
| `/about` | About | Company information, features, FAQ |
| `/contact` | Contact | WhatsApp contact option |
| `/privacy` | Privacy | Privacy policy and data handling |
| `/free-tools` | Free Tools | Collection of free online tools |
| `/student-id/index.html` | Student ID Generator | Free ID card generator (static) |
| `/*` | 404 | Animated error page |

---

## 🎨 Customization

### Update Contact Information

**WhatsApp Number** (in all components):
- `src/components/FloatingContact.jsx`
- `src/components/BuyModal.jsx`
- `src/components/Footer.jsx`
- `src/pages/Contact.jsx`

Change: `+14153263630` to your number

### Update Products

Edit `src/pages/Home.jsx` - modify the `products` array:

```javascript
{
  name: 'Product Name',
  description: 'Product description',
  price: '$X.XX/mo',
  oldPrice: '$Y.YY/mo',  // Optional: for discount
  promo: 'Discount',      // Optional: badge text
  variants: ['Option 1', 'Option 2'],  // Optional
  accent: 'from-color-500 to-color-600',
  icon: FaIconName,
  tone: 'color-name',
}
```

### Update Domain & SEO

1. **Domain** - Update in these files:
   - `src/components/SEO.jsx` - `siteUrl` variable
   - `public/sitemap.xml` - All `<loc>` URLs
   - `public/robots.txt` - Sitemap URL
   - `index.html` - Open Graph and Twitter meta tags

2. **Logo & Images**:
   - Replace `public/logo.svg` with your logo
   - Add `public/og-image.jpg` (1200x630px) for social sharing

### Brand Colors

Edit `tailwind.config.js` to customize:
- Primary colors
- Gradient combinations
- Shadow effects

---

## 🚀 Deployment

### Cloudflare Pages (Recommended)

1. Push code to GitHub
2. Connect repository in Cloudflare Pages
3. Build command: `npm run build`
4. Output directory: `dist`
5. Update domain in SEO files (see above)

### Other Platforms

- **Vercel**: Connect GitHub repo
- **Netlify**: Drag & drop `dist` folder
- **GitHub Pages**: Use GitHub Actions

---

## 📱 Features in Detail

### Product Cards
- Hover effects with glow
- Discount badges
- Price comparison (old vs new)
- Icon-based design
- Responsive grid layout

### Buy Modal
- Inline popover (within card)
- WhatsApp button
- Fast app opening (native deep links)
- Smooth animations

### Testimonials
- Static featured reviews
- Infinite scrolling marquee
- Country flags from CDN
- 5-star ratings

### Free Tools
- Student ID Card Generator
- FixLab (Windows & Office Activation)
- IP8 (IP & Privacy Inspector)
- Coming soon placeholders

---

## 🔒 Privacy & Security

- No data collection without consent
- Private mode operations
- Secure payment methods
- No email tracking
- GDPR-friendly policies

---

## 📞 Support

- **WhatsApp**: +1 (415) 326-3630
- **Response Time**: 5-15 minutes (24/7)

---

## 📄 License

Private - All rights reserved

---

## 🙏 Credits

- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Flags**: [flagcdn.com](https://flagcdn.com/)
- **Fonts**: [Google Fonts - Poppins](https://fonts.google.com/specimen/Poppins)

---

<div align="center">

**Made with ❤️ by ELITE DIGITAL TOOL**

[Live Site](https://elitetool.pages.dev) • [Contact](https://elitetool.pages.dev/contact)

</div>
