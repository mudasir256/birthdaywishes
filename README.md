# 💕 Birthday Surprise Website 💕

A beautiful, romantic website created to surprise your wife on her birthday, celebrating 6 amazing years together!

## ✨ Features

- 🎂 Beautiful hero section with animated birthday message
- 📸 6-year anniversary image gallery
- 💝 Sweet messages and romantic sections
- ⏰ Timeline showing your journey together
- ✨ Smooth animations and modern design
- 💖 Floating hearts and romantic effects

## 🚀 Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

**Important for HEIC Images:**
If you have HEIC format images in your gallery, the `heic2any` package is required for conversion. After running `npm install`, HEIC images will automatically convert to JPEG format for display in the browser.

2. Add your photos:
   - Create a folder: `public/images/`
   - Add your photos with these names:
     - `year1.jpg`, `year1-2.jpg`
     - `year2.jpg`, `year2-2.jpg`
     - `year3.jpg`, `year3-2.jpg`
     - `year4.jpg`, `year4-2.jpg`
     - `year5.jpg`, `year5-2.jpg`
     - `year6.jpg`, `year6-2.jpg`
   - You can add more photos by updating the `galleryImages` array in `components/ImageGallery.tsx`

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Customization

### Update Messages
Edit the `messages` array in `components/SweetMessages.tsx` to personalize the sweet messages.

### Update Timeline
Modify the `years` array in `components/Timeline.tsx` to reflect your actual journey together.

### Change Colors/Theme
Update the CSS variables in `app/globals.css` to match your preferred color scheme.

### Update Hero Section
Edit `components/Hero.tsx` to customize the birthday message and name.

## 🎨 Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Framer Motion** - Beautiful animations
- **Tailwind CSS** - Modern styling (via inline styles and CSS)

## 📦 Build for Production

```bash
npm run build
npm start
```

## 💝 Tips

- Add your favorite photos to make it more personal
- Customize the messages to reflect your unique relationship
- Consider adding a special video or audio message
- You can deploy this to Vercel for free to share it easily!

## 🎉 Enjoy!

This website is a labor of love. I hope it brings a smile to your wife's face on her special day! 💕

# birthdaywishes
