
/* =========================================
   MYSTERION - PUZZLE LIBRARY
   Filters, Progress & Completion Status
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // -------------------------------------
    // 1. GET HTML ELEMENTS
    // -------------------------------------

    const puzzleCards = document.querySelectorAll(".puzzle-card");

    const difficultyFilter = document.getElementById("difficulty-filter");
    const categoryFilter = document.getElementById("category-filter");
    const statusFilter = document.getElementById("status-filter");

    const completedCount = document.getElementById("completed-count");
    const totalXP = document.getElementById("total-xp");
    const availableCount = document.getElementById("available-count");

    const xpProgressText = document.getElementById("xp-progress-text");
    const xpProgressBar = document.getElementById("xp-progress-bar");

    const emptyState = document.getElementById("empty-state");


    // -------------------------------------
    // 2. READ SAVED PROGRESS
    // -------------------------------------

    function getCompletedPuzzles() {

        try {

            const savedData = JSON.parse(
                localStorage.getItem("mysterionCompletedPuzzles")
            );

            return Array.isArray(savedData) ? savedData : [];

        } catch (error) {

            console.error("Could not read saved progress:", error);

            return [];
        }
    }

    const completedPuzzles = getCompletedPuzzles();

    const completedIDs = completedPuzzles.map(
        puzzle => puzzle.id
    );


    // -------------------------------------
    // 3. NORMALIZE TEXT
    // -------------------------------------

    function normalize(value) {

        return String(value || "")
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]/g, "");
    }


    // -------------------------------------
    // 4. GET CATEGORY VALUE
    // -------------------------------------

    function getCategoryValue(category) {

        const value = normalize(category);

        if (value.includes("cryptography")) {
            return "cryptography";
        }

        if (value.includes("logic")) {
            return "logic";
        }

        if (value.includes("evidence")) {
            return "evidence";
        }

        if (value.includes("detective")) {
            return "detective";
        }

        if (value.includes("escape")) {
            return "escape";
        }

        return value;
    }


    // -------------------------------------
    // 5. UPDATE PUZZLE CARDS
    // -------------------------------------

    puzzleCards.forEach(card => {

        const puzzleID = card.dataset.id;

        const puzzle = window.puzzlesData
            ? window.puzzlesData[puzzleID]
            : null;

        if (!puzzle) {

            console.warn("Puzzle data not found:", puzzleID);

            return;
        }

        const isCompleted = completedIDs.includes(puzzleID);

        // Difficulty

        const difficultyElement = card.querySelector(".difficulty");

        card.dataset.difficulty = normalize(
            difficultyElement
                ? difficultyElement.textContent
                : puzzle.difficulty
        );

        // Category

        const categoryElement = card.querySelector(".card-category");

        card.dataset.category = getCategoryValue(
            categoryElement
                ? categoryElement.textContent
                : puzzle.category
        );

        // Status

        card.dataset.status = isCompleted
            ? "completed"
            : "new";


        // Completion badge

        let badge = card.querySelector(".completion-badge");

        if (isCompleted) {

            card.classList.add("is-completed");

            if (!badge) {

                badge = document.createElement("span");

                badge.className = "completion-badge";
                badge.textContent = "COMPLETED";

                const imageArea = card.querySelector(".card-image");

                if (imageArea) {
                    imageArea.appendChild(badge);
                }
            }

        } else {

            card.classList.remove("is-completed");

            if (badge) {
                badge.remove();
            }
        }

    });


    // -------------------------------------
    // 6. FILTER PUZZLES
    // -------------------------------------

    function filterPuzzles() {

        const selectedDifficulty = normalize(
            difficultyFilter ? difficultyFilter.value : "all"
        );

        const selectedCategory = normalize(
            categoryFilter ? categoryFilter.value : "all"
        );

        const selectedStatus = normalize(
            statusFilter ? statusFilter.value : "all"
        );

        let visibleCount = 0;

        puzzleCards.forEach(card => {

            const difficulty = card.dataset.difficulty;
            const category = card.dataset.category;
            const status = card.dataset.status;

            // Difficulty condition

            const difficultyMatch =
                selectedDifficulty === "all" ||
                difficulty === selectedDifficulty;

            // Category condition

            const categoryMatch =
                selectedCategory === "all" ||
                category === selectedCategory;

            // Status condition

            const statusMatch =
                selectedStatus === "all" ||
                status === selectedStatus;

            // Final result

            const shouldShow =
                difficultyMatch &&
                categoryMatch &&
                statusMatch;

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleCount++;
            }

        });


        // Empty state

        if (emptyState) {

            emptyState.hidden = visibleCount !== 0;
        }

    }


    // -------------------------------------
    // 7. FILTER EVENTS
    // -------------------------------------

    if (difficultyFilter) {

        difficultyFilter.addEventListener(
            "change",
            filterPuzzles
        );
    }

    if (categoryFilter) {

        categoryFilter.addEventListener(
            "change",
            filterPuzzles
        );
    }

    if (statusFilter) {

        statusFilter.addEventListener(
            "change",
            filterPuzzles
        );
    }


    // -------------------------------------
    // 8. UPDATE PROGRESS STATISTICS
    // -------------------------------------

    function updateStatistics() {

        const completed = completedPuzzles.length;

        const earnedXP = completedPuzzles.reduce(
            function (total, puzzle) {

                return total + (Number(puzzle.xp) || 0);

            },
            0
        );

        const totalPuzzles = puzzleCards.length;

        const available = Math.max(
            0,
            totalPuzzles - completed
        );

        // Total XP available from all six puzzles

        const maximumXP = 1450;

        const progressPercentage = Math.min(
            100,
            (earnedXP / maximumXP) * 100
        );


        // Completed count

        if (completedCount) {

            completedCount.textContent = completed;
        }


        // Total XP

        if (totalXP) {

            totalXP.textContent = earnedXP.toLocaleString();
        }


        // Available challenges

        if (availableCount) {

            availableCount.textContent = available;
        }


        // XP progress text

        if (xpProgressText) {

            xpProgressText.textContent =
                `${earnedXP.toLocaleString()} / ${maximumXP} XP`;
        }


        // XP progress bar

        if (xpProgressBar) {

            xpProgressBar.style.width =
                `${progressPercentage}%`;
        }

    }


    // -------------------------------------
    // 9. INITIALIZE LIBRARY
    // -------------------------------------

    updateStatistics();

    filterPuzzles();


    // -------------------------------------
    // 10. DEBUG INFORMATION
    // -------------------------------------

    console.log("MYSTERION Puzzle Library Loaded");

    console.log("Total puzzles:", puzzleCards.length);

    console.log("Completed puzzles:", completedIDs);

});
