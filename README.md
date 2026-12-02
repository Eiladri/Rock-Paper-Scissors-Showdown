
<div align="center">

<img src="assets/logo.png" alt="Showdown Logo" width="140">

# Rock Paper Scissors — Showdown

### How far can you score?

A retro comic-inspired browser game built with HTML, CSS and vanilla JavaScript.

[Play the Game](https://eiladri.github.io/Rock-Paper-Scissors-Showdown/) · [Explore the Source](https://github.com/Eiladri/Rock-Paper-Scissors-Showdown) · [Report a Bug](https://github.com/Eiladri/Rock-Paper-Scissors-Showdown/issues)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

</div>

---

## About the Project

Showdown is a browser-based interpretation of the classic Rock Paper Scissors game, presented through a retro comic arcade interface.

What started as an exercise in JavaScript fundamentals gradually evolved into a more structured application exploring game state management, persistent browser storage, asynchronous programming, native browser APIs and application-level error handling.

Throughout its development, the focus has been on understanding the underlying programming concepts rather than relying on frameworks or external JavaScript libraries.

The project also introduces an educational layer through Under the Hood, a feature that shares implementation-specific insights directly within the game.

## Features

### Core Gameplay

- Player-versus-computer gameplay.
- Randomized computer move selection.
- Real-time score updates.
- Win, loss and draw detection.
- Round tracking and session statistics.
- Protection against repeated or empty round resets.
- Persistent highest completed-round score using localStorage.

### Interface and Experience

- Retro comic-inspired visual identity.
- Responsive desktop, tablet and mobile layouts.
- Interactive player cards and move-selection controls.
- Custom project logo and favicon.
- Animated GitHub repository CTA.
- Accessibility-oriented controls and focus styles.

### What's New

| Feature | Description |
| --- | --- |
| **[NEWLY ADDED]** Responsive Header | Improved title, logo and GitHub CTA arrangement across different screen sizes. |
| **[NEWLY ADDED]** Fullscreen Mode | Native browser fullscreen controls with automatic state synchronization. |
| **[NEWLY ADDED]** Dynamic SVG Icons | Fullscreen icons update by modifying SVG path attributes. |
| **[NEWLY ADDED]** Centralized Error Handling | Shared recovery mechanism for uncaught errors and unhandled promise rejections. |
| **[NEWLY ADDED]** Custom Recovery Screen | A dedicated comic-inspired error interface with restart and issue-reporting options. |
| **[NEWLY ADDED]** Expanded Developer Insights | 20 additional insights covering fullscreen, browser APIs, accessibility and error handling, bringing the total to 55. |

## How to Play

1. Select Rock, Paper or Scissors.
2. The computer randomly selects its move.
3. The winner receives one point. Draws leave both scores unchanged.
4. Continue playing as many moves as you like within a round.
5. Select **RESET!** to complete the current round.
6. Your score is compared against the existing highest score before the board is cleared.
7. Select another move to begin a new round.

The highest score represents the highest player score achieved in a completed round.

Current scores and round counts are session-specific, while the highest score persists across page reloads.

## Implementation

### 1. Core Gameplay

The core gameplay is maintained in `script.js`.

Player input is captured through event listeners. The computer's move is randomly selected from an array containing the three available choices.

Conditional logic determines the outcome, while DOM manipulation updates the selected moves, scoreboard and game messages.

```text
Player selects a move
         |
         v
Computer generates a move
         |
         v
Compare both selections
         |
         v
Determine win, loss or draw
         |
         v
Update game state and interface
```

**Concepts explored:** arrays, functions, event listeners, conditional statements, ternary operators, random number generation and DOM manipulation.

### 2. Round Management and State Consistency

One of the more interesting challenges during development involved managing the transition between rounds.

Repeatedly clicking the reset button could incorrectly increment the round counter, even when no moves had been played.

To prevent this, a boolean flag named `hasVisited` tracks whether the player has made a move during the current round.

A valid round completion:

- Increments the round counter.
- Compares the player's score against the existing record.
- Updates the highest score when necessary.
- Resets both player and computer scores.
- Restores the player cards to their initial state.
- Prevents another round completion until a new move is made.

This ensures that the round counter represents completed rounds rather than the number of times the reset button has been clicked.

**Concepts explored:** boolean flags, application state, conditional execution, validation and state transitions.

### 3. Persistent Highest Score

The application uses the Web Storage API to retain the highest completed-round score.

The stored value is retrieved during initialization and converted into a number before being used.

Whenever a round is completed, the player's score is compared with the existing record. The stored value is updated only when a new highest score is achieved.

An important implementation detail is that this comparison takes place before the current scores are reset.

No external database or user account is required.

**Concepts explored:** localStorage, type conversion, conditional persistence and data lifecycle management.

### 4. Under the Hood — Developer Insights

Under the Hood is an integrated educational feature that shares programming concepts, implementation decisions and development challenges behind Showdown.

Rather than displaying generic programming facts, the notifications explain how specific parts of the application work.

**[NEWLY ADDED]** The dataset has been expanded from 35 to 55 developer insights, introducing additional concepts from the fullscreen and error recovery implementations.

The insights are stored in `data/insights.json`, while their retrieval and presentation are managed independently in `insights.js`.

#### Workflow

1. Retrieve the JSON dataset asynchronously using the Fetch API.
2. Validate the HTTP response.
3. Parse the response into JavaScript data.
4. Randomly select an insight.
5. Render its description using `textContent`.
6. Display an animated comic-style notification.
7. Hide the notification after six seconds.
8. Repeat the process every seven seconds.

The dataset is fetched once and reused throughout the session.

If retrieval fails, the error is handled locally and the notification feature stops without intentionally interrupting gameplay.

#### Topics Covered

- JavaScript fundamentals.
- DOM manipulation and event handling.
- Game state management.
- Persistent browser storage.
- Asynchronous programming.
- Fetch API and JSON parsing.
- Timers and randomized selection.
- Native browser APIs.
- SVG attribute manipulation.
- Browser capability detection.
- Global error events.
- Unhandled promise rejections.
- Dynamic document replacement.
- Accessibility and programmatic focus.

**Concepts explored:** promises, async/await, Fetch API, JSON, exception handling, timers and CSS class manipulation.

### 5. Project Branding and GitHub Integration

The project logo and repository CTA are integrated directly into the main game header.

The GitHub button combines an icon, a text label and a visual separator.

Its interactions are implemented through CSS rather than additional JavaScript, using a directional background reveal and coordinated text transition.

The repository link opens in a separate browser tab, allowing players to explore the source code without leaving their current gameplay session.

**[NEWLY ADDED]** The header layout has been optimized to improve the positioning of the logo, title and GitHub CTA across desktop and smaller screen sizes.

**Concepts explored:** CSS Grid, Flexbox, pseudo-elements, stacking contexts, transforms, transitions and gradient text clipping.

### 6. [NEWLY ADDED] Native Fullscreen Mode

Showdown includes a dedicated fullscreen control for a more immersive gameplay experience.

Instead of simply resizing the game container to match the viewport, the application uses the browser's native Fullscreen API.

The implementation is maintained separately in `fullscreen.js`.

#### Fullscreen Operations

| Browser API | Purpose |
| --- | --- |
| `requestFullscreen()` | Enter native fullscreen mode. |
| `exitFullscreen()` | Return to the normal browser view. |
| `document.fullscreenElement` | Determine the current fullscreen state. |
| `document.fullscreenEnabled` | Check whether fullscreen functionality is available. |
| `fullscreenchange` | Detect changes to the browser's fullscreen state. |

#### Event-Driven State Synchronization

A user can exit fullscreen by pressing Escape without interacting with the application's fullscreen button.

If the button's appearance were updated only through its click event, the displayed icon could become inconsistent with the actual browser state.

To address this, the application listens to the `fullscreenchange` event and updates the interface whenever the fullscreen state changes.

#### Dynamic SVG Icons

Rather than maintaining two separate image assets for entering and exiting fullscreen, the application uses a single inline SVG element.

Its path data is modified dynamically through JavaScript.

The button's accessibility label and tooltip are also updated to describe the next available action.

#### Browser Compatibility

The application checks `document.fullscreenEnabled` before enabling the control.

If fullscreen functionality is unavailable, the button is hidden.

Fullscreen requests are handled asynchronously using async/await. Failed requests are forwarded to the centralized error handler.

**Concepts explored:** native browser APIs, promises, asynchronous operations, event-driven synchronization, SVG path manipulation, attribute updates and browser capability detection.

### 7. [NEWLY ADDED] Centralized Error Handling

As the application introduced additional browser APIs and asynchronous operations, handling unexpected failures became an important part of its architecture.

A centralized error handler is maintained in `errorHandler.js`.

Its purpose is to provide a consistent recovery experience instead of leaving the player with a partially broken interface.

The central recovery function is:

```javascript
showErrorPage(error);
```

#### Error Detection Mechanisms

The implementation uses three mechanisms:

- Explicit exception handling through try/catch.
- Global JavaScript `error` event listeners.
- Global `unhandledrejection` event listeners.

The global listeners are registered before the other application scripts execute.

```javascript
window.addEventListener("error", (event) => {
    showErrorPage(event.error || event.message);
});

window.addEventListener("unhandledrejection", (event) => {
    showErrorPage(event.reason);
});
```

This allows errors reaching these listeners to be handled through a shared recovery function.

#### Preventing Repeated Recovery Rendering

Multiple errors may occur in quick succession.

To prevent the recovery interface from being generated repeatedly, the handler maintains a boolean guard:

```javascript
let errorPageDisplayed = false;
```

Once the recovery process begins, subsequent calls return without rebuilding the interface.

This applies a similar defensive programming principle to the one used in the game's round-reset mechanism.

#### Recovery Workflow

```text
Unexpected application error
             |
             v
    Centralized error handler
             |
             v
    Check recovery-state guard
             |
             v
       Log the error
             |
             v
    Replace the game interface
             |
             v
   Present recovery options
```

Not every error requires the entire application to stop. For example, insight retrieval failures are handled locally, while fullscreen request failures are forwarded to the recovery handler.

**Concepts explored:** exception handling, global event listeners, promise rejection handling, defensive programming, script initialization order and centralized recovery.

### 8. [NEWLY ADDED] Custom Error Recovery Interface

<div align="center">

<img src="assets/errorMonitor.png" alt="Malfunctioning arcade monitor" width="280">

### PAUSED BY A GLITCH!

*Something unexpected happened. Let's get you back in the game.*

</div>

The recovery interface preserves Showdown's retro comic identity rather than displaying a generic error message.

#### Interface Features

- Existing project branding.
- Custom malfunctioning arcade monitor illustration.
- Comic-inspired recovery panel.
- Blurred global background.
- Responsive layout and typography.
- Start Over action.
- Direct navigation to GitHub Issues.

#### Dynamic Document Replacement

The recovery interface does not require a separate HTML page.

Instead, its HTML and CSS are maintained inside a JavaScript template literal within `errorHandler.js`.

When recovery is triggered, the existing document body is replaced using `document.body.innerHTML`.

The browser tab title is also updated to reflect the application's recovery state.

#### Layered Background Blur

The global background is rendered through a separate pseudo-element with a six-pixel blur.

Both the standard `filter` and `-webkit-filter` properties are used.

This keeps the foreground recovery content sharp while visually separating it from the background.

#### Accessibility and Focus Management

Replacing the document body removes the original interactive elements.

To provide a meaningful focus destination, the recovery heading uses `tabindex="-1"`.

JavaScript then programmatically moves focus to the heading.

This allows the heading to receive focus without adding it to the normal keyboard tab sequence.

#### Recovery Actions

**Start Over**

Reloads the application through its main entry point. Temporary game state is reset, while previously stored high scores remain available.

**Report an Issue**

Opens the project's GitHub issue tracker, allowing users to report unexpected behavior.

**Concepts explored:** template literals, dynamic HTML rendering, document replacement, programmatic focus, tabindex, layered backgrounds and recovery-oriented interface design.

## Design System

The visual identity draws inspiration from retro arcade games, comic books and exaggerated graphic illustrations.

| Design Element | Implementation |
| --- | --- |
| Visual theme | Retro Comic Arcade |
| Primary background | Deep navy |
| Rock accent | `#E29165` |
| Paper accent | `#F6D25F` |
| Scissors accent | `#4ED8D8` |
| Supporting navy | `#1A2F4C` |
| Cream accent | `#F4F2E6` |
| Primary headings | Luckiest Guy |
| Display typography | Bangers |
| Body typography | Fredoka |
| Layout | CSS Grid and Flexbox |
| Visual effects | Comic shadows, gradients, glass effects and background blur |
| Interactions | Hover effects, transitions and dynamic interface states |

## Technologies and Concepts

| Technology | Application |
| --- | --- |
| HTML5 | Semantic structure, controls and navigation |
| CSS3 | Responsive layouts, animations and visual styling |
| Vanilla JavaScript | Gameplay, state management and DOM manipulation |
| Web Storage API | Persistent highest-score storage |
| Fetch API | Asynchronous developer insight retrieval |
| JSON | Structured developer insight dataset |
| **[NEWLY ADDED]** Fullscreen API | Native browser fullscreen functionality |
| **[NEWLY ADDED]** SVG DOM Manipulation | Dynamic fullscreen icon updates |
| **[NEWLY ADDED]** JavaScript Error Events | Global runtime error detection |
| **[NEWLY ADDED]** Promise Rejection Events | Unhandled asynchronous error detection |
| **[NEWLY ADDED]** Template Literals | Dynamic recovery interface rendering |
| **[NEWLY ADDED]** Focus Management | Programmatic focus during error recovery |
| Google Fonts | Project typography |
| Git and GitHub | Version control and development workflows |
| GitHub Pages | Static website deployment |

## Application Architecture

The application separates gameplay, presentation, developer insights, browser interactions and error recovery into distinct responsibilities.

```mermaid
flowchart TD
    A[index.html] --> B[style.css]
    A --> C[script.js]
    A --> D[insights.js]
    A --> E[fullscreen.js]
    A --> F[errorHandler.js]

    C --> G[Game State]
    C --> H[localStorage]

    D --> I[insights.json]
    D --> J[Insight Notifications]

    E --> K[Fullscreen API]
    E --> L[SVG Icon Updates]

    E -->|Caught exception| F
    M[Global Error Events] --> F
    N[Unhandled Promise Rejections] --> F

    F --> O[Recovery State Guard]
    O --> P[Custom Recovery Interface]

    P --> Q[Restart Application]
    P --> R[GitHub Issues]
```

No frontend framework, backend server or external database is required.

## Project Structure

```text
Rock-Paper-Scissors-Showdown/
│
├── assets/
│   ├── globalBg.png
│   ├── logo.png
│   ├── github-CTA.png
│   ├── githubHover.png
│   └── errorMonitor.png
│
├── data/
│   └── insights.json
│
├── index.html
├── style.css
├── script.js
├── insights.js
├── fullscreen.js
├── errorHandler.js
└── README.md
```

| File | Responsibility |
| --- | --- |
| `index.html` | Application structure and script initialization |
| `style.css` | Game interface, responsive styling and animations |
| `script.js` | Gameplay, scoring, round management and persistence |
| `insights.js` | Insight retrieval, selection and notification scheduling |
| `data/insights.json` | Dataset containing 55 developer insights |
| `fullscreen.js` | Native fullscreen controls and state synchronization |
| `errorHandler.js` | Centralized error handling and recovery interface |
| `assets/` | Branding, illustrations and interface resources |

## Getting Started

### Prerequisites

- A modern web browser.
- Git, if cloning the repository.
- A local HTTP server for development.

No npm packages, build tools or backend configuration are required.

### Clone the Repository

```bash
git clone https://github.com/Eiladri/Rock-Paper-Scissors-Showdown.git

cd Rock-Paper-Scissors-Showdown
```

### Run Locally

Open the project using the Live Server extension in Visual Studio Code.

Alternatively, if Python is installed:

```bash
python -m http.server 8000
```

Navigate to:

```text
http://localhost:8000
```

A local HTTP server is recommended because browsers may restrict Fetch API requests when opening HTML files directly through the `file://` protocol.

## Testing

The following manual test cases can be used to verify the application's behavior.

### Gameplay

- Test all combinations of player and computer moves.
- Verify that draws leave both scores unchanged.
- Confirm that round completion resets both scores.
- Attempt repeated resets without making another move.
- Reload the application and verify highest-score persistence.

### Developer Insights

- Confirm that the JSON dataset loads successfully.
- Verify that notifications appear and disappear automatically.
- Test behavior when the insights dataset is unavailable.
- Confirm that gameplay remains functional.

### [NEWLY ADDED] Fullscreen

- Enter fullscreen using the dedicated control.
- Exit fullscreen using the same control.
- Enter fullscreen again and press Escape.
- Verify that the SVG icon, tooltip and accessibility label update correctly.
- Check behavior in browsers without fullscreen support.

### [NEWLY ADDED] Error Recovery

The recovery interface can be tested manually through the browser's developer console.

Trigger the recovery function directly:

```javascript
showErrorPage(new Error("Testing error recovery"));
```

Test global runtime error handling:

```javascript
throw new Error("Testing global error handling");
```

Test unhandled promise rejection handling:

```javascript
Promise.reject(new Error("Testing promise rejection"));
```

These commands intentionally trigger the recovery interface.

Reload the application between tests and select Start Over to return to gameplay.

## Development Journey

Showdown has evolved incrementally, with each development stage introducing new programming concepts and implementation challenges.

| Stage | Development Focus |
| --- | --- |
| 01 | Core Rock Paper Scissors gameplay |
| 02 | Dynamic scoreboard and outcome detection |
| 03 | Round management and reset validation |
| 04 | Persistent highest-score tracking |
| 05 | Responsive comic arcade interface |
| 06 | Under the Hood developer insights |
| 07 | Project branding and animated GitHub CTA |
| 08 | **[NEWLY ADDED]** Responsive header optimization |
| 09 | **[NEWLY ADDED]** Native fullscreen functionality |
| 10 | **[NEWLY ADDED]** Dynamic SVG icon synchronization |
| 11 | **[NEWLY ADDED]** Centralized error handling |
| 12 | **[NEWLY ADDED]** Custom recovery interface |
| 13 | **[NEWLY ADDED]** Expansion to 55 developer insights |

The repository uses Git for version control, with feature branches and pull requests used for selected enhancements.

## Key Learning Outcomes

Building Showdown provided practical experience with:

- Translating game rules into executable programming logic.
- Maintaining consistent application state.
- Preventing invalid or repeated user actions.
- Managing persistent browser data.
- Separating application responsibilities.
- Retrieving and processing asynchronous data.
- Designing responsive and interactive interfaces.
- Working with native browser APIs.
- Synchronizing interface state with browser-generated events.
- Handling synchronous and asynchronous application errors.
- Dynamically replacing document content.
- Managing keyboard focus and accessibility.
- Maintaining and deploying a project through Git and GitHub.

The project demonstrates how a relatively simple game can become a practical environment for exploring increasingly complex frontend engineering concepts.

## Deployment

Showdown is deployed through GitHub Pages.

The application executes entirely within the browser and requires no backend infrastructure or build pipeline.

**Live application:**

https://eiladri.github.io/Rock-Paper-Scissors-Showdown/

## Known Limitations

- Highest scores are stored locally and are not synchronized across devices.
- Clearing browser storage removes the saved highest score.
- Gameplay currently supports a single player against the computer.
- Fullscreen functionality depends on browser and device support.
- Developer insights require successful retrieval of the JSON dataset.
- The centralized error handler cannot intercept every possible browser, network or HTTP failure.
- Replacing the document body does not automatically cancel previously scheduled JavaScript timers.

## Feedback and Issues

Bug reports, suggestions and technical feedback are welcome.

When reporting an issue, please include:

- Browser and device information.
- Steps to reproduce the issue.
- Expected and actual behavior.
- Relevant console errors or screenshots, if available.

[Open an Issue](https://github.com/Eiladri/Rock-Paper-Scissors-Showdown/issues)

## Author

**Eiladri Kumar Das**

Computer Science and Business Systems undergraduate.

Developed as an independent project exploring JavaScript, browser APIs, frontend engineering and interactive application development.

[GitHub Profile](https://github.com/Eiladri)

---

<div align="center">

**ROCK. PAPER. SCISSORS. SHOWDOWN.**

*How far can you score?*

[Play the Game](https://eiladri.github.io/Rock-Paper-Scissors-Showdown/)

</div>
