# Woo-Woo Chat – Final MVP

A fun and interactive chat application that converts messages into "Woo-Language" with profanity masking and caveman grunts!

## 🎯 Features

- **Two Users (A & B)**: Independent chat participants
- **Personas**: Choose between Yoda or Trump personas (labels only)
- **Woo-Language Conversion**: 
  - Every word is converted based on vowel count
  - Short words (<6 letters) use "woo"; long words use "waa"
  - Repetitions based on vowel count (minimum 1)
  - Random caveman grunt appended to each message
- **Profanity Masking**: Automatically masks inappropriate words with `***`
- **Chat Display**: View all messages with original text and converted version
- **Refresh Button**: Clear chat history at any time

## 📁 Folder Structure

```
---vibe_code_challenge/
├── src/                          # Main application source code
│   ├── App.jsx                   # Main React component with state management
│   ├── main.jsx                  # React DOM entry point
│   ├── index.css                 # Global styles with Tailwind directives
│   ├── components/               # Reusable React components
│   │   ├── ChatDisplay.jsx       # Chat display container with refresh button
│   │   ├── MessageItem.jsx       # Individual message display component
│   │   └── UserInputPanel.jsx    # User input and persona selector
│   └── utils/                    # Utility functions and constants
│       ├── constants.js          # Application constants (personas, profanity list, etc.)
│       └── wooLanguage.js        # Woo-language conversion functions
│
├── index.html                    # HTML entry point
├── package.json                  # Project dependencies and scripts
├── vite.config.js               # Vite build configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
├── .gitignore                   # Git ignore patterns
└── README.md                    # This file

```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   - The app will automatically open at `http://localhost:3000`
   - If not, manually navigate to that URL

### Build for Production

```bash
npm run build
```

This generates an optimized production build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 📝 Project Structure Explanation

### `src/` Directory

#### **App.jsx** - Main Component
- Manages global state for messages and user inputs
- Handles persona changes, message input, and sending
- Uses `useCallback` for performance optimization
- Renders the three-column layout with user input panels and chat display

#### **components/** - Reusable Components

**UserInputPanel.jsx**
- Input textarea for message typing
- Persona selector dropdown
- Send button
- Reused for both User A and User B

**MessageItem.jsx**
- Displays individual messages
- Shows original message (with profanity masked)
- Shows woo-converted message
- Color-coded background (amber for User A, sky blue for User B)

**ChatDisplay.jsx**
- Container for all messages
- Refresh button to clear chat history
- Scrollable message list

#### **utils/** - Utilities

**constants.js**
- `PERSONAS`: Available personas ["Yoda", "Trump"]
- `PROFANITY_LIST`: Words to mask
- `CAVEMAN_GRUNTS`: Random grunts to append
- `INITIAL_USER_STATE`: Default user state configuration

**wooLanguage.js**
- `countVowels()`: Counts vowels in a word
- `getWooBase()`: Determines "woo" vs "waa" based on word length
- `wooConvertWord()`: Converts single word to woo-language
- `getRandomGrunt()`: Returns random caveman grunt
- `maskProfanity()`: Masks profanity with asterisks
- `wooSentence()`: Converts sentence and adds grunt
- `finalRewrite()`: Main function combining all conversions

### **Configuration Files**

**vite.config.js**
- Vite build tool configuration
- React plugin setup
- Development server on port 3000

**tailwind.config.js**
- Tailwind CSS configuration
- Content paths for purging unused styles

**postcss.config.js**
- PostCSS plugin configuration for Tailwind

**package.json**
- Project metadata
- Dependencies: React, React DOM
- Dev dependencies: Vite, Tailwind CSS, PostCSS, Autoprefixer

## 🎨 Styling

The project uses **Tailwind CSS** for styling:
- Responsive grid layout (3 columns)
- Custom color schemes for users (amber/sky)
- Hover states for buttons
- Responsive text sizing

## 🔄 Woo-Language Algorithm

1. **Count vowels** in each word
2. **Determine base**: "woo" (short words) or "waa" (long words)
3. **Repeat base** according to vowel count (minimum 1)
4. **Mask profanity** before conversion
5. **Add random grunt** at the end of the message

### Example:
```
Input: "Hello world"
Vowels: H(e)llo = 2, w(o)rld = 1
Output: "woo woo waa" + random_grunt
```

## 📦 V1 Folder

The `V1/` folder contains a backup copy of the entire application. It has the same structure as the root directory and can be used as a reference version or for testing alternative implementations.

## 🛠️ Development Tips

- Use `npm run dev` for development with hot-reloading
- Components are modular and can be easily extended
- Utility functions are pure and testable
- Add new grunts in `constants.js`
- Modify profanity list in `constants.js` as needed

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a fun coding challenge!

---

**Happy Woo-Language Converting! 🎉**
