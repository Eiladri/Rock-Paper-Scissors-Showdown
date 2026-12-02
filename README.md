# Rock Paper Scissors — Showdown

*How far can you score?*

A comic-inspired browser game built with HTML, CSS and vanilla JavaScript. What started as an exercise in JavaScript fundamentals evolved into an interactive application exploring game state, browser storage, asynchronous programming and CSS-driven interactions.

**[Play the game](https://eiladri.github.io/Rock-Paper-Scissors-Showdown/)**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

## Features

- Player-versus-computer gameplay with randomized computer moves.
- Real-time score updates and win, loss and draw detection.
- Round tracking with protection against repeated or empty resets.
- Persistent highest completed-round score using `localStorage`.
- Comic-inspired interface with responsive layouts and interactive controls.
- **[NEWLY ADDED]** Under the Hood — animated developer insights based on the actual implementation.
- **[NEWLY ADDED]** Project branding and an animated GitHub repository CTA integrated into the game header.

## How to Play

1. Choose Rock, Paper or Scissors. The computer randomly selects its move.
2. Each winning move awards one point to the winner. Draws leave both scores unchanged.
3. Continue playing as many moves as you like within a round.
4. Select **Reset** to complete the round, record the score and clear the board.
5. Make another move to begin a new round.

The highest score represents the highest player score from a completed round. It persists across page reloads, while the current scores and round count are session-specific.

## Implementation

### Core Gameplay

The game uses event listeners to capture player input, randomly selects the computer's move and evaluates the outcome through conditional logic. DOM updates reflect the selected moves, scores and game status.

One interesting challenge was preventing the round counter from increasing when Reset was clicked repeatedly without playing. A boolean flag, `hasVisited`, tracks whether a move has been made. A valid reset updates the round counter, compares the player's score against the stored record, and clears the game state.

### [NEWLY ADDED] Under the Hood — Developer Insights

Rather than presenting generic programming tips, this feature shares 20 short insights drawn from the game's implementation, development decisions and logical challenges.

**Workflow:**

1. Fetch `data/insights.json` asynchronously during initialization.
2. Validate the HTTP response and parse the JSON dataset.
3. Randomly select an insight and render its description using `textContent`.
4. Toggle a CSS class to display an animated comic-style speech bubble.
5. Dismiss the notification after five seconds and repeat every 5.5 seconds.

The dataset is fetched once and reused. If retrieval fails, the insight feature stops without intentionally interrupting gameplay. Notification logic is maintained separately in `insights.js`.

**Concepts explored:** Fetch API, promises, `async/await`, JSON parsing, exception handling, timers, randomized selection and CSS class manipulation.

### [NEWLY ADDED] Project Branding & GitHub CTA

The application now includes its logo and a direct repository link alongside the main title, making the source code accessible from the live game.

The CTA combines a GitHub icon, a text label and a visual separator. Its interaction is implemented through CSS rather than additional JavaScript.

**Concepts explored:** Flexbox, pseudo-elements, CSS transforms and transitions, gradient text clipping, stacking contexts and hover-based asset switching. A directional background reveal and coordinated text transition preserve the existing comic-inspired design.

## Technologies & Concepts

| Technology | Application |
| --- | --- |
| HTML5 | Semantic structure, game controls and repository navigation |
| CSS3 | Responsive layouts, comic styling, animations and interaction states |
| Vanilla JavaScript | Event handling, DOM manipulation, conditional logic and state management |
| Web Storage API | Highest-score persistence using `localStorage` |
| Fetch API & JSON | Asynchronous retrieval of developer insights |
| Google Fonts | Luckiest Guy, Bangers and Fredoka typography |
| Git & GitHub | Version control, feature branches and pull requests |
| GitHub Pages | Static website deployment |

## Project Structure

```text
Rock-Paper-Scissors-Showdown/
├── assets/
│   ├── globalBg.png
│   ├── logo.png
│   ├── github-CTA.png
│   └── githubHover.png
├── data/
│   └── insights.json
├── index.html
├── style.css
├── script.js
├── insights.js
└── README.md
```

The project separates page structure, presentation, gameplay logic and developer insight data. No frontend framework or backend server is required.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Eiladri/Rock-Paper-Scissors-Showdown.git
cd Rock-Paper-Scissors-Showdown
```

Open the project using VS Code Live Server or another local HTTP server. For example, if Python is installed:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000` in your browser.

A local HTTP server is recommended because opening `index.html` directly through `file://` may prevent the Fetch API from loading the insights dataset.

## Development Workflow

Recent enhancements were developed in separate feature branches and integrated into `main` through pull requests:

- **Developer Insights:** asynchronous data handling and animated educational notifications.
- **Project Showcase & GitHub CTA:** project identity, repository navigation and CSS-driven interactions.

## Author

**[Eiladri](https://github.com/Eiladri)**
