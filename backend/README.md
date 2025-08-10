# 🦀 Fungible Token Backend (Rust)

## 🚀 Quick Start

```bash
# Install Rust first: https://rustup.rs/

# Navigate to backend folder
cd backend

# Run the server
cargo run
```

Server will start on: **http://localhost:8080**

## 📁 Project Structure

```
backend/
├── Cargo.toml          # Dependencies
├── src/
│   ├── main.rs         # Server setup
│   ├── models.rs       # Data structures
│   ├── handlers.rs     # API endpoints
│   └── state.rs        # State management
└── README.md           # This file
```

## 🔧 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| GET | `/token/info` | Get token information |
| GET | `/balance/{user_id}` | Get user balance |
| GET | `/total_supply` | Get total supply |
| GET | `/users` | Get all users |
| POST | `/transfer` | Transfer tokens |
| POST | `/mint` | Mint tokens (admin only) |
| POST | `/register` | Create a new user (UUID) with initial grant |

## 🔒 Default Configuration

- **Token**: EduCoin (EDU)
- **Initial Supply**: 1,000,000 tokens
- **Admin ID**: "admin"
- **Port**: 8080
