
/* =========================================
   MYSTERION — PUZZLE ENGINE
   File: js/puzzle-engine.js
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. GET PUZZLE ID FROM URL
    // =====================================

    const urlParams = new URLSearchParams(window.location.search);

    const puzzleId = urlParams.get("id") || "silent-letter";

    const puzzle = puzzlesData[puzzleId];


    // =====================================
    // 2. CHECK IF PUZZLE EXISTS
    // =====================================

    if (!puzzle) {

        document.querySelector("main").innerHTML = `
            <section class="challenge-hero">
                <div class="challenge-hero-content">
                    <span class="challenge-category">
                        FILE NOT FOUND
                    </span>

                    <h1>UNKNOWN CHALLENGE</h1>

                    <p>
                        The requested puzzle file does not exist.
                        Return to the Puzzle Room and select another challenge.
                    </p>

                    <div class="challenge-meta">
                        <a href="puzzles.html">BACK TO PUZZLE ROOM →</a>
                    </div>
                </div>
            </section>
        `;

        return;
    }


    // =====================================
    // 3. GET HTML ELEMENTS
    // =====================================

    const elements = {

        number: document.getElementById("puzzle-number"),

        title: document.getElementById("puzzle-title"),

        category: document.getElementById("puzzle-category"),

        subtitle: document.getElementById("puzzle-subtitle"),

        difficulty: document.getElementById("puzzle-difficulty"),

        xp: document.getElementById("puzzle-xp"),

        estimatedTime: document.getElementById("puzzle-estimated-time"),

        story: document.getElementById("puzzle-story"),

        heroImage: document.getElementById("puzzle-hero-image"),

        evidenceContainer: document.getElementById("evidence-container"),

        question: document.getElementById("puzzle-question"),

        answerForm: document.getElementById("answer-form"),

        answerInput: document.getElementById("puzzle-answer"),

        answerFeedback: document.getElementById("answer-feedback"),

        hintButton: document.getElementById("hint-button"),

        hintContent: document.getElementById("hint-content"),

        completionMessage: document.getElementById("completion-message"),

        earnedXP: document.getElementById("earned-xp"),

        sidebarNumber: document.getElementById("sidebar-file-number"),

        sidebarCategory: document.getElementById("sidebar-category"),

        sidebarDifficulty: document.getElementById("sidebar-difficulty"),

        sidebarXP: document.getElementById("sidebar-xp"),

        progressFill: document.getElementById("session-progress-fill"),

        progressText: document.getElementById("session-progress-text"),

        hintsUsed: document.getElementById("hints-used")

    };


    // =====================================
    // 4. SESSION VARIABLES
    // =====================================

    let currentHint = 0;

    let hintsCount = 0;

    let isCompleted = false;

    let hasAttemptedAnswer = false;

    const hintPenalty = 0.10;


    // =====================================
    // 5. UPDATE PAGE TITLE
    // =====================================

    document.title = `MYSTERION | ${puzzle.title}`;


    // =====================================
    // 6. LOAD PUZZLE INFORMATION
    // =====================================

    function loadPuzzleInformation() {

        elements.number.textContent = puzzle.number;

        elements.title.textContent = puzzle.title;

        elements.category.textContent = puzzle.category.toUpperCase();

        elements.subtitle.textContent = puzzle.subtitle;

        elements.difficulty.textContent = puzzle.difficulty.toUpperCase();

        elements.xp.textContent = `${puzzle.xp} XP`;

        elements.estimatedTime.textContent = puzzle.estimatedTime;

        elements.story.textContent = puzzle.story.trim();

        elements.question.textContent = puzzle.question;


        // Sidebar information

        elements.sidebarNumber.textContent = puzzle.number;

        elements.sidebarCategory.textContent = puzzle.category;

        elements.sidebarDifficulty.textContent = puzzle.difficulty;

        elements.sidebarXP.textContent = `${puzzle.xp} XP`;


        // Hero image

        elements.heroImage.src = puzzle.heroImage;

        elements.heroImage.alt = `${puzzle.title} investigation scene`;


        // Progress

        updateProgress(10);

    }


    // =====================================
    // 7. LOAD EVIDENCE CARDS
    // =====================================

    function loadEvidence() {

        elements.evidenceContainer.innerHTML = "";

        puzzle.evidence.forEach(function (item, index) {

            const evidenceCard = document.createElement("div");

            evidenceCard.className = "evidence-card";

            const label = document.createElement("div");

            label.className = "evidence-label";

            label.textContent = item.title;

            const content = document.createElement("div");

            content.className = "evidence-content";

            content.textContent = item.text.trim();

            evidenceCard.appendChild(label);

            evidenceCard.appendChild(content);


            // Add evidence image

            if (item.image) {

                const imageGrid = document.createElement("div");

                imageGrid.className = "evidence-image-grid";

                const figure = document.createElement("figure");

                figure.className = "evidence-visual";

                const image = document.createElement("img");

                image.src = item.image;

                image.alt = item.caption || item.title;

                image.loading = "lazy";

                const caption = document.createElement("figcaption");

                caption.textContent = item.caption || `EVIDENCE ${index + 1}`;

                figure.appendChild(image);

                figure.appendChild(caption);

                imageGrid.appendChild(figure);

                evidenceCard.appendChild(imageGrid);

            }

            elements.evidenceContainer.appendChild(evidenceCard);

        });

    }


    // =====================================
    // 8. UPDATE PROGRESS BAR
    // =====================================

    function updateProgress(value) {

        elements.progressFill.style.width = `${value}%`;

        elements.progressText.textContent = `${value}% COMPLETED`;

    }


    // =====================================
    // 9. NORMALIZE ANSWERS
    // =====================================

    function normalizeAnswer(value) {

        return value
            .trim()
            .toUpperCase()
            .replace(/\s+/g, " ");

    }


    // =====================================
    // 10. CHECK ANSWER
    // =====================================

    elements.answerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (isCompleted) {
            return;
        }

        const userAnswer = normalizeAnswer(elements.answerInput.value);

        const correctAnswer = normalizeAnswer(puzzle.answer);

        hasAttemptedAnswer = true;

        if (userAnswer === correctAnswer) {

            completePuzzle();

        } else {

            elements.answerFeedback.textContent =
                "INCORRECT ANSWER. EXAMINE THE EVIDENCE AGAIN.";

            elements.answerFeedback.style.color = "#d05c68";

            updateProgress(65);

            elements.answerInput.value = "";

            elements.answerInput.focus();

        }

    });


    // =====================================
    // 11. COMPLETE PUZZLE
    // =====================================

    function completePuzzle() {

        isCompleted = true;

        // Calculate XP after hint penalties

        const penalty = Math.min(hintsCount * hintPenalty, 0.30);

        const finalXP = Math.round(puzzle.xp * (1 - penalty));

        // Update completion section

        elements.completionMessage.hidden = false;

        elements.earnedXP.textContent = `+${finalXP} XP`;

        elements.answerFeedback.textContent =
            "ACCESS GRANTED. CHALLENGE COMPLETED.";

        elements.answerFeedback.style.color = "#ead19a";

        // Update progress

        updateProgress(100);

        // Disable answer form

        elements.answerInput.disabled = true;

        elements.answerForm.querySelector("button").disabled = true;

        // Disable hint button

        elements.hintButton.disabled = true;

        elements.hintButton.textContent = "CHALLENGE COMPLETED";

        // Save completion locally

        savePuzzleCompletion(finalXP);

        // Scroll to completion message

        elements.completionMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }


    // =====================================
    // 12. SAVE COMPLETED PUZZLE
    // =====================================

    function savePuzzleCompletion(finalXP) {

        let completedPuzzles = [];

        try {

            completedPuzzles = JSON.parse(
                localStorage.getItem("mysterionCompletedPuzzles")
            ) || [];

        } catch (error) {

            completedPuzzles = [];

        }

        const existingPuzzle = completedPuzzles.find(function (item) {

            return item.id === puzzle.id;

        });

        if (!existingPuzzle) {

            completedPuzzles.push({

                id: puzzle.id,

                title: puzzle.title,

                xp: finalXP,

                completedAt: new Date().toISOString()

            });

            localStorage.setItem(
                "mysterionCompletedPuzzles",
                JSON.stringify(completedPuzzles)
            );

        }

    }


    // =====================================
    // 13. REVEAL HINTS
    // =====================================

    elements.hintButton.addEventListener("click", function () {

        if (isCompleted) {
            return;
        }

        if (currentHint < puzzle.hints.length) {

            const hint = puzzle.hints[currentHint];

            const hintMessage = document.createElement("p");

            hintMessage.textContent =
                `HINT ${currentHint + 1}: ${hint}`;

            elements.hintContent.appendChild(hintMessage);

            elements.hintContent.hidden = false;

            currentHint++;

            hintsCount++;

            elements.hintsUsed.textContent = hintsCount;

            elements.hintButton.textContent =
                currentHint < puzzle.hints.length
                    ? "REVEAL NEXT HINT"
                    : "ALL HINTS REVEALED";

            if (currentHint >= puzzle.hints.length) {

                elements.hintButton.disabled = true;

            }

            updateProgress(35);

        }

    });


    // =====================================
    // 14. SHOW IMAGE FALLBACK
    // =====================================

    elements.heroImage.addEventListener("error", function () {

        elements.heroImage.style.display = "none";

    });


    // =====================================
    // 15. INITIALIZE PUZZLE
    // =====================================

    loadPuzzleInformation();

    loadEvidence();

});
