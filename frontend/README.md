# Ambai Travel Platform - Frontend

A production-level travel booking platform inspired by MakeMyTrip, built with React, Vite, Tailwind CSS, and Context API.

## 🌟 Features

- **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- **Dark/Light Theme** - User preference with localStorage persistence
- **Modern UI** - Built with Tailwind CSS for a professional look
- **Authentication** - User login/register with JWT support
- **Travel Packages** - Browse and book travel packages with filtering
- **Admin Dashboard** - Manage packages and bookings
- **Wishlist** - Save favorite packages
- **Chatbot** - AI-powered travel assistant
- **Google Maps** - Destination location visualization
- **Responsive Forms** - Search flights, hotels, buses, and packages

## 🛠️ Tech Stack

- **React 18** - UI Library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **React Router DOM** - Navigation
- **Axios** - HTTP client
- **Context API** - State management (Auth & Theme)
- **Lucide Icons** - Icon library

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Navigation with theme toggle
│   │   ├── HeroSearch.jsx       # Hero section with search tabs
│   │   ├── PackageCard.jsx      # Reusable package card component
│   │   ├── Chatbot.jsx          # AI chatbot widget
│   │   ├── Map.jsx              # Google Maps integration
│   │   └── Footer.jsx           # Footer with links
│   ├── pages/
│   │   ├── Home.jsx             # Homepage with destinations
│   │   ├── Packages.jsx         # All packages with filters
│   │   ├── ForeignTours.jsx     # International destinations
│   │   ├── PackageDetails.jsx   # Detailed package view
│   │   ├── Flights.jsx          # Flights page
│   │   ├── Hotels.jsx           # Hotels page
│   │   ├── Buses.jsx            # Buses page
│   │   ├── Login.jsx            # Login page
│   │   ├── Register.jsx         # Registration page
│   │   ├── Profile.jsx          # User profile & bookings
│   │   └── AdminDashboard.jsx   # Admin panel
│   ├── context/
│   │   ├── AuthContext.jsx      # Authentication context
│   │   └── ThemeContext.jsx     # Theme context
│   ├── services/
│   │   └── api.js               # Axios API configuration
│   ├── App.jsx                  # Main app component with routing
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles
├── public/                       # Static assets
├── package.json
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
└── index.html                   # HTML entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. **Navigate to frontend folder**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

4. **Update backend URL** (if needed)
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder.

## 🎨 UI Components

### Navbar
- Logo and branding
- Navigation menu
- Authentication buttons
- Theme toggle (Dark/Light)
- Profile dropdown (after login)
- Responsive mobile menu

### Hero Search Section
- Tab-based search (Flights, Hotels, Buses, Packages)
- Date pickers and input fields
- Search functionality

### Package Cards
- Package image
- Title and description
- Location, duration, rating
- Price display with discounts
- Wishlist button
- Link to details page

### Chatbot
- Floating widget (bottom-right)
- Message history
- AI responses
- Minimizable interface

### Admin Dashboard
- Package management (CRUD)
- Booking overview
- Statistics and analytics
- User management

## 🔑 Key Features

### Authentication
- Login with email and password
- User registration
- JWT token management
- Protected routes for admin and user pages

### Theme Management
- Dark/Light mode toggle
- Persistent preference storage
- Smooth transitions between themes

### Search & Filter
- Filter packages by price range
- Category filtering
- Location-based search
- Sort by rating/price

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Touch-friendly UI elements

## 📝 API Integration

The frontend connects to a backend API:

**Base URL**: `http://localhost:5000/api`

### Endpoints Used
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `GET /packages` - Get all packages
- `GET /packages/:id` - Get package details
- `POST /bookings` - Create booking
- `GET /bookings` - Get user bookings
- `POST /wishlist` - Add to wishlist
- `DELETE /wishlist/:id` - Remove from wishlist
- `POST /chat` - Send chat message

## 🎯 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Homepage with featured packages |
| Packages | `/packages` | All packages with filters |
| Package Details | `/package/:id` | Full package information |
| Foreign Tours | `/foreign-tours` | International destinations |
| Flights | `/flights` | Flight search (coming soon) |
| Hotels | `/hotels` | Hotel search (coming soon) |
| Buses | `/buses` | Bus search (coming soon) |
| Login | `/login` | User authentication |
| Register | `/register` | New account creation |
| Profile | `/profile` | User dashboard and bookings |
| Admin | `/admin` | Admin management panel |

## 🛡️ Security Features

- JWT token authentication
- Protected admin routes
- Input validation
- CORS support
- Environment variables for sensitive data

## 🌙 Dark Mode

- System preference detection
- Manual toggle in navbar
- Persistent storage in localStorage
- Smooth color transitions
- Custom dark mode colors for all components

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🚀 Performance

- Code splitting with React Router
- Lazy loading of routes
- Optimized images
- CSS minification
- JavaScript bundling

## 📦 Dependencies

- `react@^18.2.0` - UI library
- `react-dom@^18.2.0` - React DOM binding
- `react-router-dom@^6.20.0` - Routing
- `axios@^1.6.2` - HTTP client
- `lucide-react@^0.303.0` - Icon library
- `tailwindcss@^3.3.6` - CSS framework

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [Vite Guide](https://vitejs.dev)

## 📞 Support

For issues and questions, please contact the development team or create an issue in the repository.

## 📄 License

This project is licensed under the MIT License.

---

**Built with ❤️ by Ambai Travel Team**
