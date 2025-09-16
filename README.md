# GeoWordle 🌍

A daily geography guessing game inspired by Wordle. Test your knowledge of countries around the world!

## 🎮 How to Play

1. **Guess a country** - You have 6 attempts to find the mystery country
2. **Get feedback** - Each guess reveals clues about the target country:
   - 🟢 **Green**: Correct match
   - 🟡 **Yellow**: Partial match (e.g., first letter of capital)
   - 🔴 **Red with arrows**: Wrong direction (↑ higher, ↓ lower)
   - ⚫ **Gray**: Completely wrong
3. **Unlock hints** - Progressive hints unlock after each guess
4. **New puzzle daily** - Everyone gets the same country each day!

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📊 Game Features

- **Daily Challenge** - Same country for all players worldwide
- **Smart Feedback System** - Compare continent, population, area, and capital
- **Progressive Hints** - 6 levels of clues unlock with each guess:
  1. Continent
  2. Population range
  3. Capital's first letter
  4. Area range
  5. Flag colors
  6. Neighboring countries
- **Statistics Tracking** - Win rate, streaks, and performance history
- **Responsive Design** - Works perfectly on mobile and desktop
- **Autocomplete Search** - Easy country selection with smart suggestions

## 🛠️ Tech Stack

- **React 18** with TypeScript for type safety
- **Vite** for blazing-fast development
- **Tailwind CSS** for responsive styling
- **Local Storage** for game persistence
- **Date-based seeding** for consistent daily puzzles

## 📁 Project Structure

```
src/
├── components/
│   ├── GameBoard.tsx      # Feedback grid display
│   ├── GuessInput.tsx     # Country search with autocomplete
│   └── HintDisplay.tsx    # Progressive hint system
├── hooks/
│   └── useGame.ts         # Game state management
├── utils/
│   ├── gameLogic.ts       # Core game mechanics
│   └── dateUtils.ts       # Daily seed generation
├── types/
│   └── game.ts            # TypeScript interfaces
├── data/
│   └── countries.json     # Country database (20+ countries)
└── App.tsx               # Main application
```

## 🌐 Deployment

This project is ready for deployment to:

- **Vercel**: `npm run build` and deploy the `dist` folder
- **Netlify**: Connect your repo and set build command to `npm run build`
- **GitHub Pages**: Use GitHub Actions to build and deploy
- **Any static hosting**: Upload the contents of `dist/` after building

### Environment Variables

No environment variables needed - the game runs entirely client-side!

## 🎯 Game Mechanics

- **Consistent Daily Puzzles**: Uses date-based seeding so everyone worldwide gets the same country
- **Smart Comparison Logic**: 
  - Population/Area: ±10% tolerance for "correct"
  - Capitals: Exact match or first letter for "partial"
  - Continents: Exact match only
- **Hint Progression**: Unlocks automatically after wrong guesses
- **Statistics**: Persistent local storage tracks your progress

## 🚀 Future Enhancements

- [ ] Country silhouettes/outline images
- [ ] Social sharing with spoiler-free results
- [ ] Hard mode with less common countries
- [ ] Multiplayer/friends challenges
- [ ] Country flags as visual hints
- [ ] Multiple difficulty levels
- [ ] Achievement system

## 🤝 Contributing

Contributions welcome! Feel free to:

- Report bugs or suggest features via issues
- Add more countries to the database
- Improve the hint system
- Enhance the UI/UX
- Add new game modes

## 📜 License

MIT License - feel free to use this project for learning or create your own geography games!

---

**Ready to test your geography knowledge? Start guessing! 🗺️**
