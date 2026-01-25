# Geocoding Feature - Donator Tracking

## ✅ Implementation Complete

The Donator Tracking page now displays the receiver's location as a human-readable address string that updates automatically every 10 seconds.

---

## 🗺️ What Was Added

### Backend (server.js)

**Endpoint:** `GET /api/geodecode`

**Parameters:**
- `lng` (query) - Longitude coordinate
- `lat` (query) - Latitude coordinate

**Returns:**
```json
{
  "address": "123 Main Street, Hong Kong"
}
```

**Features:**
- Uses geocode.maps.co API for reverse geocoding
- Converts coordinates to readable address strings
- Error handling with fallback messages
- Uses API key from `.env` file (`GEODECODE_API_KEY`)

**Example Usage:**
```
GET /api/geodecode?lng=114.1577&lat=22.2855
```

---

### Frontend (DonatorTracking.js)

**New Features:**

1. **Address Display**
   - Shows decoded address above the last update time
   - Highlighted in a warm peach background box
   - 📍 emoji for visual recognition
   - Large, readable text (18px)

2. **Auto-Update Logic**
   - Fetches order data every 10 seconds (existing)
   - Decodes receiver location to address on each update
   - Shows loading state while decoding
   - Fallback messages for errors

3. **Enhanced UI**
   - Current location section with styled background
   - Formatted timestamp in Chinese locale
   - Info box explaining auto-update
   - Visual feedback during updates

---

## 📊 Display Hierarchy

```
┌─────────────────────────────────────┐
│  追蹤露宿者位置                      │
│  (Tracking Receiver Location)        │
└─────────────────────────────────────┘

  "佢嚟緊架喇，多啲關懷，多啲體諒。"
  (Encouragement text)

┌─────────────────────────────────────┐
│ 📍 當前位置                         │
│                                     │
│  [Human-readable address string]    │
│  (Updates every 10s)                │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ 🕐 最後更新時間                     │
│                                     │
│  2026年1月25日 下午3:45:12          │
│  (Formatted timestamp)              │
└─────────────────────────────────────┘

  💚 位置會每10秒自動更新
  (Info: Auto-update notice)
```

---

## 🎨 Styling

### Current Location Box
- **Background:** `#F9EDE1` (warm peach)
- **Border:** `8px` rounded corners
- **Padding:** `10px`
- **Font:** `18px`, color `#3C2F2F`
- **Icon:** 📍

### Last Update Box
- **Background:** `#E8F5ED` (light sage green)
- **Border:** Left border `6px solid #A8D5BA`
- **Icon:** 🕐
- **Timestamp:** Formatted in Chinese locale

### Info Notice
- **Background:** `#E8F5ED` (sage green)
- **Border:** Left `6px solid #A8D5BA`
- **Icon:** 💚
- **Text:** "位置會每10秒自動更新"

---

## 🔄 Update Flow

```
Every 10 seconds:
  ↓
1. Fetch order data (getOrder API)
  ↓
2. Extract receiver_location [lng, lat]
  ↓
3. Call /api/geodecode?lng=X&lat=Y
  ↓
4. Receive decoded address
  ↓
5. Update UI display
  ↓
6. Show formatted timestamp
  ↓
Wait 10 seconds... → Repeat
```

---

## 🌐 API Integration

### Geocoding Service
- **Provider:** geocode.maps.co
- **API:** Reverse Geocoding
- **Format:**
  ```
  https://geocode.maps.co/reverse?lat={lat}&lon={lng}&api_key={key}
  ```

### Response Example
```json
{
  "display_name": "123 Nathan Road, Tsim Sha Tsui, Kowloon, Hong Kong",
  "address": {
    "house_number": "123",
    "road": "Nathan Road",
    "suburb": "Tsim Sha Tsui",
    "city": "Kowloon",
    "country": "Hong Kong"
  }
}
```

---

## 📝 Error Handling

### Scenarios Handled:

