# The Farmer App - AgroProfiler Self-Service Portal

A comprehensive read-focused mobile app for farmers with QR-based identification at three levels (LFID, FID, FPID).

## Features Implemented

### 1. **Authentication Flow**
- Mobile number + OTP login (mock implementation)
- Persistent sessions with AsyncStorage
- Auto-redirect based on auth state

### 2. **Dashboard**
- Farmer identity card with prominent QR code (LFID)
- Summary metrics: Total Farms, Parcels, Recent Assistance, Latest Report
- Recent allocations list
- Latest crop report status
- Pull-to-refresh functionality

### 3. **My Profile**
- Personal information display
- Eligibility attributes
- Identity QR code for scanning

### 4. **My Farms**
- List of all farms with details
- Expandable farm cards showing:
  - Farm QR code (FID)
  - List of parcels
  - Each parcel has its own QR code (FPID)
- Three-level QR identification: Farmer → Farm → Parcel

### 5. **My Allocations**
- Complete history of received assistance
- Status badges (Pending, Distributed, Completed)
- Details: Type, Quantity, Date, Associated Farm
- Proof of receipt documents

### 6. **Crop Reports**
- Monitoring and damage reports
- Status tracking (Submitted, Verified, Resolved)
- Photo attachments
- Technician notes
- Summary statistics

### 7. **QR Code System**
- Auto-generated QR codes from LFID/FID/FPID
- Full-screen QR view for easy scanning
- Enlarge and share options
- Read-only, tamper-proof identification

## Project Structure

```
app/
├── (auth)/
│   ├── login.tsx          # Login screen with OTP
│   └── _layout.tsx        # Auth layout
├── (tabs)/
│   ├── index.tsx          # Dashboard
│   ├── profile.tsx        # My Profile
│   ├── farms.tsx          # My Farms
│   ├── allocations.tsx    # My Allocations
│   ├── reports.tsx        # Crop Reports
│   └── _layout.tsx        # Tab navigation
├── qr-display.tsx         # Full-screen QR viewer
├── _layout.tsx            # Root layout with auth
└── index.tsx              # Entry point (redirects)

components/
├── QRCodeCard.tsx         # Reusable QR component
├── MetricCard.tsx         # Dashboard metrics
├── StatusBadge.tsx        # Status indicators
└── Header.tsx             # App header

lib/
├── api.ts                 # API client (Laravel ready)
├── types.ts               # TypeScript interfaces
├── store.tsx              # Auth state management
└── mock-data.ts           # Mock data for development
```

## Technology Stack

- **Framework**: Expo Router (React Native)
- **Styling**: NativeWind (TailwindCSS for React Native)
- **QR Codes**: react-native-qrcode-svg
- **Storage**: @react-native-async-storage/async-storage
- **Icons**: lucide-react-native
- **State Management**: React Context API
- **Type Safety**: TypeScript

## Connecting to Laravel API

The app is configured to work with mock data by default. To connect to your Laravel API:

1. Open `lib/api.ts`
2. Change `USE_MOCK = true` to `USE_MOCK = false`
3. Update `API_BASE_URL` to your Laravel API endpoint:
   ```typescript
   const API_BASE_URL = 'https://your-api-domain.com/api';
   ```

### Required Laravel API Endpoints

```
POST   /api/auth/login              - Login with mobile + OTP
GET    /api/farmers/{lfid}          - Get farmer profile
GET    /api/farmers/{lfid}/farms    - Get farmer's farms
GET    /api/farmers/{lfid}/allocations - Get allocations
GET    /api/farmers/{lfid}/reports  - Get crop reports
POST   /api/reports                 - Submit crop report
```

### Expected Response Format

**Login Response:**
```json
{
  "token": "jwt-token-here",
  "farmer": {
    "lfid": "LF-2024-001234",
    "firstName": "Juan",
    "lastName": "Dela Cruz",
    "mobileNumber": "+639171234567",
    "barangay": "San Isidro",
    "municipality": "San Jose",
    "province": "Nueva Ecija",
    "eligibilityAttributes": {}
  }
}
```

## Running the App

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run on specific platform
npm run android
npm run ios
npm run web
```

## Design Principles

1. **Large Touch Targets**: Minimum 44x44 for all interactive elements
2. **Clear Typography**: Bold headings, readable body text
3. **Green Color Scheme**: Agriculture-themed (#16a34a primary)
4. **Minimal Input**: Read-first approach
5. **Offline Viewing**: Cached data for field use
6. **High Contrast**: Accessible in bright sunlight
7. **Dark Mode Support**: Automatic theme switching

## QR Code Levels

1. **LFID** (Farmer Level): Identifies the farmer
   - Format: `LF-2024-001234`
   - Used for: Farmer verification, distribution

2. **FID** (Farm Level): Identifies a specific farm
   - Format: `F-001`
   - Used for: Farm-level operations

3. **FPID** (Parcel Level): Identifies individual parcels
   - Format: `FP-001-A`
   - Used for: Precise parcel identification

## Mock Data

The app includes comprehensive mock data for testing:
- 1 Farmer profile
- 2 Farms with 3 parcels total
- 4 Allocations (various statuses)
- 3 Crop Reports

## Next Steps

To enhance the app further:

1. **Connect to Laravel API**: Update API endpoints
2. **Add Image Upload**: For crop report photos
3. **Offline Sync**: Implement data caching strategy
4. **Push Notifications**: For allocation updates
5. **Share QR**: Implement native share functionality
6. **Print QR**: Generate printable QR codes
7. **Multi-language**: Add localization support

## Support

For issues or questions about the AgroProfiler system, contact your system administrator.
