
/* =========================================
   MYSTERION — PUZZLE LIBRARY
   File: js/puzzles-library.js
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. GET HTML ELEMENTS
    // =====================================

    const difficultyFilter =
        document.getElementById("difficulty-filter");

    const categoryFilter =
        document.getElementById("category-filter");

    const statusFilter =
        document.getElementById("status-filter");

    const puzzleCards =
        document.querySelectorAll(".puzzle-card");

    const completedCount =
        document.getElementById("completed-count");

    const totalXP =
        document.getElementById("total-xp");

    const availableCount =
        document.getElementById("available-count");

    const progressText =
        document.getElementById("xp-progress-text");

    const progressBar =
        document.getElementById("xp-progress-bar");

    const emptyState =
        document.getElementById("empty-state");

    const libraryCount =
        document.querySelector(".library-count strong");


    // =====================================
    // 2. PUZZLE INFORMATION
    // =====================================

    const totalChallenges = puzzleCards.length;

    const maximumXP = Object.values(puzzlesData).reduce(
        function (sum, puzzle) {
            return sum + puzzle.xp;
        },
        0
    );


    // =====================================
    // 3. READ COMPLETED PUZZLES
    // =====================================

    function getCompletedPuzzles() {

        try {

            const savedData = localStorage.getItem(
                "mysterionCompletedPuzzles"
            );

            const parsedData = savedData
                ? JSON.parse(savedData)
                : [];

            return Array.isArray(parsedData) ? parsedData : [];

        } catch (error) {

            console.error("Could not read saved puzzle progress:", error);

            return [];

        }

    }


    // =====================================
    // 4. GET COMPLETED PUZZLE IDS
    // =====================================

    function getCompletedIds(completedPuzzles) {

        return new Set(
            completedPuzzles.map(function (puzzle) {
                return puzzle.id;
            })
        );

    }


    // =====================================
    // 5. UPDATE INVESTIGATOR STATUS
    // =====================================

    function updateInvestigatorStatus() {

        const completedPuzzles = getCompletedPuzzles();

        const completedIds = getCompletedIds(completedPuzzles);

        // Count only puzzles that exist in the current database.

        const validCompleted = completedPuzzles.filter(
            function (savedPuzzle) {
                return puzzlesData[savedPuzzle.id];
            }
        );

        const completedTotal = completedIds.size;

        // Calculate XP without counting duplicate records.

        const earnedXP = validCompleted.reduce(
            function (sum, savedPuzzle) {
                return sum + (Number(savedPuzzle.xp) || 0);
            },
            0
        );

        // Update statistics.

        completedCount.textContent = completedTotal;

        totalXP.textContent = earnedXP;

        availableCount.textContent = totalChallenges;

        // Update XP progress.

        progressText.textContent =
            `${earnedXP} / ${maximumXP} XP`;

        const progressPercentage = maximumXP > 0
            ? Math.min((earnedXP / maximumXP) * 100, 100)
            : 0;

        progressBar.style.width =
            `${progressPercentage}%`;

        // Update library file count.

        libraryCount.textContent =
            String(totalChallenges).padStart(2, "0");

        // Update card completion states.

        puzzleCards.forEach(function (card) {

            const puzzleId = card.dataset.id;

            const isCompleted = completedIds.has(puzzleId);

            card.dataset.status = isCompleted
                ? "completed"
                : "new";

            card.classList.toggle(
                "completed",
                isCompleted
            );

            const cardLink = card.querySelector(".card-footer a");

            if (cardLink) {

                cardLink.textContent = isCompleted
                    ? "REPLAY FILE →"
                    : "OPEN FILE →";

            }

            // Add a visible completion label.

            let statusLabel = card.querySelector(".completion-label");

            if (isCompleted && !statusLabel) {

                statusLabel = document.createElement("span");

                statusLabel.className = "completion-label";

                statusLabel.textContent = "COMPLETED";

                statusLabel.style.position = "absolute";
                statusLabel.style.top = "45px";
                statusLabel.style.left = "15px";
                statusLabel.style.zIndex = "3";
                statusLabel.style.padding = "6px 10px";
                statusLabel.style.background = "#c6a15b";
                statusLabel.style.color = "#111014";
                statusLabel.style.fontSize = "10px";
                statusLabel.style.fontWeight = "700";
                statusLabel.style.letterSpacing = "1px";

                const imageArea = card.querySelector(".card-image");

                imageArea.style.position = "relative";

                imageArea.appendChild(statusLabel);

            }

            if (!isCompleted && statusLabel) {

                statusLabel.remove();

            }

        });

        // Refresh filters after progress changes.

        applyFilters();

    }


    // =====================================
    // 6. APPLY FILTERS
    // =====================================

    function applyFilters() {

        const selectedDifficulty =
            difficultyFilter.value;

        const selectedCategory =
            categoryFilter.value;

        const selectedStatus =
            statusFilter.value;

        const completedIds = getCompletedIds(
            getCompletedPuzzles()
        );

        let visibleCount = 0;

        puzzleCards.forEach(function (card) {

            const puzzleId = card.dataset.id;

            const puzzle = puzzlesData[puzzleId];

            if (!puzzle) {

                card.style.display = "none";

                return;

            }

            // Check difficulty.

            const matchesDifficulty =
                selectedDifficulty === "all" ||
                puzzle.difficulty.toLowerCase() === selectedDifficulty;

            // Match categories.

            const categoryMap = {
                "cryptography": "cryptography",
                "logic": "logic",
                "evidence": "hidden evidence",
                "detective": "detective",
                "escape": "escape challenge"
            };

            const puzzleCategory =
                puzzle.category.toLowerCase();

            const matchesCategory =
                selectedCategory === "all" ||
                puzzleCategory === categoryMap[selectedCategory];

            // Check completion status.

            const isCompleted =
                completedIds.has(puzzleId);

            const matchesStatus =
                selectedStatus === "all" ||
                (selectedStatus === "completed" && isCompleted) ||
                (selectedStatus === "new" && !isCompleted);

            // Display matching cards.

            const shouldDisplay =
                matchesDifficulty &&
                matchesCategory &&
                matchesStatus;

            card.style.display = shouldDisplay
                ? ""
                : "none";

            if (shouldDisplay) {

                visibleCount++;

            }

        });

        // Show empty state when no cards match.

        emptyState.hidden = visibleCount !== 0;

    }


    // =====================================
    // 7. FILTER EVENTS
    // =====================================

    difficultyFilter.addEventListener(
        "change",
        applyFilters
    );

    categoryFilter.addEventListener(
        "change",
        applyFilters
    );

    statusFilter.addEventListener(
        "change",
        applyFilters
    );


    // =====================================
    // 8. INITIALIZE LIBRARY
    // =====================================

    updateInvestigatorStatus();

});
