
let errorPageDisplayed = false;

function showErrorPage(error) {
    if (errorPageDisplayed) return;

    errorPageDisplayed = true;

    console.error("Application error:", error);

    document.title = "Paused by a Glitch | Showdown";

    document.body.classList.add("errorState");

    document.body.innerHTML = `
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }

            html {
                min-height: 100%;
            }

            body.errorState {
                position: relative;
                isolation: isolate;

                min-height: 100vh;
                min-height: 100svh;
                height: auto;

                display: flex;
                justify-content: center;
                align-items: center;

                padding: 24px;

                background: #082D42;
                font-family: 'Fredoka', sans-serif;

                overflow-x: hidden;
                overflow-y: auto;
            }

            body.errorState::before {
                content: "";
                position: fixed;
                inset: -15px;

                background: url("assets/globalBg.png")
                            center / cover no-repeat;

                -webkit-filter: blur(6px);
                filter: blur(6px);

                z-index: -2;
                pointer-events: none;
            }

            body.errorState::after {
                content: "";
                position: fixed;
                inset: 0;

                background: rgba(5, 27, 43, 0.25);

                z-index: -1;
                pointer-events: none;
            }

            .errorPage {
                width: min(100%, 800px);

                display: flex;
                flex-direction: column;
                align-items: center;

                gap: clamp(16px, 3vh, 24px);
                text-align: center;
            }

            .errorBrand {
                display: flex;
                justify-content: center;
                align-items: center;

                gap: 14px;
                width: 100%;
            }

            .errorLogo {
                width: clamp(50px, 8vw, 90px);
                height: auto;
                object-fit: contain;
                flex-shrink: 0;
            }

            .errorBrand h1 {
                font-family: 'Luckiest Guy', cursive;
                font-size: clamp(1.4rem, 3.5vw, 2.5rem);
                line-height: 1.2;

                -webkit-text-stroke: 1px #101820;
                text-shadow: 3px 4px 0 #101820;
            }

            .errorRock {
                color: #E29165;
            }

            .errorPaper {
                color: #F6D25F;
            }

            .errorScissors {
                color: #4ED8D8;
            }

            .errorSubtitle {
                display: inline-block;

                margin-top: 8px;
                padding: 4px 22px;

                background: #E29165;
                color: #101820;

                border: 2px solid #101820;
                border-radius: 6px;

                font-family: 'Bangers', sans-serif;
                font-size: clamp(1rem, 2.5vw, 1.5rem);
                letter-spacing: 3px;

                box-shadow: 3px 4px 0 #101820;
                transform: rotate(-2deg);
            }

            .errorPanel {
                position: relative;
                isolation: isolate;

                width: 100%;

                padding: clamp(18px, 3vh, 28px)
                         clamp(16px, 3vw, 30px);

                display: flex;
                flex-direction: column;
                align-items: center;

                gap: clamp(8px, 1.5vh, 14px);

                background: repeating-conic-gradient(
                    from -10deg at 50% 45%,
                    #07566D 0deg 15deg,
                    #06445C 15deg 30deg
                );

                border: 4px solid #F4F2E6;
                border-radius: 24px;

                box-shadow: 8px 10px 0 #101820;
            }

            .errorBadge {
                position: absolute;
                top: -18px;
                right: 18px;

                padding: 7px 16px;

                background: #E29165;
                color: #101820;

                border: 3px solid #101820;
                border-radius: 9px;

                font-family: 'Bangers', sans-serif;
                font-size: clamp(1rem, 2vw, 1.3rem);
                letter-spacing: 1px;

                transform: rotate(4deg);
                box-shadow: 4px 5px 0 #101820;
            }

            .errorHeading {
                margin-top: 8px;

                font-family: 'Bangers', sans-serif;
                font-size: clamp(2rem, 4.5vw, 3.8rem);
                letter-spacing: 2px;
                line-height: 1.1;

                color: #F4F2E6;

                -webkit-text-stroke: 1px #101820;
                text-shadow: 4px 5px 0 #101820;
            }

            .errorHeading span {
                color: #F6D25F;
            }

            .errorIllustration {
                display: block;

                width: min(85%, 320px);
                max-height: 28vh;
                height: auto;

                object-fit: contain;

                filter: drop-shadow(5px 6px 0 #101820);
            }

            .errorMessage {
                color: #F4F2E6;

                font-size: clamp(0.95rem, 1.8vw, 1.2rem);
                line-height: 1.4;
                font-weight: 500;
            }

            .errorRestart {
                display: inline-flex;
                justify-content: center;
                align-items: center;

                gap: 12px;

                width: min(100%, 300px);
                min-height: 48px;
                padding: 8px 18px;

                background: #F6D25F;
                color: #101820;

                border: 3px solid #101820;
                border-radius: 12px;

                box-shadow:
                    0 6px 0 #E29165,
                    4px 9px 0 #101820;

                font-family: 'Bangers', sans-serif;
                font-size: clamp(1.2rem, 2.5vw, 1.7rem);
                letter-spacing: 2px;

                text-decoration: none;
                cursor: pointer;

                transition:
                    transform 0.2s ease,
                    background 0.2s ease,
                    box-shadow 0.2s ease;
            }

            .errorRestart:hover {
                background: #FFE27D;
                transform: translateY(-3px);

                box-shadow:
                    0 9px 0 #E29165,
                    4px 12px 0 #101820;
            }

            .errorRestart:active {
                transform: translateY(5px);

                box-shadow:
                    0 1px 0 #E29165,
                    2px 3px 0 #101820;
            }

            .errorRestart svg {
                width: 25px;
                height: 25px;
                flex-shrink: 0;
            }

            .errorGithub {
                display: inline-flex;
                justify-content: center;
                align-items: center;

                gap: 7px;
                margin-top: 8px;

                color: #4ED8D8;

                font-family: 'Bangers', sans-serif;
                font-size: 1.1rem;
                letter-spacing: 1px;

                text-underline-offset: 4px;

                transition: color 0.2s ease;
            }

            .errorGithub:hover {
                color: #F6D25F;
            }

            .errorGithub svg {
                width: 18px;
                height: 18px;
            }

            .errorRestart:focus-visible,
            .errorGithub:focus-visible {
                outline: 3px solid #F4F2E6;
                outline-offset: 5px;
            }

            @media (max-height: 650px) and (min-width: 601px) {
                body.errorState {
                    padding: 16px;
                }

                .errorPage {
                    gap: 16px;
                }

                .errorPanel {
                    padding: 20px;
                    gap: 8px;
                }

                .errorIllustration {
                    max-height: 25vh;
                }

                .errorHeading {
                    font-size: 2.5rem;
                }
            }

            @media (max-width: 600px) {
                body.errorState {
                    padding: 16px;
                }

                .errorPage {
                    gap: 22px;
                }

                .errorBrand {
                    gap: 8px;
                }

                .errorBrand h1 {
                    font-size: clamp(1.2rem, 5vw, 1.8rem);
                }

                .errorLogo {
                    width: 50px;
                }

                .errorPanel {
                    border-width: 3px;
                    border-radius: 18px;
                    padding: 28px 16px 20px;
                }

                .errorBadge {
                    right: 12px;
                    font-size: 1rem;
                }

                .errorHeading {
                    font-size: clamp(1.8rem, 7vw, 2.8rem);
                }

                .errorIllustration {
                    width: min(90%, 260px);
                    max-height: 30vh;
                }

                .errorMessage {
                    font-size: 1rem;
                }

                .errorRestart {
                    min-height: 48px;
                }
            }

            @media (prefers-reduced-motion: reduce) {
                .errorRestart,
                .errorGithub {
                    transition: none;
                }
            }
        </style>

        <main class="errorPage">

            <header class="errorBrand">

                <img
                    src="assets/logo.png"
                    class="errorLogo"
                    alt="Showdown logo"
                >

                <div>

                    <h1>
                        <span class="errorRock">ROCK</span>
                        <span class="errorPaper">PAPER</span>
                        <span class="errorScissors">SCISSORS</span>
                    </h1>

                    <p class="errorSubtitle">
                        SHOWDOWN
                    </p>

                </div>

            </header>

            <section
                class="errorPanel"
                aria-labelledby="errorHeading"
            >

                <span class="errorBadge">
                    GAME ERROR
                </span>

                <h2
                    class="errorHeading"
                    id="errorHeading"
                    tabindex="-1"
                >
                    PAUSED BY A <span>GLITCH!</span>
                </h2>

                <img
                    src="assets/errorMonitor.png"
                    class="errorIllustration"
                    alt="A malfunctioning arcade monitor"
                >

                <p class="errorMessage">
                    Something unexpected happened.<br>
                    Let's get you back in the game.
                </p>

                <a
                    class="errorRestart"
                    href="./index.html"
                >

                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M20 7v5h-5"/>
                        <path d="M4 17v-5h5"/>
                        <path d="M6 8a7 7 0 0 1 12-2l2 6"/>
                        <path d="M18 16a7 7 0 0 1-12 2l-2-6"/>
                    </svg>

                    START OVER

                </a>

                <a
                    class="errorGithub"
                    href="https://github.com/Eiladri/Rock-Paper-Scissors-Showdown/issues"
                    target="_blank"
                    rel="noopener noreferrer"
                >

                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <circle cx="12" cy="12" r="9"/>
                        <path d="M12 7v6"/>
                        <circle cx="12" cy="16.5" r="0.5"/>
                    </svg>

                    REPORT AN ISSUE

                </a>

            </section>

        </main>
    `;

    document.getElementById("errorHeading").focus();
}

window.addEventListener("error", (event) => {
    showErrorPage(event.error || event.message);
});

window.addEventListener("unhandledrejection", (event) => {
    showErrorPage(event.reason);
});
