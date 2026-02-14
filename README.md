# 🎨 Artisan Marketplace - Complete MERN Stack

A full-featured e-commerce platform for handmade products and local artisans built with MERN (MongoDB, Express, React, Node.js).

## 🧱 Tech Stack

- **Frontend**: React.js + Tailwind CSS + Redux Toolkit
- **Backend**: Node.js + Express.js
- **Database**: MongoDB + Mongoose ODM
- **Authentication**: JWT + bcrypt
- **Payments**: Razorpay / Stripe (test mode)
- **Image Uploads**: Cloudinary
- **State Management**: Redux Toolkit
- **Email**: Nodemailer

## 👥 User Roles

### 👤 Customer
- Register and Login with email verification
- Browse products and explore artisans
- Add products to cart and wishlist
- Place orders with secure checkout
- Track order status in real-time
- Leave reviews and ratings
- Manage profile and address book

### 🎨 Artisan (Seller)
- Apply for artisan verification
- Create comprehensive artisan profile
- Add, edit, and manage products
- View order history and earnings
- Analytics dashboard (sales, orders, revenue)
- Manage product inventory
- Respond to customer reviews

### 🛠️ Admin
- Approve/reject artisan applications
- Manage product categories
- Monitor all users and transactions
- Review platform statistics
- Handle disputes and complaints
- Manage system configurations

## 🌟 Core Features

✅ Multi-vendor marketplace with artisan profiles
✅ Product search with advanced filters
✅ Shopping cart and wishlist functionality
✅ Secure payment integration (Razorpay/Stripe)
✅ Order management and tracking
✅ Review and rating system
✅ Artisan profile pages with portfolios
✅ Admin dashboard with analytics
✅ Email notifications
✅ Image upload and optimization
✅ Responsive design (Mobile-first)
✅ JWT-based authentication

## 📁 Project Folder Structure

```
artisan-marketplace/
├── backend/
│   ├── config/
│   │   ├── database.js
│   │   ├── cloudinary.js
│   │   └── environment.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Artisan.js
│   │   ├── Product.js
│   │   ├── Order.js
│   │   ├── Review.js
│   │   ├── Cart.js
│   │   ├── Category.js
│   │   └── Wishlist.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── artisanRoutes.js
│   │   ├── productRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── paymentRoutes.js
│   │   ├── reviewRoutes.js
│   │   ├── adminRoutes.js
│   │   └── cartRoutes.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── artisanController.js
│   │   ├── productController.js
│   │   ├── orderController.js
│   │   ├── paymentController.js
│   │   ├── reviewController.js
│   │   ├── adminController.js
│   │   └── cartController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── uploadHandler.js
│   ├── utils/
│   │   ├── emailService.js
│   │   ├── validators.js
│   │   └── helpers.js
│   ├── seeds/
│   │   └── seedDatabase.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   └── SearchBar.jsx
│   │   │   ├── customer/
│   │   │   │   ├── ProductCard.jsx
│   │   │   │   ├── ProductDetail.jsx
│   │   │   │   ├── ArtisanCard.jsx
│   │   │   │   ├── Cart.jsx
│   │   │   │   ├── Checkout.jsx
│   │   │   │   ├── OrderTracking.jsx
│   │   │   │   └── ReviewForm.jsx
│   │   │   ├── artisan/
│   │   │   │   ├── ArtisanDashboard.jsx
│   │   │   │   ├── ProductManagement.jsx
│   │   │   │   ├── OrderManagement.jsx
│   │   │   │   ├── ArtisanProfile.jsx
│   │   │   │   └── EarningsAnalytics.jsx
│   │   │   ├── admin/
│   │   │   │   ├── AdminDashboard.jsx
│   │   │   │   ├── ArtisanApprovals.jsx
│   │   │   │   ├── UserManagement.jsx
│   │   │   │   ├── CategoryManagement.jsx
│   │   │   │   └── PlatformAnalytics.jsx
│   │   │   ├── auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   ├── Register.jsx
│   │   │   │   ├── ForgotPassword.jsx
│   │   │   │   └── ArtisanApplicationForm.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── ProductsPage.jsx
│   │   │   ├── ArtisansPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   └── NotFound.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── productService.js
│   │   │   ├── orderService.js
│   │   │   ├── artisanService.js
│   │   │   ├── paymentService.js
│   │   │   └── uploadService.js
│   │   ├── store/
│   │   │   ├── slices/
│   │   │   │   ├── authSlice.js
│   │   │   │   ├── cartSlice.js
│   │   │   │   ├── productSlice.js
│   │   │   │   ├── orderSlice.js
│   │   │   │   └── filterSlice.js
│   │   │   └── store.js
│   │   ├── styles/
│   │   │   └── globals.css
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── .env
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .gitignore
│
├── requirements.txt
├── SETUP_GUIDE.md
├── API_DOCUMENTATION.md
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB (local or cloud)
- npm or yarn
- Cloudinary account
- Razorpay/Stripe account (test keys)

### Installation Steps

#### 1. Backend Setup
```bash
cd backend
npm install
# Configure .env file
npm start
```

#### 2. Frontend Setup
```bash
cd frontend
npm install
# Configure .env file
npm start
```

#### 3. Database Setup
```bash
# Run seed script to populate initial data
npm run seed
```

## 📚 Documentation Files Included

1. **README.md** - This file (overview)
2. **SETUP_GUIDE.md** - Detailed step-by-step setup instructions
3. **requirements.txt** - All dependencies and versions
4. **API_DOCUMENTATION.md** - Complete API endpoints documentation
5. **.env.example** files - Template for environment variables

## 🔐 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
SMTP_EMAIL=your_email@gmail.com
SMTP_PASSWORD=your_app_password
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_RAZORPAY_KEY=your_razorpay_key
```