1. **Missing Coordinates**
   - Display: "位置未知"

2. **API Failure**
   - Display: "位置解碼失敗"
   - Logs error to console

3. **No Location Data**
   - Display: "位置未知"

4. **Network Error**
   - Display: "位置解碼失敗"
   - Continues polling every 10s

5. **Invalid API Key**
   - Server returns error
   - Display: "位置解碼失敗"

---

## ⚙️ Configuration

### Environment Variables Required

In `/app/.env`:
```env
GEODECODE_API_KEY=your_api_key_here
```

**Get API Key:**
1. Visit https://geocode.maps.co
2. Sign up for free account
3. Get API key from dashboard
4. Add to `.env` file

---

## 🧪 Testing

### Manual Test Steps:

1. **Start servers:**
   ```bash
   # Terminal 1 - Backend API
   cd api
   node index.js

   # Terminal 2 - Frontend
   cd app
   npm start
   ```

2. **Create test order:**
   - Login as donator
   - Create food donation order
   - Note the order ID

3. **Claim order:**
   - Login as receiver
   - Claim the order
   - Update location (triggers geocoding)

4. **View tracking:**
   - Return to donator account
   - Navigate to tracking page
   - Verify address displays
   - Wait 10 seconds, verify it updates

### Expected Results:

✅ Address appears in "當前位置" section
✅ Address updates every 10 seconds
✅ Timestamp shows in Chinese format
✅ No console errors
✅ Loading state shows during decode

---

## 🎯 User Experience

### For Donators:

**Before:**
- Only saw "最後更新時間: [timestamp]"
- Had to mentally map coordinates

**After:**
- See full readable address: "九龍旺角彌敦道123號"
- Know exactly where receiver is
- Can prepare to meet them
- Updates automatically

### Language (Cantonese):
- "📍 當前位置" = Current Location
- "🕐 最後更新時間" = Last Update Time
- "位置會每10秒自動更新" = Location updates every 10 seconds
- "你可以留意佢嘅位置，準備好迎接佢" = You can watch their location and prepare to meet them

---

## 🔐 Security Considerations

1. **API Key Protection**
   - Stored in `.env` server-side
   - Never exposed to client
   - Requests proxied through backend

2. **Rate Limiting**
   - Updates every 10 seconds max
   - Reasonable for free tier

3. **Error Messages**
   - User-friendly, no technical details
   - Logs kept server-side only

---

## 📱 Mobile Optimization

- Large text (18px minimum)
- High contrast colors
- Touch-friendly layout
- Emojis for quick recognition
- Generous padding and spacing

---

## 🚀 Future Enhancements (Optional)

Possible improvements:
- [ ] Cache recent addresses to reduce API calls
- [ ] Show map view with marker
- [ ] Calculate distance between donator and receiver
- [ ] Estimated arrival time
- [ ] Direction link to Google Maps
- [ ] Address history/breadcrumbs

---

## ✅ Files Modified

1. **`/app/server.js`**
   - Fixed endpoint to use query params
   - Added error handling
   - Added fallback messages

2. **`/app/client/src/pages/donator/DonatorTracking.js`**
   - Added geocoding API call
   - Enhanced UI with address display
   - Formatted timestamp
   - Added loading states

3. **`/app/client/src/pages/donator/DonatorTracking-warm.js`**
   - Created warm design version
   - Enhanced accessibility
   - Larger fonts and spacing
   - More encouraging language

---

## 🎉 Summary

The Donator Tracking page now provides a much better user experience by showing human-readable addresses instead of just raw coordinates and timestamps. The location updates automatically every 10 seconds, keeping donators informed about where receivers are as they approach the meetup location.

**Key Benefits:**
- 📍 Clear, readable location information
- 🔄 Automatic updates every 10 seconds
- 🎨 Warm, accessible design
- 💚 Encouraging, supportive language
- 🧓 Optimized for elderly users
