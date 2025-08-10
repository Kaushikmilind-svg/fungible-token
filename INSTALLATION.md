# 🛠️ Installation Guide

## Step 1: Install Rust 🦀

### Windows:
1. Visit: https://rustup.rs/
2. Download and run rustup-init.exe
3. Follow the installation prompts
4. Restart your terminal

### macOS/Linux:
```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source ~/.cargo/env
```

## Step 2: Install Node.js ⚛️

### Windows:
1. Visit: https://nodejs.org/
2. Download LTS version
3. Run the installer

### macOS:
```bash
brew install node
```

### Linux:
```bash
sudo apt update
sudo apt install nodejs npm
```

## Step 3: Verify Installation

```bash
cargo --version
node --version
npm --version
```

## Step 4: Run the Project

```bash
# Terminal 1 - Backend
cd backend
cargo run

# Terminal 2 - Frontend
cd frontend
npm install
npm start
```

## 🌐 Access the Application

Open your browser to: http://localhost:3000

---

**Need Help?** Check the README files in backend/ and frontend/ folders.
