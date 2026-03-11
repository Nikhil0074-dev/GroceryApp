# FreshMart - Grocery Delivery Application

A modern React-based grocery delivery web application with comprehensive e-commerce features including product browsing, cart management, checkout with multiple payment options, order tracking, and an admin dashboard for store management.

##  Features

### Customer Features
- **Home Page**: Hero section, category navigation, popular products, loyalty program promotion
- **Product Catalog**: Browse 24+ products across 6 categories (Fruits, Vegetables, Dairy, Snacks, Beverages, Household)
- **Search & Filter**: Search products by name, filter by category, sort by price/popularity
- **Shopping Cart**: Add/remove items, quantity management, price calculation with tax and delivery charges
- **Checkout Process**: 
  - Delivery slot selection (4 time slots with availability tracking)
  - Multiple payment methods (UPI, Card, Net Banking, Cash on Delivery)
  - Order confirmation with review step
- **Order Tracking**: Real-time order status with visual progress tracker
- **User Profile**: Manage personal details, view loyalty points (240 points demo), order history
- **Loyalty Program**: Earn 10 points per ₹100 spent, 100 points = ₹10 discount

### Admin Features
- **Dashboard**: Revenue overview, total orders, product count, customer statistics
- **Product Management**: Add new products, delete products, view inventory
- **Order Management**: View and filter orders by status
- **Driver Management**: View delivery drivers with status and area coverage

## 🛠️ Tech Stack

- **Frontend**: React.js (Hooks: useState, useEffect, useContext)
- **Styling**: Inline CSS with custom design system
- **State Management**: React Context API (AppContext)
- **Icons**: Emoji-based (🥭🍎🥦🥛🧃)
- **Fonts**: Google Fonts (Playfair Display, DM Sans)

##  Getting Started

### Prerequisites
- Node.js installed
- npm or yarn package manager

### Installation
```bash
# Clone the repository
cd "New folder (2)"

# Install dependencies (if creating a new React project)
npx create-react-app freshmart
npm install react react-dom react-scripts

# Start the development server
npm start
```

### Default Credentials
- **Admin Login**: admin@freshmart.com / any password
- **Customer**: Register new account or use any email/password

##  Project Structure

```
GroceryApp.jsx
├── Constants & Data
│   ├── CATEGORIES - Product categories array
│   ├── PRODUCTS - 24 sample products with details
│   ├── SLOTS - Delivery time slots
│   └── ORDERS_DEMO - Sample order history
├── Utility Functions
│   ├── fmt() - Currency formatter (₹INR)
│   ├── Stars() - Rating component
│   └── Badge() - Status badge component
├── Components
│   ├── Navbar - Main navigation with role-based menu
│   ├── HomePage - Landing page with hero and categories
│   ├── ProductCard - Reusable product display card
│   ├── ProductsPage - Full product catalog
│   ├── CartPage - Shopping cart with summary
│   ├── CheckoutPage - Multi-step checkout process
│   ├── OrdersPage - Order history and tracking
│   ├── ProfilePage - User profile management
│   ├── LoginPage - Authentication with register option
│   ├── AdminDashboard - Admin overview stats
│   ├── AdminProducts - Product CRUD operations
│   ├── AdminOrdersPage - Order management
│   └── AdminDriversPage - Driver listing
└── Main App
    └── App - Root component with state management
```

##  Pricing Structure

| Item | Amount |
|------|--------|
| Delivery Charge | ₹40 |
| GST | 5% |
| Loyalty Points | ₹100 = 10 points |

##  Order Status Flow

```
Placed → Confirmed → Preparing → Out for Delivery → Delivered
```

##  Color Scheme

- **Primary**: #14532d (Dark Green)
- **Secondary**: #16a34a (Green)
- **Accent**: #22c55e (Light Green)
- **Background**: #f0fdf4 (Mint Cream)
- **Text**: #14532d (Dark Green)
- **White**: #ffffff

##  Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@freshmart.com | any |
| Customer | user@email.com | any |

##  Sample Products

### Fruits (4 items)
- Alphonso Mangoes - ₹299/kg
- Strawberries - ₹149/500g
- Bananas - ₹49/dozen
- Apples - ₹189/kg

### Vegetables (4 items)
- Spinach - ₹39/250g
- Tomatoes - ₹59/kg
- Onions - ₹45/kg
- Carrots - ₹55/500g

### Dairy (4 items)
- Amul Butter - ₹55/100g
- Full Cream Milk - ₹68/L
- Paneer - ₹110/200g
- Curd - ₹45/400g

### Snacks (4 items)
- Lays Classic - ₹20
- Biscuits - ₹30
- Dark Chocolate - ₹190
- Mixed Nuts - ₹349

### Beverages (4 items)
- Mango Juice - ₹99
- Green Tea - ₹149
- Cold Coffee - ₹70
- Coconut Water - ₹45

### Household (4 items)
- Dish Soap - ₹89
- Floor Cleaner - ₹119
- Detergent Powder - ₹199
- Tissue Paper - ₹149

##  Responsive Design

The application uses a responsive grid layout:
- Product grid: `repeat(auto-fill, minmax(220px, 1fr))`
- Mobile-friendly navigation
- Touch-friendly cart controls

##  Configuration

### Delivery Slots
| Slot | Time | Availability | Booked |
|------|------|--------------|--------|
| s1 | 9 AM – 12 PM | 20 | 12 |
| s2 | 12 PM – 3 PM | 20 | 18 |
| s3 | 3 PM – 6 PM | 20 | 7 |
| s4 | 6 PM – 9 PM | 20 | 20 (Full) |
