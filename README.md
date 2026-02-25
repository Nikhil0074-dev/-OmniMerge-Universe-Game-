# OmniMerge Universe ⚗️

A multi-mode merge game where players discover 180+ elements by combining fire, water, earth, and wind to create civilizations, myths, and beyond.

## ⚠️ IMPORTANT: How to Run

**You MUST use a local server to run this game!** 

ES6 modules do NOT work when opening index.html directly from the file system (file:// protocol). The buttons will not work unless you serve the files via HTTP.

### Quick Start - Python (Recommended)

```
bash
# Open terminal in this folder, then run:
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

### Alternative - VS Code

1. Install the "Live Server" extension
2. Right-click `index.html` 
3. Select "Open with Live Server"

### Alternative - Node.js

```
bash
npx serve .
```

Then open the URL shown (usually http://localhost:3000)

## Modes

- **Genesis Engine** 🌍 - 4 primal elements → civilizations → cosmos → singularity
- **Mythic Evolution** 🐉 - Evolve creatures from Slime to Ouroboros using DNA-based merging
- **Fusion Kitchen** 🍳 - Combine ingredients with flavor chemistry to reach Culinary Masterpiece
- **ChronoMerge** ⏳ - Merge historical artifacts across eras to reach a Type I Civilization

## Project Structure

```
files (9)/
├── index.html              # Main entry point
├── styles.css              # Global styles
├── ElementMode.js          # Genesis Engine mode
├── EvolutionMode.js        # Mythic Evolution mode
├── CulinaryMode.js         # Fusion Kitchen mode
├── TimeTravelMode.js       # ChronoMerge mode
├── Element.js              # Base element data model
├── MergeBoard.js           # Drag & drop merge board UI
├── DiscoverySystem.js      # Tracks discovered elements
├── CombinationResolver.js  # Resolves merge recipes
├── MergeGraphManager.js    # Manages element dependency graph
├── RuleValidator.js        # Validates merge attempts
├── EconomySystem.js        # Gold and economy management
├── ReputationSystem.js     # XP and player levels
├── UnlockSystem.js        # Hint unlocks and rewards
├── TimelineSystem.js      # Timeline branches for Chrono mode
├── TimelineUI.js          # Timeline stability meter UI
├── KitchenUI.js           # Customer panel for Culinary mode
├── EvolutionView.js       # Evolution creature viewer
├── BehaviorSystem.js      # AI behavior recommendations
├── CivilizationAI.js      # Civilization growth simulation
├── CustomerAI.js          # Customer behavior simulation
├── EvolutionAI.js         # Creature evolution scoring
├── CreatureDNA.js         # Creature DNA data model
├── CivilizationData.js    # Civilization state model
├── IngredientProfile.js   # Flavor chemistry data
├── HistoricalArtifact.js  # Historical artifact data
├── MergeRules.json        # All merge recipes
├── RarityConfig.json      # Rarity tier definitions
└── BalanceSettings.json   # Game balance settings
```

## Game Controls

- **Click** on elements to select them for merging
- **Drag & Drop** elements onto the merge board
- **Enter** key - Attempt merge when two slots are filled
- **Escape** key - Clear selected slots
- **H** key - Requestosts gold)

## Requirements

- Modern web browser (Chrome a hint (c, Firefox, Safari, Edge)
- **Local HTTP server** (required for ES modules!)
- Internet connection (for Google Fonts)

## Browser Support

- Chrome 89+
- Firefox 89+
- Safari 15+
- Edge 89+

## Troubleshooting

### Buttons not working?
Make sure you're running via a local server (http://localhost:8000), NOT by double-clicking index.html (file://). ES modules are blocked on file:// protocol.

### CORS errors in console?
Use a local server instead of opening the file directly.

### Fonts not loading?
Ensure you have an internet connection (Google Fonts are loaded externally).

## Credits

Created with ❤️ for merge game enthusiasts!
