# Counter Application

A simple yet functional counter application built with React and Redux, featuring state management and privacy toggle functionality.

## 🚀 Features

- Increment/Decrement counter value
- Add/Subtract custom values
- Toggle privacy mode to hide the counter
- Responsive design
- Built with modern React and Redux

## 🛠️ Tech Stack

- React 18
- Redux for state management
- Vite for build tooling
- React Icons (for emoji support)

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/counter-app.git
   cd counter-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

## 🎯 Usage

- Click the **"+"** button to increment the counter by 1
- Click the **"-"** button to decrement the counter by 1
- Enter a number in the input field and click **"Add"** to add that number to the counter
- Enter a number in the input field and click **"Subtract"** to subtract that number from the counter
- Click the **"🔒 Privacy"** button to toggle between showing and hiding the counter value

## 📁 Project Structure

```
counter-app/
├── src/
│   ├── components/
│   │   ├── Buttons.jsx    # Counter control buttons
│   │   ├── Count.jsx      # Counter display component
│   │   ├── Header.jsx     # Application header
│   │   └── Privacy.jsx    # Privacy mode component
│   ├── store/
│   │   ├── Counter.js     # Counter Redux slice
│   │   ├── index.js       # Redux store configuration
│   │   └── privacy.js     # Privacy state management
│   ├── App.jsx            # Main application component
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🧩 Redux State Management

The application uses Redux Toolkit for state management with two main slices:

- **Counter Slice**: Manages the counter value with actions for increment, decrement, add, and subtract
- **Privacy Slice**: Handles the visibility toggle for the counter value

## 🔧 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality


## 👨‍💻 Author

Your Name
- GitHub: [@Suchit](https://github.com/SuchitHubale)

## ⭐ Show your support

Give a ⭐️ if you like this project!