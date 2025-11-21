# 💰 جمعيتي - Jameia App

**MVP للجمعيات التعاونية** - إدارة الجمعيات بسهولة وأمان

## 🎯 Features

### ✅ Implemented in MVP

- 🔐 **Phone Authentication** (Static OTP: 1234 for testing)
- 🏠 **Home Screen** with active groups and stats
- ➕ **Create Group** functionality
- 👥 **Group Details** with members and payment tracking
- 👤 **Profile Screen** with user stats
- 💰 **Wallet Screen** (Mock data)
- 🎨 **Dark Theme** (Black bg, white text, green accents)
- 🇸🇦 **Arabic RTL** UI

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd jameia-app
bun install
```

### 2. Configure Firebase

Edit `src/firebase.ts` and replace with your Firebase config:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 3. Run Development Server

```bash
bun run dev
```

## 📱 User Flow

1. **Login** → Enter phone number (any number works)
2. **OTP** → Enter `1234` to proceed
3. **Home** → View your groups and stats
4. **Create** → Create a new Jameia
5. **Details** → View group members and payments
6. **Profile** → See your stats and groups
7. **Wallet** → View mock balance and transactions

## 🗄️ Firestore Structure

### Collections

```
/users/{uid}
  - name: string
  - phone: string
  - createdAt: timestamp
  - totalSavings: number
  - groupsJoined: array

/groups/{groupId}
  - name: string
  - monthlyAmount: number
  - maxMembers: number
  - members: number
  - currentTurn: number
  - paymentDay: number
  - createdAt: timestamp
  - totalCollected: number

/groups/{groupId}/members/{uid}
  - name: string
  - paid: boolean
  - order: number

/groups/{groupId}/payments/{paymentId}
  - from: uid
  - amount: number
  - date: timestamp
  - status: string
```

## 🎨 Theme Colors

```css
--bg-primary: #000000      /* Black background */
--text-primary: #ffffff    /* White text */
--accent-green: #00C853    /* Green accents */
```

## 📋 TODO for Production

- [ ] Implement real Firebase Phone Auth
- [ ] Add payment gateway integration
- [ ] Implement notifications
- [ ] Add group invitation system
- [ ] Implement turn rotation logic
- [ ] Add payment reminders
- [ ] Create admin dashboard

## 🔧 Tech Stack

- **React** + **TypeScript**
- **Vite** for bundling
- **React Router** for navigation
- **Firebase** (Auth + Firestore)
- **Lucide Icons**
- **Cairo Font** (Arabic)

## 📝 Notes

- This is an MVP with **mock data** for testing
- OTP is hardcoded to `1234` for development
- Payment features are UI-only (no real transactions)
- Wallet shows mock balance and transactions

## 🌐 Deployment

To deploy to production:

```bash
bun run build
```

Upload the `dist` folder to your hosting provider.

---

Made with 💚 for the Arabic community