## 📦 Dependencies Summary

### Backend
- express, mongoose, bcryptjs, jsonwebtoken
- dotenv, cors, multer, cloudinary
- nodemailer, axios
- stripe (optional alternative to razorpay)

### Frontend
- react, react-router-dom, redux-toolkit, react-redux
- axios, tailwindcss, react-icons
- react-hot-toast, date-fns

## 🎯 API Endpoints Overview

- **Auth**: `/api/auth/*` (login, register, logout, verify)
- **Users**: `/api/users/*` (profile, address, preferences)
- **Products**: `/api/products/*` (CRUD, search, filter)
- **Artisans**: `/api/artisans/*` (profile, apply, stats)
- **Orders**: `/api/orders/*` (create, status, history)
- **Cart**: `/api/cart/*` (add, remove, update)
- **Payments**: `/api/payments/*` (process, verify)
- **Admin**: `/api/admin/*` (manage users, artisans, products)

## 🛠️ Development

### Frontend Development
```bash
cd frontend
npm start
# Runs on http://localhost:3000
```

### Backend Development
```bash
cd backend
npm start
# Runs on http://localhost:5000
```

### With MongoDB
```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env
```

## 📝 Common Commands

```bash
# Install dependencies
npm install

# Run development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Seed database with sample data
npm run seed

# Format code
npm run format
```

## 🔧 Troubleshooting

- **MongoDB Connection**: Ensure MongoDB is running and URI is correct
- **Cloudinary**: Verify API keys and credentials
- **CORS Issues**: Check backend CORS configuration
- **JWT Issues**: Clear localStorage and login again
- **Port Already in Use**: Change PORT in .env or kill process

## 📊 Database Schema

The project includes 7 main collections:
- **Users**: Customer and admin accounts
- **Artisans**: Seller profiles with verification status
- **Products**: Items created by artisans
- **Orders**: Purchase records with status tracking
- **Reviews**: Ratings and feedback on products
- **Cart**: Temporary shopping cart data
- **Categories**: Product classification

## 🚀 Deployment

### Backend (Heroku/Railway/Render)
```bash
# Ensure Procfile exists
git push heroku main
```

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy the build folder
```

## 📞 Support & Contribution

For issues, features, or contributions:
1. Create a detailed bug report
2. Submit pull requests with improvements
3. Follow code style guidelines
4. Add tests for new features

## 📄 License

MIT License - Free to use and modify

---

**Happy Building! 🎨✨**

For detailed setup instructions, see `SETUP_GUIDE.md`
For API documentation, see `API_DOCUMENTATION.md`