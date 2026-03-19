# Project Architecture & Documentation

## 📋 Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Component Documentation](#component-documentation)
5. [API Documentation](#api-documentation)
6. [Database Schema](#database-schema)
7. [Styling System](#styling-system)
8. [Performance Considerations](#performance-considerations)

---

## 🏗️ Architecture Overview

### Frontend Architecture
- **Framework**: Next.js 15 (App Router)
- **State Management**: React hooks + Context API
- **Styling**: Tailwind CSS + custom CSS
- **Build Tool**: Next.js built-in bundler (SWC)

### Backend Architecture
- **API**: Next.js serverless functions (API Routes)
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Custom validation utilities
- **Error Handling**: Try-catch with proper error responses

### Data Flow
```
User Browser
    ↓
Next.js Frontend (React Components)
    ↓
API Routes (Backend Logic)
    ↓
MongoDB Database
```

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18, Next.js 15 | UI rendering, routing |
| **Styling** | Tailwind CSS | Utility-first CSS framework |
| **Animations** | Framer Motion | Smooth transitions |
| **Icons** | React Icons | Icon library |
| **Backend** | Node.js, Next.js Routes | Server logic |
| **Database** | MongoDB | NoSQL data persistence |
| **ODM** | Mongoose | MongoDB object modeling |
| **Language** | TypeScript | Type safety |
| **Validation** | Custom utils | Input validation |
| **Deployment** | Vercel | Hosting platform |

---

## 📁 Project Structure

```
serox-tradings/
├── .github/
│   └── copilot-instructions.md
│
├── public/
│   ├── images/          # Static images and assets
│   └── documents/       # PDFs and downloadable files
│
├── src/
│   ├── app/             # App Router pages and layouts
│   │   ├── api/         # API endpoints
│   │   │   ├── contact/
│   │   │   │   └── route.ts         # POST contact form
│   │   │   └── messages/[id]/
│   │   │       └── route.ts         # GET/DELETE messages
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx             # About page
│   │   ├── services/
│   │   │   └── page.tsx             # Services listing
│   │   ├── portfolio/
│   │   │   └── page.tsx             # Projects showcase
│   │   ├── contact/
│   │   │   └── page.tsx             # Contact page
│   │   ├── admin/
│   │   │   └── page.tsx             # Admin dashboard
│   │   │
│   │   ├── layout.tsx               # Root layout
│   │   ├── page.tsx                 # Home page
│   │   └── globals.css              # Global styles
│   │
│   ├── components/
│   │   ├── common/                  # Reusable components
│   │   │   ├── Header.tsx           # Navigation header
│   │   │   ├── Footer.tsx           # Footer
│   │   │   ├── Button.tsx           # Button component (variants)
│   │   │   ├── Cards.tsx            # Card components
│   │   │   └── ContactForm.tsx      # Form component
│   │   │
│   │   └── sections/
│   │       └── HomePageSections.tsx # Page section components
│   │
│   ├── lib/
│   │   ├── db/
│   │   │   └── connect.ts           # MongoDB connection
│   │   └── models/
│   │       └── Message.ts           # MongoDB schema
│   │
│   ├── types/
│   │   └── index.ts                 # TypeScript interfaces
│   │
│   └── utils/
│       ├── constants.ts             # Static data (services, projects)
│       └── validation.ts            # Input validation functions
│
├── .env.example                     # Environment template
├── .env.local                       # Local environment (development)
├── .eslintrc.json                   # ESLint configuration
├── .gitignore                       # Git ignore rules
├── next.config.ts                   # Next.js configuration
├── postcss.config.js                # PostCSS configuration
├── tailwind.config.ts               # Tailwind CSS configuration
├── tsconfig.json                    # TypeScript configuration
│
├── package.json                     # Dependencies
├── package-lock.json                # Dependency lock file
│
├── README.md                        # Main documentation
├── QUICKSTART.md                    # Quick start guide
├── DEPLOYMENT.md                    # Deployment guide
└── ARCHITECTURE.md                  # This file
```

---

## 🧩 Component Documentation

### Header Component (`src/components/common/Header.tsx`)
**Purpose**: Navigation and branding
- Responsive mobile menu
- Logo with company branding
- Navigation links to all pages
- CTA button for contact

**Props**: None (uses constants)

**Features**:
- Mobile-first responsive design
- Sticky positioning
- Smooth animations

### Footer Component (`src/components/common/Footer.tsx`)
**Purpose**: Footer with links and contact info
- Quick links
- Company information
- Contact details
- Social media links
- Copyright

**Props**: None (uses constants)

### Button Component (`src/components/common/Button.tsx`)
**Purpose**: Reusable button component with variants

**Props**:
```typescript
interface ButtonProps {
  children: ReactNode;
  href?: string;              // Link destination (Link vs Button)
  onClick?: () => void;       // Click handler
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  className?: string;         // Additional classes
  type?: "button" | "submit" | "reset";
}
```

**Usage**:
```jsx
<Button href="/contact" variant="primary" size="lg">
  Get Quote
</Button>
```

### Card Components (`src/components/common/Cards.tsx`)

#### ServiceCard
Displays service information
```jsx
<ServiceCard
  title="Solar Installation"
  description="Professional solar setup"
  features={["Installation", "Testing"]}
  icon="☀️"
/>
```

#### ProjectCard
Displays project information
```jsx
<ProjectCard
  title="Solar Farm Project"
  description="500kW installation"
  category="Solar & Renewable"
  services={["Termination", "Earthing"]}
  year={2024}
  image="/images/project.jpg"
/>
```

### ContactForm Component (`src/components/common/ContactForm.tsx`)
**Purpose**: Handles contact form submissions

**Features**:
- Form validation
- Error/success messages
- API integration
- Loading states

### Page Section Components (`src/components/sections/HomePageSections.tsx`)

#### HeroSection
- Main hero with CTA buttons
- Trust indicators (experience, projects, satisfaction)

#### ServicesPreviewSection
- Grid of service categories
- Brief descriptions
- Links to full services page

#### WhyChooseUsSection
- Key benefits
- Trust factors with icons

#### CTASection
- Call-to-action
- Encourages user engagement

---

## 📡 API Documentation

### Contact Submission Endpoint

**POST** `/api/contact`

**Request**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+27 123 456 789",
  "service": "Solar Solutions",
  "message": "I'm interested in your services..."
}
```

**Response (Success - 201)**:
```json
{
  "success": true,
  "message": "Thank you for your submission. We will contact you shortly.",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

**Response (Error - 400)**:
```json
{
  "success": false,
  "errors": [
    "Name must be at least 2 characters long",
    "Please provide a valid email address"
  ]
}
```

### Get Messages Endpoint

**GET** `/api/contact`

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "+27 123 456 789",
      "service": "Solar Solutions",
      "message": "Message content...",
      "read": false,
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Get Single Message Endpoint

**GET** `/api/messages/[id]`

**Response**: Message object (marked as read)

### Delete Message Endpoint

**DELETE** `/api/messages/[id]`

**Response**:
```json
{
  "success": true,
  "message": "Message deleted successfully"
}
```

---

## 🗄️ Database Schema

### Message Model

```typescript
messageSchema = {
  name: {
    type: String,
    required: true,
    maxlength: 50,
    trim: true
  },
  email: {
    type: String,
    required: true,
    match: /regex/
  },
  phone: {
    type: String,
    required: false,
    trim: true
  },
  service: {
    type: String,
    required: false,
    trim: true
  },
  message: {
    type: String,
    required: true,
    maxlength: 1000
  },
  read: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    auto: true
  }
}
```

### Indexes
```javascript
// Recommended for performance
db.messages.createIndex({ createdAt: -1 });
db.messages.createIndex({ email: 1 });
db.messages.createIndex({ read: 1 });
```

---

## 🎨 Styling System

### Color Palette
- **Primary**: `#0b1d3a` (Dark Blue) - Main background
- **Secondary**: `#1a2d4d` (Lighter Blue) - Accents
- **Accent**: `#d4af37` (Gold) - Interactive elements
- **Accent Light**: `#ffd700` (Bright Gold) - Highlights
- **Text Light**: `#f0f0f0` - Primary text
- **Dark**: `#0a0e27` - Dark background

### CSS Variables
```css
:root {
  --primary: #0b1d3a;
  --secondary: #1a2d4d;
  --accent: #d4af37;
  --text-light: #f0f0f0;
}
```

### Tailwind Configuration
```typescript
extend: {
  colors: {
    primary: "#0b1d3a",
    secondary: "#1a2d4d",
    accent: "#d4af37",
    "accent-light": "#ffd700",
    "text-light": "#f0f0f0",
    dark: "#0a0e27",
  }
}
```

### Animation Keyframes
- **fadeIn**: Fade in effect (0.6s)
- **slideInUp**: Slide up from bottom (0.6s)
- **slideInDown**: Slide down from top (0.6s)
- **blob**: Floating blob animation (7s)

---

## ⚡ Performance Considerations

### Code Splitting
- Automatic via Next.js App Router
- Components lazy-loaded when needed

### Image Optimization
- Use Next.js Image component
- Automatic format conversion
- Responsive image sizing

### Database Optimization
- Add indexes on frequently queried fields
- Paginate results for large datasets
- Cache static content

### Caching Strategy
- Static pages: Pre-rendered at build time
- Dynamic pages: Revalidated on demand
- API responses: Cached by default

### Bundle Size
- Tree-shaking removes unused code
- Dynamic imports for large libraries
- CSS minification with Tailwind

### SEO Optimization
- Meta tags in layout
- Open Graph tags
- Structured data
- XML sitemap
- robots.txt

---

## 🔄 Data Flow Examples

### Contact Form Submission
```
1. User fills form on /contact page
2. Form validation (client-side)
3. Submit to POST /api/contact
4. Server-side validation
5. Save to MongoDB
6. Return success/error response
7. Show message to user
8. Admin sees in /admin dashboard
```

### Admin Message Retrieval
```
1. Admin opens /admin page
2. useEffect triggers fetch
3. GET /api/contact retrieves all messages
4. Display in list
5. Click message for details
6. GET /api/messages/[id] marks as read
7. Show full message details
```

---

## 🚀 Deployment Flow

### Development
```
Local Development
    ↓
npm run dev (Hot reload)
```

### Production
```
Code Push to GitHub
    ↓
GitHub Actions CI/CD (if configured)
    ↓
Vercel Automatic Deploy
    ↓
Build & Test
    ↓
Deploy to Production
    ↓
Live Website
```

---

## 📊 Monitoring & Analytics

### Error Tracking (Optional)
- Sentry integration for production errors
- Error logging and alerting

### Performance Monitoring
- Vercel Analytics
- Core Web Vitals
- Database query monitoring

### User Analytics (Optional)
- Google Analytics
- Page view tracking
- User behavior analysis

---

## 🔒 Security Considerations

### Current Implementation
- Input validation on all forms
- XSS protection via React
- CSRF tokens available
- Environment variables for secrets

### Recommended Enhancements
- Implement authentication for admin
- Add rate limiting
- Enable CORS restrictions
- Use HTTPS/SSL
- Database encryption at rest
- API key authentication

---

## 📚 Additional Resources

- **Next.js App Router**: https://nextjs.org/docs/app
- **MongoDB Docs**: https://docs.mongodb.com/
- **Tailwind CSS**: https://tailwindcss.com/
- **TypeScript**: https://www.typescriptlang.org/docs/
- **React Hooks**: https://react.dev/reference/react/hooks

---

**Last Updated**: March 2024
**Version**: 1.0.0
