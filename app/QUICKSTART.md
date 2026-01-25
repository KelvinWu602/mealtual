# Mealtual App - Quick Start Guide

## ✅ What's Created

A complete mobile-first React application with:

### Pages Implemented:
- **Auth**: Login, Register
- **Receiver (露宿者)**: 7 pages
  - Home page with "立即開飯" button
  - Waiting for match (auto-polling)
  - Order info with GPS tracking
  - Order complete with ratings
  - Course list with search
  - Course detail
  - Course content viewer
- **Donator (捐贈者)**: 5 pages
  - Home page with "立即捐飯" button
  - Order form with photo upload
  - Waiting for match (auto-polling)
  - Tracking receiver location
  - Order complete

### Features:
- ✅ Mobile-optimized (max-width: 480px)
- ✅ GPS location tracking
- ✅ Image upload with preview
- ✅ Auto-polling for order matching (every 10 seconds)
- ✅ Google Maps integration
- ✅ Bilingual (主要中文介面)
- ✅ Fully responsive design
- ✅ Environment-based configuration

## 🚀 Setup & Run

### Option 1: Automated Setup

```bash
cd /Users/kelvinwhf/workspace/mealtual/app
bash SETUP.sh
```

### Option 2: Manual Setup

```bash
# 1. Install dependencies
cd /Users/kelvinwhf/workspace/mealtual/app
npm install
cd client
npm install

# 2. Build React app
npm run build
cd ..

# 3. Run the server
npm start
```

## 🎯 Development Workflow

### Development Mode (Hot Reload)

```bash
cd /Users/kelvinwhf/workspace/mealtual/app
npm run dev
```

This runs:
- Frontend dev server on http://localhost:3000 (React)
- Backend proxy server on http://localhost:3001

### Production Mode

```bash
npm run build
npm start
```

## ⚙️ Configuration

Edit `/app/.env`:

```env
PORT=3001                    # Frontend server port
API_URL=http://localhost:3000   # Backend API endpoint
```

## 📱 Testing the App

### As a Receiver (露宿者):

1. Register with role "receiver"
2. Click "立即開飯"
3. Wait for auto-matching (polls every 10s)
4. When matched, view order details
5. Navigate with Google Maps
6. Complete order and rate

### As a Donator (捐贈者):

1. Register with role "donator"
2. Click "立即捐飯"
3. Upload food photo
4. Fill description and address
5. Wait for matching
6. Track receiver location
7. Order completes automatically

## 🗂️ Project Structure

```
app/
├── server.js           # Express server serving React build
├── package.json        # Root dependencies
├── .env               # Environment configuration
├── client/            # React application
│   ├── src/
│   │   ├── App.js              # Main router
│   │   ├── App.css             # Mobile-first styles
│   │   ├── config.js           # API configuration
│   │   ├── services/
│   │   │   └── api.js          # API service layer
│   │   └── pages/
│   │       ├── Login.js
│   │       ├── Register.js
│   │       ├── receiver/       # 7 receiver pages
│   │       └── donator/        # 5 donator pages
│   └── public/
└── README.md          # Full documentation
```

## 🔌 API Integration

The app connects to the backend API at:
- Default: `http://localhost:3000`
- Configurable via `API_URL` in `.env`

All API calls include:
- JWT token in `Authorization` header
- Automatic request/response interceptors
- Error handling

## 🌐 Endpoints Used

- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /courses` - List all courses
- `GET /course/:id` - Get course details
- `POST /course/:id/complete` - Mark course complete
- `POST /order/image` - Upload food image
- `POST /order` - Create donation order
- `POST /order/claim` - Receiver claims order (auto-matching)
- `GET /order/:id` - Get order details
- `POST /order/:id/receiver-location` - Update receiver GPS
- `POST /order/:id/complete` - Complete order

## 📝 Notes

- **GPS**: Uses browser geolocation API, falls back to default HK coordinates
- **Polling**: Auto-polls every 10 seconds for order matching
- **Images**: Uploads to backend `/uploads` directory
- **Mobile-First**: Designed for 480px width, mimics native app
- **Security**: JWT tokens stored in localStorage

## 🐛 Troubleshooting

### Port already in use
```bash
# Change PORT in .env file
PORT=3002
```

### API connection failed
```bash
# Verify backend is running on port 3000
# Update API_URL in .env if backend uses different port
```

### Build fails
```bash
# Clear cache and rebuild
cd client
rm -rf node_modules package-lock.json
npm install
npm run build
```

## ✨ Ready to Deploy!

The app is production-ready. Just run:
```bash
npm run build
npm start
```

Open http://localhost:3001 in your mobile browser or use Chrome DevTools mobile emulation!
