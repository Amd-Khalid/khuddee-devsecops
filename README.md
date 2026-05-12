# 🍽️ Khudee Café Website

A modern, responsive website for Khudee Café - Pakistan's first café and bakery run by individuals with cognitive disabilities. This social venture by KVTC provides vocational training in hospitality and food services while offering a cozy Mediterranean-inspired dining experience.

## ✨ Features

### 🛒 **Customer Experience**
- **Interactive Menu System** - Browse categorized menu with real-time availability
- **Smart Shopping Cart** - Dropdown cart, sidebar view, and floating mobile button
- **Two-Step Checkout** - Customer details and payment method selection
- **Multiple Payment Options** - Cash on delivery, mobile payments (EasyPaisa/JazzCash)
- **Catering Services** - Specialized catering menu with quote request system
- **Contact & Inquiries** - Customer inquiry form and location information

### 🔧 **Admin Dashboard**
- **Menu Management** - Add, edit, and toggle menu item availability
- **Order Management** - View, update, and manage customer orders
- **Catering Requests** - Handle catering inquiries and quotes
- **Customer Support** - Manage contact form submissions and hiring requests
- **Analytics** - Track sales, popular items, and customer insights

### 🎨 **Design & UI**
- **Responsive Design** - Optimized for desktop, tablet, and mobile
- **Modern UI** - Clean, accessible interface with smooth animations
- **Fast Performance** - Optimized images and efficient loading
- **SEO Friendly** - Proper meta tags and structured data

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/khudee-website.git
   cd khudee-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```bash
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

4. **Set up the database**
   - Create a new Supabase project
   - Run the SQL commands from `supabase-policies.sql` in your Supabase SQL editor
   - Set up the required storage buckets: `menu-images`, `catering-images`, `payment-proofs`

5. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with SSR/SSG
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Headless UI** - Unstyled, accessible UI components

### Backend & Database
- **Supabase** - Backend as a Service (BaaS)
- **PostgreSQL** - Relational database
- **Row Level Security (RLS)** - Database-level security
- **Supabase Storage** - File and image storage

### Additional Tools
- **React Hook Form** - Form management
- **React Hot Toast** - Toast notifications
- **Heroicons** - Icon library
- **Jest** - Testing framework

## 📁 Project Structure

```
khudee-website/
├── components/          # Reusable UI components
├── context/            # React context providers
├── lib/               # Utility functions and configurations
├── pages/             # Next.js pages and API routes
│   ├── admin/         # Admin dashboard pages
│   └── api/           # API endpoints
├── public/            # Static assets
├── styles/            # Global styles
├── utils/             # Utility functions
├── supabase-policies.sql # Database schema and policies
└── package.json
```

## 🔐 Authentication & Security

### User Roles
- **Public** - Browse menu, place orders, submit inquiries
- **Admin** - Access dashboard, manage content, view analytics
- **Super Admin** - Manage other admin users

### Security Features
- Row Level Security (RLS) policies
- Secure API endpoints
- Input validation and sanitization
- File upload restrictions

## 🎯 API Routes

### Public APIs
- `POST /api/contact/submit` - Submit contact inquiries
- `POST /api/catering/submit` - Submit catering requests
- `POST /api/talent/submit` - Submit hiring requests

### Admin APIs
- Authentication required for all admin operations
- Full CRUD operations for menu items, orders, and requests

## 🧪 Testing

Run the test suite:
```bash
npm test
```

The project includes:
- Unit tests for context providers
- Integration tests for Supabase functions
- Jest configuration with TypeScript support

## 📱 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

### Manual Deployment
```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **KVTC (Karachi Vocational Training Centre)** - For the social mission
- **Supabase** - For the backend infrastructure
- **Vercel** - For hosting and deployment
- **Next.js Team** - For the amazing framework

## 📞 Support

For support, please contact us at [khudeecafe@gmail.com](mailto:khudeecafe@gmail.com)

---

**Built with ❤️ for social impact**
