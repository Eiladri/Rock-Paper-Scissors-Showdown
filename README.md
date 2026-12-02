
# Rock Paper Scissors — Showdown

## Overview

Rock Paper Scissors — Showdown is a browser-based game built with HTML, CSS and vanilla JavaScript to practice JavaScript concepts. Players choose a move against the computer and track their scores across rounds.

**[NEWLY ADDED]** The game now features dynamic comic-style notifications that provide insights into the JavaScript logic, implementation decisions and challenges encountered during its development.

## Live Link

https://eiladri.github.io/Rock-Paper-Scissors-Showdown/

## Features

- Player-versus-computer gameplay with a randomly selected computer move.
- Win, loss and draw detection, with separate player and computer scores.
- Round counter increments only after a played round is reset; both player and computer scores are then cleared.
- Highest completed-round player score saved in browser `localStorage`.
- Responsive layout for different screen sizes.
- **[NEWLY ADDED]** A collection of 20 developer insights based on the game's actual JavaScript implementation.
- **[NEWLY ADDED]** Asynchronous retrieval of developer insights from a separate JSON dataset using the Fetch API.
- **[NEWLY ADDED]** Randomized insight selection with automatic display and dismissal at regular intervals.
- **[NEWLY ADDED]** Responsive comic-style speech bubbles with animated transitions, consistent with the game's existing visual identity.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Browser `localStorage`
- **[NEWLY ADDED]** JSON
- **[NEWLY ADDED]** Fetch API

## External Resources

- Google Fonts

## Project Structure

```text
Rock-Paper-Scissors-Showdown/
├── assets/
│   ├── globalBg.png
│   └── logo.png
├── data/                  [NEWLY ADDED]
│   └── insights.json      [NEWLY ADDED]
├── index.html
├── style.css
├── script.js
├── insights.js            [NEWLY ADDED]
└── README.md
```

## Getting Started

1. Download or clone the repository.
2. Open the project folder in a code editor.
3. Start a local HTTP server using an extension such as Live Server in Visual Studio Code.
4. Open the application through the local server URL.

Keep the local assets in their expected relative paths under `assets/`.

**[NEWLY ADDED]** Keep the developer insights dataset in its expected relative path under `data/`.

A local HTTP server is recommended because the developer insights feature uses the Fetch API to retrieve a JSON file. Opening `index.html` directly through the `file://` protocol may prevent the browser from fetching the dataset.

## How to Play

1. Select Rock, Paper or Scissors.
2. The computer randomly selects its move.
3. View both moves, the result and the updated scores. A draw does not change either score.
4. Click **Reset** after at least one move to complete the current round and clear both scores.
5. Select another move to begin a new round.

**[NEWLY ADDED]** While playing, look out for the **Under the Hood!** speech bubbles, which periodically display short explanations of the programming logic behind the game.

## [NEWLY ADDED] Under the Hood — Developer Insights

The Developer Insights feature was introduced to explore asynchronous JavaScript and external data handling while making the game's implementation more accessible to players.

The feature presents short explanations of the actual programming concepts, logical decisions and challenges encountered during development.

For example, repeatedly pressing the reset button without playing could incorrectly increase the round counter. This was addressed using a boolean flag, `hasVisited`, to track whether the player had made a move before allowing a round to be completed.

Such implementation details are presented through comic-style speech bubbles within the game interface.

### How It Works

1. The application fetches the developer insights dataset from `data/insights.json` asynchronously.
2. The JSON response is parsed into a JavaScript array.
3. An insight is randomly selected from the available dataset.
4. The selected description is inserted into the notification element.
5. A CSS class is applied to display the notification with an animated transition.
6. The notification is automatically dismissed after a predefined duration.
7. The process repeats at regular intervals using the previously fetched dataset.

### Design and Implementation

- The notification logic is maintained separately from the core gameplay logic in `insights.js`.
- The insight descriptions are stored in `insights.json`, allowing the dataset to be extended without modifying the notification logic.
- The dataset is fetched once during initialization rather than making a new request for every notification.
- CSS classes control the visibility and animation of the speech bubble.
- The notification uses the game's existing colour palette, typography and comic-inspired design.
- Responsive dimensions and positioning accommodate different screen sizes.
- Failed data requests are handled without intentionally interrupting the core gameplay.

## JavaScript Concepts Implemented

The project uses the following JavaScript concepts:

- **Variables and constants:** `let` and `const` to manage scores, round information, game state and DOM references.
- **Functions and arrow functions:** Reusable functions to handle gameplay, generate computer moves, display choices and determine the winner.
- **DOM manipulation:** Selecting HTML elements and updating their content, text and inline styles dynamically.
- **Event handling:** Using `addEventListener()` to respond to clicks on the move selection and reset buttons.
- **Conditional statements:** `if-else` and ternary operators to evaluate game outcomes and control round behaviour.
- **Arrays and iteration:** An array to store possible computer moves and `forEach()` to attach event listeners to move buttons.
- **Random number generation:** `Math.random()` and `Math.floor()` to generate the computer's move.
- **Browser storage:** `localStorage` to save and retrieve the highest score across page reloads.
- **Type conversion:** `Number()` to convert the stored highest score into a number before comparison.
- **State management:** Boolean flags to track round activity and prevent invalid reset operations.

### [NEWLY ADDED] Asynchronous JavaScript and Data Handling

- **Fetch API:** Using `fetch()` to retrieve developer insights from an external JSON file.
- **Promises:** Working with asynchronous operations and their eventual results.
- **Async/await:** Using `async` functions and the `await` keyword to manage asynchronous requests.
- **JSON parsing:** Using `response.json()` to convert the fetched JSON response into usable JavaScript data.
- **HTTP response validation:** Checking `response.ok` to determine whether a request was successful.
- **Exception handling:** Using `try-catch` and `throw new Error()` to handle failed requests.
- **Fallback handling:** Returning an empty array when the insight dataset cannot be retrieved.
- **Array-based random selection:** Using `Math.random()` and `Math.floor()` to select an insight from the fetched dataset.
- **Asynchronous timers:** Using `setTimeout()` to dismiss notifications and `setInterval()` to display them periodically.
- **Dynamic content updates:** Using `textContent` to insert the selected insight description into the notification element.
- **CSS class manipulation:** Using `classList.add()` and `classList.remove()` to control notification visibility and trigger animations.
- **Separation of concerns:** Maintaining gameplay logic, notification logic and insight data in separate files.

## Round and Score Behaviour

The round counter starts at zero on each page load. It increases when **Reset** is clicked after at least one move; a round can contain multiple moves. Resetting without playing does not increase the counter and displays a prompt to begin a round.

After a valid reset, the button displays the player's score for the completed round. Clicking it again before another move displays the prompt instead.

The highest score is the largest player score from a completed round, not a lifetime leaderboard. It is loaded from `localStorage` when the page opens and updated on a valid reset if the completed round's player score is higher. It persists across reloads in the same browser; the current scores and round count do not.

## Author

Eiladri
