# 🪙 Fungible Token Management System

A complete, feature-rich fungible token management system built with **Rust (Actix-web)** backend and **React** frontend. This system provides comprehensive token operations including minting, burning, transfers, user management, and transaction history.

## ✨ **Features Implemented**

### 🔧 **Backend Features (Rust/Actix-web)**

#### **Core Token Operations**
- ✅ **Health Check** (`/`) - System status verification
- ✅ **Token Information** (`/token/info`) - Get token details (name, symbol, total supply, creator, decimals, description)
- ✅ **User Registration** (`/register`) - Auto-register new users with initial token grant (100 EDU)
- ✅ **Balance Checking** (`/balance/{user_id}`) - View individual user balances with admin status
- ✅ **Total Supply** (`/total_supply`) - Get current total token supply
- ✅ **Token Transfer** (`/transfer`) - Transfer tokens between users with validation and memo support
- ✅ **Token Minting** (`/mint`) - Admin-only token creation with reason tracking
- ✅ **Token Burning** (`/burn`) - Admin-only token destruction with reason tracking

#### **Enhanced Management Features**
- ✅ **User Management** (`/users`) - Get all users with balances and admin status
- ✅ **User Search** (`/search`) - Search users by ID with pagination support
- ✅ **Transaction History** (`/transactions`) - Complete transaction ledger for all operations
- ✅ **User-Specific Transactions** (`/transactions/{user_id}`) - Filter transactions by user
- ✅ **User Statistics** (`/stats`) - System-wide statistics (total users, transactions, active users)
- ✅ **Individual User Details** (`/user/{user_id}`) - Get specific user information

#### **Advanced Features**
- ✅ **Role-Based Access Control** - Admin vs regular user permissions
- ✅ **Transaction Tracking** - Complete audit trail for all operations
- ✅ **Memo Support** - Optional notes for transfers, minting, and burning
- ✅ **Input Validation** - Comprehensive validation for all operations
- ✅ **Error Handling** - Detailed error messages and proper HTTP status codes
- ✅ **CORS Support** - Cross-origin resource sharing enabled

### 🎨 **Frontend Features (React)**

#### **User Interface**
- ✅ **Responsive Dashboard** - Modern, mobile-friendly interface
- ✅ **Tabbed Navigation** - Organized sections: Overview, Transactions, Users, Operations
- ✅ **Real-time Updates** - Automatic data refresh and state management
- ✅ **Interactive Forms** - User-friendly input forms with validation
- ✅ **Status Messages** - Success/error notifications with auto-dismiss

#### **Dashboard Sections**
- ✅ **Overview Tab** - Key statistics, quick balance checks, system overview
- ✅ **Transactions Tab** - Complete transaction history with icons and details
- ✅ **Users Tab** - User search, user listing, and user management
- ✅ **Operations Tab** - Token transfer, minting, and burning operations

#### **Enhanced UX Features**
- ✅ **Transaction Icons** - Visual indicators for different transaction types
- ✅ **Admin Crown Indicators** - Clear identification of admin users
- ✅ **Responsive Design** - Mobile-first approach with breakpoint optimization
- ✅ **Loading States** - Visual feedback during operations
- ✅ **Hover Effects** - Interactive elements with smooth animations

## 🚀 **Getting Started**

### **Prerequisites**
- Rust 1.70+ (for backend)
- Node.js 16+ (for frontend)
- Cargo (Rust package manager)
- npm or yarn

### **Backend Setup**

1. **Navigate to backend directory:**
   ```bash
   cd fungible-master/backend
   ```

2. **Install dependencies:**
   ```bash
   cargo build
   ```

3. **Run the backend:**
   ```bash
   cargo run
   ```

   The backend will start on `http://localhost:8080`

### **Frontend Setup**

1. **Navigate to frontend directory:**
   ```bash
   cd fungible-master/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

   The frontend will start on `http://localhost:3000`

## 📊 **Token Details**

- **Name:** EduCoin
- **Symbol:** EDU
- **Decimals:** 18
- **Initial Supply:** 1,000,000 EDU
- **Admin ID:** `admin`
- **New User Grant:** 100 EDU

## 🔐 **API Endpoints**

### **Core Endpoints**
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | Health check |
| `GET` | `/token/info` | Token information |
| `POST` | `/register` | Register new user |
| `GET` | `/balance/{user_id}` | Get user balance |
| `GET` | `/total_supply` | Get total supply |
| `POST` | `/transfer` | Transfer tokens |
| `POST` | `/mint` | Mint new tokens (admin only) |
| `POST` | `/burn` | Burn tokens (admin only) |

