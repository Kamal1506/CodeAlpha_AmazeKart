# 🛍️ AmazeKart - Social Commerce Marketplace

<div align="center">
  <img src="https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="AmazeKart Banner" width="800"/>
  
  [![Java](https://img.shields.io/badge/Java-17-blue.svg)](https://www.oracle.com/java/)
  [![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.1.5-brightgreen.svg)](https://spring.io/projects/spring-boot)
  [![React](https://img.shields.io/badge/React-18.2.0-61dafb.svg)](https://reactjs.org/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-7.0-green.svg)](https://www.mongodb.com/)
  [![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
</div>

## 📋 Overview

**AmazeKart** is a modern social-commerce web platform inspired by Meesho, enabling users to browse trending products, explore curated collections, and shop at affordable Indian prices. The platform features a clean, responsive UI with dark/light mode support, real-time product browsing, secure authentication, and a complete e-commerce experience.

### ✨ Key Features

- **🛍️ Product Browsing** - Explore products by categories, trending items, and flash deals
- **🔍 Advanced Search** - Search with filters by price, category, ratings, and popularity
- **🛒 Shopping Cart** - Add/remove items, update quantities, real-time price calculation
- **❤️ Wishlist** - Save favorite products for later
- **👤 User Authentication** - Secure JWT-based login/registration
- **🌓 Dark/Light Mode** - Toggle between themes with persistent storage
- **📱 Responsive Design** - Mobile-first approach, works on all devices
- **⚡ Real-time Updates** - Instant cart and wishlist updates

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     React Frontend (Port 3000)              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │   Home   │ │ Product  │ │   Cart   │ │  Profile │      │
│  │   Page   │ │  Page    │ │   Page   │ │   Page   │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│                      Redux Store                            │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ REST API (8080)
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   Spring Boot Backend                        │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │  Auth    │ │ Product  │ │   Cart   │ │  Order   │      │
│  │Controller│ │Controller│ │Controller │ │Controller │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│                      JWT Security                            │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
              ┌─────────────────────────┐
              │    MongoDB Atlas        │
              │  (amazekart_db)         │
              └─────────────────────────┘
```

## 🚀 Technology Stack

### Frontend
- **React 18** - UI library with hooks and functional components
- **Redux Toolkit** - State management
- **React Router v6** - Navigation and routing
- **Tailwind CSS** - Styling and responsive design
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Toast notifications
- **Heroicons** - Icon library

### Backend
- **Java 17** - Core programming language
- **Spring Boot 3.1.5** - Application framework
- **Spring Security** - Authentication and authorization
- **JWT** - Token-based authentication
- **Spring Data MongoDB** - Database connectivity
- **Lombok** - Boilerplate code reduction
- **Maven** - Build and dependency management

### Database
- **MongoDB 7.0** - NoSQL database
- **MongoDB Compass** - GUI for database management
- **MongoDB Atlas** - Cloud database (optional)

## 📁 Project Structure

```
amazekart/
├── backend/                          # Spring Boot Backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/amazekart/
│   │   │   │   ├── controller/      # REST Controllers
│   │   │   │   ├── service/         # Business Logic
│   │   │   │   ├── repository/      # MongoDB Repositories
│   │   │   │   ├── model/           # Entity Classes
│   │   │   │   ├── security/        # JWT Security
│   │   │   │   ├── dto/             # Data Transfer Objects
│   │   │   │   └── util/            # Utilities
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/                     # Unit Tests
│   └── pom.xml                        # Maven Dependencies
│
├── frontend/                          # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/                # Reusable Components
│   │   │   ├── Navbar/
│   │   │   ├── Footer/
│   │   │   ├── ProductCard/
│   │   │   └── ThemeToggle/
│   │   ├── pages/                     # Page Components
│   │   │   ├── Home/
│   │   │   ├── ProductPage/
│   │   │   ├── Cart/
│   │   │   ├── Wishlist/
│   │   │   ├── Login/
│   │   │   └── Profile/
│   │   ├── redux/                      # State Management
│   │   │   ├── store.js
│   │   │   └── slices/
│   │   ├── services/                    # API Calls
│   │   ├── context/                      # Context Providers
│   │   └── utils/                         # Helper Functions
│   ├── package.json
│   └── tailwind.config.js
│
└── dataset-tools/                       # Data Generation
    ├── scripts/
    │   ├── generateMegaProducts.js
    │   ├── seedProducts.js
    │   └── seedWithRealImages.js
    ├── .env.example
    └── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- **Java JDK 17+** - [Download](https://www.oracle.com/java/technologies/javase-downloads.html)
- **Node.js 16+** - [Download](https://nodejs.org/)
- **MongoDB 7.0+** - [Download](https://www.mongodb.com/try/download/community)
- **Maven** - [Download](https://maven.apache.org/download.cgi)
- **Git** - [Download](https://git-scm.com/downloads)

### Step 1: Clone Repository
```bash
git clone https://github.com/yourusername/amazekart.git
cd amazekart
```

### Step 2: Backend Setup

```bash
# Navigate to backend
cd backend

# Create application.properties from template
cp src/main/resources/application.example.properties src/main/resources/application.properties

# Edit application.properties with your values
# Set a strong JWT secret key

# Build the project
./mvnw clean install

# Run the backend
./mvnw spring-boot:run
```

### Step 3: Frontend Setup

```bash
# Navigate to frontend
cd ../frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your API URL
# REACT_APP_API_URL=http://localhost:8080/api

# Start the development server
npm start
```

### Step 4: Database Setup

```bash
# Start MongoDB
# On Windows (as service)
net start MongoDB

# On macOS
brew services start mongodb-community

# On Linux
sudo systemctl start mongod

# Seed database with products
cd ../dataset-tools
npm install
node scripts/seedWithRealImages.js
```

### Step 5: Access Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080/api
- **MongoDB Compass**: mongodb://localhost:27017

## 🔧 Configuration

### Backend (`application.properties`)
```properties
# Server Configuration
server.port=8080

# MongoDB Configuration
spring.data.mongodb.host=localhost
spring.data.mongodb.port=27017
spring.data.mongodb.database=amazekart_db

# JWT Configuration
jwt.secret=YOUR_STRONG_SECRET_KEY_HERE
jwt.expiration=86400000
```

### Frontend (`.env`)
```env
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_RAZORPAY_KEY=your_razorpay_key  # For payments
```

## 📊 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| POST | `/api/auth/register` | Register new user | `{name, email, phone, password}` |
| POST | `/api/auth/login` | User login | `{email, password}` |

### Product Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products (paginated) |
| GET | `/api/products/{id}` | Get product by ID |
| GET | `/api/products/category/{category}` | Get products by category |
| GET | `/api/products/search?q={query}` | Search products |
| GET | `/api/products/trending` | Get trending products |

### Cart Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/cart` | Get user cart | ✅ |
| POST | `/api/cart/add` | Add to cart | ✅ |
| PUT | `/api/cart/update` | Update quantity | ✅ |
| DELETE | `/api/cart/remove/{id}` | Remove item | ✅ |
| DELETE | `/api/cart/clear` | Clear cart | ✅ |

### Order Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/orders` | Create order | ✅ |
| GET | `/api/orders/user` | Get user orders | ✅ |
| GET | `/api/orders/{id}` | Get order by ID | ✅ |

## 🎨 UI Features

### Dark/Light Mode
- Toggle between themes using the sun/moon icon
- Theme preference saved in localStorage
- Smooth transitions between modes

### Responsive Design
- Mobile-first approach
- Hamburger menu for mobile devices
- Optimized for all screen sizes

## 📦 Dataset Generation

Generate 500+ realistic products:

```bash
cd dataset-tools

# Install dependencies
npm install

# Generate products with stable Pexels images
node scripts/seedWithRealImages.js

# Or generate with custom count
node scripts/generateMegaProducts.js 1000
```

## 🚢 Deployment

### Backend (Render/Railway)

```bash
# Build JAR file
cd backend
./mvnw clean package

# Deploy to Render
# 1. Push to GitHub
# 2. Connect repository to Render
# 3. Set environment variables:
#    - MONGODB_URI
#    - JWT_SECRET
#    - PORT
```

### Frontend (Netlify/Vercel)

```bash
# Build frontend
cd frontend
npm run build

# Deploy to Netlify
# 1. Drag and drop 'build' folder to Netlify
# 2. Set environment variables in dashboard
```

## 🔒 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - BCrypt password encryption
- **CORS Configuration** - Controlled API access
- **Input Validation** - Request data validation
- **Environment Variables** - No hardcoded secrets

## 🧪 Testing

```bash
# Backend tests
cd backend
./mvnw test

# Frontend tests
cd frontend
npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Developer** - [Your Name](https://github.com/yourusername)
- **Project Link** - [https://github.com/yourusername/amazekart](https://github.com/yourusername/amazekart)

## 🙏 Acknowledgments

- [Meesho](https://www.meesho.com/) for inspiration
- [Unsplash](https://unsplash.com/) for placeholder images
- [Pexels](https://www.pexels.com/) for product images
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Spring Boot](https://spring.io/projects/spring-boot) for backend framework

## 📧 Contact

For any queries or support, please email: kamalyt1717@example.com

---

<div align="center">
  Made with ❤️ for social commerce
  <br/>
  ⭐ Star us on GitHub — it motivates us!
</div>
```