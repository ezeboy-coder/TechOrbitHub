# FirmBridge - Enterprise B2B Platform

A modern, scalable, enterprise-grade B2B website for FirmBridge.org, a platform that connects businesses, vendors, and partners.

## 🚀 Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router v6** - Client-side routing
- **Framer Motion** - Animation library
- **Zustand** - State management
- **Axios** - HTTP client
- **Lucide Icons** - Icon library
- **ESLint + Prettier** - Code quality

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Card, Input, etc.)
│   ├── navigation/     # Header, Footer
│   └── auth/            # Auth-related components
├── pages/               # Page components
├── layouts/             # Layout components
├── routes/              # Route configuration
├── store/               # Zustand stores
├── services/            # API services
├── hooks/               # Custom React hooks
├── types/               # TypeScript type definitions
└── utils/               # Utility functions
```

## 🎨 Features

- ✅ **16 Complete Pages**: Home, About, Services, Solutions, Industries, Marketplace, Partners, Pricing, Blog, Case Studies, Careers, Contact, FAQ, Login, Register, Dashboard
- ✅ **Protected Routes**: Dashboard requires authentication
- ✅ **Responsive Design**: Mobile-first, fully responsive
- ✅ **SEO-Friendly**: Proper meta tags and semantic HTML
- ✅ **Component-Driven**: Reusable, well-structured components
- ✅ **Type-Safe**: Full TypeScript coverage
- ✅ **Animations**: Subtle Framer Motion animations
- ✅ **State Management**: Zustand for auth state
- ✅ **API Ready**: Axios setup with interceptors

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📄 Available Pages

- `/` - Home page
- `/about` - About page
- `/services` - Services page
- `/solutions` - Solutions page
- `/industries` - Industries page
- `/marketplace` - Marketplace (with search and filters)
- `/partners` - Partners page
- `/pricing` - Pricing plans
- `/blog` - Blog listing
- `/blog/:slug` - Individual blog post
- `/case-studies` - Case studies
- `/careers` - Careers page
- `/contact` - Contact form
- `/faq` - FAQ with accordion
- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Protected dashboard (requires auth)
- `/404` - 404 Not Found page

## 🔐 Authentication

The app includes mock authentication using Zustand with localStorage persistence. To integrate with a real backend:

1. Update `src/store/authStore.ts` with your API endpoints
2. Configure `src/services/api.ts` with your API base URL
3. Update auth interceptors as needed

## 🎨 Design System

- **Primary Color**: Blue (#0ea5e9)
- **Secondary Color**: Slate gray
- **Typography**: System fonts (Inter preferred)
- **Spacing**: Tailwind's default scale
- **Components**: Consistent, reusable UI components

## 📦 Environment Variables

Create a `.env` file for environment-specific configuration:

```env
VITE_API_URL=https://api.firmbridge.org
```

## 🚀 Deployment

The project builds to the `dist` directory. Deploy to any static hosting service:

- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

## 📝 Code Style

- ESLint for linting
- Prettier for formatting
- TypeScript strict mode enabled
- Component-driven architecture

## 🔄 Future Enhancements

- [ ] Real API integration
- [ ] User profile management
- [ ] Advanced marketplace features
- [ ] Real-time notifications
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Advanced analytics

## 📄 License

This project is proprietary and confidential.

## 👥 Contributing

This is a private project. For questions or contributions, please contact the development team.

---

Built with ❤️ for FirmBridge.org
