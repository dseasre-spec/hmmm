# تذكيري — RemindY

A smart reminder and note-taking mobile app built with **Expo** + **React Native** + **TypeScript**.

---

## 📱 Features

- **Stacked swipeable cards** on the Home screen showing recent notes
- **4 categorized sections**: Every, Fire Zone, Ideas, Notes
- **Floating + button** for instant note capture
- **Arabic title "تذكيري"** in the header
- **Per-category notification settings** with daily/custom day modes and time picker
- **Pin & delete** notes with haptic confirmation
- **Search** inside the Notes tab
- **Persistent storage** via AsyncStorage
- **Dark theme** throughout with the full color palette

---

## 🎨 Color Palette

| Role | Hex |
|------|-----|
| Background | `#222222` |
| Light card bg | `#E9F5FD` |
| Accent (Every) | `#7ACBFF` |
| Green (Ideas) | `#718E6C` |
| Yellow (Notes) | `#F8E099` |
| Red (Fire Zone) | `#FF5F6C` |

---

## 🚀 Setup & Run

### Prerequisites
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- For physical device: **Expo Go** app

### Install & Start
```bash
npm install
npx expo start
```

Then:
- Press **`a`** for Android emulator
- Press **`i`** for iOS simulator
- Scan QR code with **Expo Go** on your phone

---

## 📂 Project Structure

```
remindY/
├── app/
│   ├── _layout.tsx          # Root layout (providers)
│   ├── settings.tsx          # Settings screen
│   └── (tabs)/
│       ├── _layout.tsx       # Tab bar navigation
│       ├── index.tsx         # Home (stacked cards)
│       ├── every.tsx         # Quick notes
│       ├── fire.tsx          # Fire Zone (urgent)
│       ├── ideas.tsx         # Creative ideas
│       └── notes.tsx         # General notes
├── components/
│   ├── Header.tsx            # App header with Arabic title
│   ├── FloatingAddButton.tsx # Always-on FAB
│   ├── AddNoteModal.tsx      # Bottom sheet for new notes
│   ├── StackedCards.tsx      # Swipeable stacked card UI
│   └── NoteCard.tsx          # Individual note list item
├── constants/
│   └── colors.ts             # Full color palette + category maps
├── contexts/
│   ├── NotesContext.tsx      # Notes state + AsyncStorage
│   └── SettingsContext.tsx   # Notification settings state
├── app.json
├── babel.config.js
├── package.json
└── tsconfig.json
```

---

## 🧩 Key Screens

### Home
- Greeting with total note count
- Swipeable stacked cards of recent notes (pan gesture, rotate animation)
- Category grid with note counts
- Stats strip (pinned, urgent, today)

### Every / Fire Zone / Ideas / Notes
- Category-specific note lists
- Pinned notes float to top
- Per-tab add button with correct default category
- Fire Zone shows urgency banner

### Settings
- Toggle notifications per category
- Choose Daily or Specific Days mode
- Day-of-week selector
- Hour/minute time picker (tap arrows)

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `expo-router` | File-based navigation |
| `@expo/vector-icons` | Ionicons throughout |
| `@react-native-async-storage/async-storage` | Persistent note & settings storage |
| `react-native-gesture-handler` | Swipe gestures on cards |
| `react-native-reanimated` | Smooth animations |
| `react-native-safe-area-context` | Safe area insets |
| `react-native-screens` | Native screen optimization |
