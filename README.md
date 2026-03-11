# 💰 Expense Tracker App

A sleek, mobile-first expense tracker built with **React Native** and **React Navigation**. This project focuses on a clean UI, smooth native transitions, and efficient state management.

## ✨ Features

- **📊 Dashboard Summary**: Real-time calculation of total expenses.
- **📱 Clean Mobile UI**: Modern card-based design with glassmorphism touches.
- **➕ Floating Add Button**: Quick access to add new expenses from any screen.
- **⌨️ Native Number Keyboard**: Optimized input for amount fields.
- **🛡️ Safe Area Support**: Fully compatible with notches and home indicators on iOS and Android.
- **🚀 Smooth Navigation**: Uses Native Stack Navigator for fluid transitions.

## 🛠️ Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) (Expo)
- **Navigation**: [@react-navigation/native](https://reactnavigation.org/)
- **Styling**: Vanilla React Native StyleSheet
- **Language**: JavaScript (ES6+)

## 🚀 How to Run

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS version)
- [Expo Go](https://expo.dev/go) app (for physical device testing) or an Android/iOS emulator.

### 1. Clone & Setup

```bash
# Clone the repository
git clone <repository-url>

# Navigate into the project
cd expense-tracker

# Install dependencies
npm install
```

### 2. Start the App

```bash
# Start the Expo development server
npx expo start
```

- **Android**: Press `a` to open in an Android emulator.
- **iOS**: Press `i` to open in an iOS simulator.
- **Physical Device**: Scan the QR code displayed in the terminal using the **Expo Go** app.

## 📂 Project Structure

```text
expense-tracker/
├── components/
│   └── ExpenseItem.js      # Individual expense card component
├── screens/
│   ├── DashboardScreen.js  # Main list and total summary screen
│   └── AddExpenseScreen.js # Form for adding new expenses
├── App.js                  # Main entry point (Navigation & Global State)
└── package.json            # Project dependencies
```

## 📝 Usage

1. **Dashboard**: View your total spending at a glance.
2. **Add Expense**: Tap the floating `+` button, fill in the title, category, and amount, then hit 'Save'.
3. **List**: Your new expense will appear instantly on the dashboard.

## 📄 License

This project is licensed under the MIT License.

