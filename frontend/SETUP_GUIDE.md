# Frontend Setup & Run Guide

## 📋 Prerequisites

- Node.js 16+ 
- npm 8+ or yarn 3+
- Backend API running on http://localhost:5000

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Configure Environment
Create/update `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start Development Server
```bash
npm run dev
```

Open http://localhost:5173 in your browser.

## 📦 Available Scripts

### Development
```bash
npm run dev
```
Starts Vite dev server with hot reload

### Build
```bash
npm run build
```
Creates optimized production build in `dist/` folder

### Preview
```bash
npm run preview
```
Locally preview production build

## 🎯 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx      # Navigation bar
│   ├── HeroSearch.jsx  # Search section
│   ├── PackageCard.jsx # Package display card
│   ├── Chatbot.jsx     # Chat widget
│   ├── Map.jsx         # Map integration
│   └── Footer.jsx      # Footer
├── pages/              # Page components
│   ├── Home.jsx
│   ├── Packages.jsx
│   ├── ForeignTours.jsx
│   ├── PackageDetails.jsx
│   ├── Flights.jsx
│   ├── Hotels.jsx
│   ├── Buses.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Profile.jsx
│   └── AdminDashboard.jsx
├── context/            # React Context
│   ├── AuthContext.jsx
│   └── ThemeContext.jsx
├── services/           # API calls
│   └── api.js
├── App.jsx            # Main app
├── main.jsx           # React entry
└── index.css          # Global styles
```

## 🔑 Key Features Implemented

### ✅ Completed
- [x] Responsive navbar with theme toggle
- [x] Hero search section with multiple tabs
- [x] Package browsing with filters
- [x] Dark/Light theme support
- [x] Authentication system (Login/Register)
- [x] User profile with booking history
- [x] Admin dashboard
- [x] Wishlist functionality
- [x] Chatbot widget
- [x] Google Maps integration
- [x] Footer with links
- [x] Complete routing

### 🔄 Ready for Backend Integration
- [ ] API endpoints configuration
- [ ] Payment gateway integration (Razorpay)
- [ ] Email notifications
- [ ] Advanced analytics

## 🎨 Customization

### Colors
Edit `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      primary: "#FF6B35",   // Orange
      secondary: "#004E89", // Blue
      accent: "#F7931E",    // Gold
    }
  }
}
```

### Fonts
Update in `index.css` or `tailwind.config.js`

### Dark Mode
Automatically applied with `dark:` prefix in Tailwind classes

## 📱 Responsive Design

All components are mobile-first with breakpoints:
- `sm`: 640px
- `md`: 768px  
- `lg`: 1024px
- `xl`: 1280px

## 🔐 Authentication Flow

1. User registers → JWT token stored in localStorage
2. User login → Auth context updated
3. Protected routes check auth status
4. Token sent with all API requests

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change port in vite.config.js
# Or kill process on port 5173
```

### Dependencies Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Check Node version
node --version

# Update npm
npm install -g npm@latest
```

## 📚 Component Documentation

### Navbar
- Theme toggle button
- Responsive mobile menu
- Authentication buttons
- Profile dropdown

### HeroSearch
- Tab-based search interface
- Support for flights, hotels, buses, packages
- Responsive grid layout

### PackageCard
- Image gallery
- Rating display
- Price with discount
- Wishlist button
- Link to details

### Chatbot
- Floating widget
- Message history
- Real-time responses
- Minimizable

## 🌐 API Integration

All API calls go through `services/api.js`:

```javascript
import { getPackages, createBooking } from './services/api'

// Usage
const packages = await getPackages()
await createBooking(bookingData)
```

## 💾 State Management

### AuthContext
- User authentication
- Token management
- Login/Register/Logout

### ThemeContext
- Dark/Light mode
- Persistence in localStorage

## 🚀 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

### Traditional Hosting
```bash
npm run build
# Upload dist/ folder to server
```

## 📊 Performance Optimization

- ✅ Code splitting with React Router
- ✅ Image optimization
- ✅ CSS minification
- ✅ JS bundling
- ✅ Lazy loading routes
- ✅ Efficient re-renders

## 🔒 Security Best Practices

- ✅ JWT authentication
- ✅ Environment variables for secrets
- ✅ CORS configuration
- ✅ Input validation
- ✅ Protected admin routes

## 📞 Support & Issues

For issues:
1. Check browser console for errors
2. Verify backend is running
3. Check .env configuration
4. Review network tab in DevTools

## 📄 Additional Resources

- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)

---

**Happy Coding! 🎉**