### **Management Endpoints**
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/users` | Get all users |
| `POST` | `/search` | Search users |
| `GET` | `/transactions` | Get all transactions |
| `GET` | `/transactions/{user_id}` | Get user transactions |
| `GET` | `/stats` | Get system statistics |
| `GET` | `/user/{user_id}` | Get specific user |

## 💡 **Usage Examples**

### **Transfer Tokens**
```json
POST /transfer
{
  "from": "user123",
  "to": "user456",
  "amount": 50,
  "memo": "Payment for services"
}
```

### **Mint Tokens**
```json
POST /mint
{
  "caller_id": "admin",
  "to": "user789",
  "amount": 1000,
  "reason": "Reward for contribution"
}
```

### **Burn Tokens**
```json
POST /burn
{
  "caller_id": "admin",
  "amount": 500,
  "reason": "Supply reduction"
}
```

### **Search Users**
```json
POST /search
{
  "query": "user",
  "limit": 20
}
```

## 🎯 **Key Features in Action**

### **1. User Registration & Initial Grant**
- New users automatically receive 100 EDU upon registration
- Admin balance is deducted to fund new user grants
- Transaction history tracks all initial grants

### **2. Comprehensive Transaction Tracking**
- All operations (transfer, mint, burn, initial grant) are recorded
- Timestamps, amounts, parties, and memos are preserved
- Transaction types are clearly categorized with icons

### **3. Admin Controls**
- Only admin can mint and burn tokens
- Admin status is clearly indicated with crown emoji
- Comprehensive system oversight capabilities

### **4. User Management**
- Search functionality for finding specific users
- Complete user listing with balance sorting
- Individual user detail views

### **5. Real-time Dashboard**
- Live statistics and balance updates
- Interactive transaction history
- Responsive design for all device sizes

## 🔧 **Technical Architecture**

### **Backend (Rust)**
- **Framework:** Actix-web for high-performance HTTP server
- **State Management:** In-memory state with Mutex for thread safety
- **Serialization:** Serde for JSON handling
- **Error Handling:** Custom error types with proper HTTP status codes
- **CORS:** Cross-origin resource sharing support

### **Frontend (React)**
- **State Management:** React hooks for local state
- **API Integration:** Axios for HTTP requests
- **Styling:** CSS with modern features (backdrop-filter, gradients)
- **Responsiveness:** Mobile-first CSS Grid and Flexbox
- **User Experience:** Loading states, error handling, success messages

## 🌟 **Advanced Features**

### **Transaction Types**
- **Transfer:** Standard token transfers between users
- **Mint:** Admin token creation
- **Burn:** Admin token destruction
- **InitialGrant:** New user registration grants

### **Security Features**
- **Input Validation:** Comprehensive validation for all inputs
- **Role-Based Access:** Admin-only operations properly protected
- **Balance Verification:** Prevents overspending and invalid operations
- **Transaction Integrity:** All operations are atomic and tracked

### **Performance Features**
- **Efficient State Management:** Optimized data structures
- **Async Operations:** Non-blocking API calls
- **Responsive UI:** Smooth animations and transitions
- **Memory Efficient:** Proper cleanup and state management

## 📱 **Mobile Support**

The system is fully responsive and optimized for:
- **Desktop:** Full feature access with side-by-side layouts
- **Tablet:** Optimized layouts for medium screens
- **Mobile:** Touch-friendly interface with stacked layouts

## 🚀 **Deployment**

### **Backend Deployment**
```bash
# Build for production
cargo build --release

# Run production binary
./target/release/fungible_token_backend
```

### **Frontend Deployment**
```bash
# Build for production
npm run build

# Serve static files
npx serve -s build
```

## 🔍 **Monitoring & Debugging**

- **Health Check:** `/` endpoint for system status
- **Logging:** Comprehensive logging for all operations
- **Error Tracking:** Detailed error messages and stack traces
- **Performance:** Efficient data structures and algorithms

## 🤝 **Contributing**

This is a complete, production-ready system. To extend functionality:

1. **Backend:** Add new handlers in `handlers.rs`
2. **Frontend:** Create new components and integrate with API
3. **Styling:** Extend CSS in `App.css`
4. **Testing:** Add unit and integration tests

## 📄 **License**

This project is open source and available under the MIT License.

---

**🎉 Congratulations! You now have a fully functional, feature-rich fungible token management system with:**

- ✅ **Complete Backend API** with all CRUD operations
- ✅ **Modern Frontend Dashboard** with tabbed interface
- ✅ **Transaction History** and audit trail
- ✅ **User Management** and search capabilities
- ✅ **Admin Controls** for minting and burning
- ✅ **Responsive Design** for all devices
- ✅ **Professional Styling** with modern CSS features

**The system is ready to use and can be extended with additional features as needed!**
