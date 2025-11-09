# 📱 React Native App Setup (Using Expo & Expo Router)

> Notes based on **The Net Ninja’s React Native + Expo Tutorial**  
> 🎥 [YouTube Playlist](https://www.youtube.com/watch?v=J2j1yk-34OY&list=PL4cUxeGkcC9hNTz3sxqGTfxAwU-DIHJd2)

----------

🚀 Setting Up Everything
🧩 Requirements

Node.js (LTS version recommended)

Expo CLI

Expo Go app on your Android or iOS device

💡 Why Expo?

Expo is a framework built on top of React Native, similar to how Next.js extends React.
It provides:

Easier setup and project management

Built-in tools for development and testing

Over-the-air (OTA) updates

📘 Expo Docs – Getting Started

----------

## ⚙️ Creating a New Project

### Option 1: Create a project with boilerplate code

    npx create-expo-app@latest

### Option 2: Create a **blank** template (no boilerplate)

    npx create-expo-app@latest --template blank

> 📝 Add `./` at the end to create the project in the **current directory**.

----------

## 📲 Running the App on Your Device

Start the Expo development server:

    npx expo start

-   This will generate a **QR code** in the terminal.
    
-   Scan the QR code using the **Expo Go** app on your phone.

-   The app will load instantly on your device.

If the app doesn’t hot reload automatically:

> 📱 Shake your phone → open the Expo menu → press **Reload**

----------

## 🧠 Setting Up Expo Router

### 1️⃣ Install Required Packages

    npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar

📘 [Manual Expo Router Setup Guide](https://docs.expo.dev/router/installation/#manual-installation)

----------

### 2️⃣ Project Structure

1.  Delete the default files:

    App.js
index.js

2.  Create an `app/` directory in the root folder.
    
3.  Inside `/app`, create an `index.jsx` file.
    

Your structure should look like:
myApp/
 ┣ app/
 ┃ ┗ index.jsx
 ┣ app.json
 ┣ package.json
 ┗ other config files...



----------

### 3️⃣ Update Config Files

#### In `app.json`

Add a **scheme**:

    "scheme": "shelfie-app"

#### In `package.json`

Change the `main` entry point:

    "main": "expo-router/entry"


----------
