
/* =========================================
   MYSTERION
   INVESTIGATION BOARD SYSTEM
   File: js/investigation-board.js
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 01. HTML ELEMENTS
    // =====================================

    const board = document.getElementById("evidence-board");
    const emptyState = document.getElementById("board-empty-state");

    const addEvidenceBtn = document.getElementById("add-evidence-btn");
    const emptyAddBtn = document.getElementById("empty-add-btn");
    const addNoteBtn = document.getElementById("add-note-btn");

    const evidenceModal = document.getElementById("evidence-modal");
    const noteModal = document.getElementById("note-modal");

    const closeEvidenceModal = document.getElementById("close-evidence-modal");
    const closeNoteModal = document.getElementById("close-note-modal");

    const cancelEvidenceBtn = document.getElementById("cancel-evidence-btn");
    const cancelNoteBtn = document.getElementById("cancel-note-btn");

    const evidenceForm = document.getElementById("evidence-form");
    const noteForm = document.getElementById("note-form");

    const evidenceTitle = document.getElementById("evidence-title");
    const evidenceType = document.getElementById("evidence-type");
    const evidenceDescription = document.getElementById("evidence-description");
    const evidenceImage = document.getElementById("evidence-image");

    const imagePreview = document.getElementById("image-preview");

    const noteTitle = document.getElementById("note-title");
    const noteContent = document.getElementById("note-content");

    const evidenceCount = document.getElementById("evidence-count");
    const notesCount = document.getElementById("notes-count");
    const connectionsCount = document.getElementById("connections-count");

    const investigationSelect = document.getElementById("case-select");
    const newInvestigationBtn = document.getElementById("new-investigation-btn");
    const deleteInvestigationBtn = document.getElementById("delete-investigation-btn");
    const currentInvestigationName = document.getElementById("current-investigation-name");

    const connectBtn = document.getElementById("connect-btn");
    const clearSelectionBtn = document.getElementById("clear-selection-btn");


    // =====================================
    // 02. SETTINGS
    // =====================================

    const STORAGE_KEY = "mysterionInvestigationBoards";

    const MAX_IMAGE_SIZE = 1024 * 1024;

    const CARD_WIDTH = 260;
    const CARD_GAP = 25;
    const CARD_HEIGHT = 280;

    const DEFAULT_ID = "default-investigation";
    const DEFAULT_NAME = "My First Investigation";


    // =====================================
    // 03. APPLICATION STATE
    // =====================================

    let investigations = loadInvestigations();

    let currentID = DEFAULT_ID;

    let currentData = null;

    let selectedFile = null;

    let connectMode = false;

    let selectedCards = [];

    let activePointerCard = null;


    // =====================================
    // 04. SVG CONNECTION LAYER
    // =====================================

    const SVG_NS = "http://www.w3.org/2000/svg";

    const connectionLayer = document.createElementNS(
        SVG_NS,
        "svg"
    );

    connectionLayer.classList.add("connection-layer");

    connectionLayer.setAttribute("width", "100%");
    connectionLayer.setAttribute("height", "100%");
    connectionLayer.setAttribute("aria-label", "Evidence connections");

    board.prepend(connectionLayer);


    // =====================================
    // 05. LOAD INVESTIGATIONS
    // =====================================

    function loadInvestigations() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            );

            if (
                saved &&
                typeof saved === "object" &&
                !Array.isArray(saved)
            ) {

                return saved;

            }

        } catch (error) {

            console.error("Loading error:", error);

        }

        return {};

    }


    // =====================================
    // 06. CREATE INVESTIGATION DATA
    // =====================================

    function createInvestigationData(name) {

        return {

            id: createID(),

            name: name,

            evidence: [],

            notes: [],

            connections: [],

            createdAt: new Date().toLocaleDateString()

        };

    }


    // =====================================
    // 07. INITIALIZE DEFAULT INVESTIGATION
    // =====================================

    function initializeInvestigations() {

        if (!investigations[DEFAULT_ID]) {

            investigations[DEFAULT_ID] = {

                id: DEFAULT_ID,

                name: DEFAULT_NAME,

                evidence: [],

                notes: [],

                connections: [],

                createdAt: new Date().toLocaleDateString()

            };

        }

        currentID = DEFAULT_ID;

        currentData = getCurrentInvestigation();

        saveData();

    }


    // =====================================
    // 08. GET CURRENT INVESTIGATION
    // =====================================

    function getCurrentInvestigation() {

        if (!investigations[currentID]) {

            investigations[currentID] = createInvestigationData(
                DEFAULT_NAME
            );

        }

        const data = investigations[currentID];

        if (!Array.isArray(data.evidence)) {
            data.evidence = [];
        }

        if (!Array.isArray(data.notes)) {
            data.notes = [];
        }

        if (!Array.isArray(data.connections)) {
            data.connections = [];
        }

        if (!data.name) {
            data.name = DEFAULT_NAME;
        }

        return data;

    }


    // =====================================
    // 09. SAVE DATA
    // =====================================

    function saveData() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(investigations)
            );

            return true;

        } catch (error) {

            console.error("Saving error:", error);

            alert(
                "Unable to save your investigation. Browser storage may be full. Try smaller images."
            );

            return false;

        }

    }


    // =====================================
    // 10. UNIQUE ID
    // =====================================

    function createID() {

        return Date.now().toString(36) +
            Math.random().toString(36).slice(2, 9);

    }


    // =====================================
    // 11. INVESTIGATION MANAGER
    // =====================================

    function renderInvestigationList() {

        investigationSelect.replaceChildren();

        Object.keys(investigations).forEach(function (id) {

            const investigation = investigations[id];

            // Show only investigations created by this system.
            // Legacy archive entries remain untouched in storage.
            if (
                id !== DEFAULT_ID &&
                !investigation.id
            ) {
                return;
            }

            const option = document.createElement("option");

            option.value = id;

            option.textContent = investigation.name;

            investigationSelect.appendChild(option);

        });

        investigationSelect.value = currentID;

        if (investigationSelect.value !== currentID) {

            investigationSelect.value = DEFAULT_ID;

            currentID = DEFAULT_ID;

            currentData = getCurrentInvestigation();

        }

        updateInvestigationHeading();

    }


    function updateInvestigationHeading() {

        currentInvestigationName.textContent =
            currentData.name.toUpperCase();

    }


    // =====================================
    // 12. CREATE NEW INVESTIGATION
    // =====================================

    newInvestigationBtn.addEventListener("click", function () {

        const name = prompt(
            "Enter a name for your new investigation:"
        );

        if (name === null) {
            return;
        }

        const cleanName = name.trim();

        if (!cleanName) {

            alert("Please enter an investigation name.");

            return;

        }

        if (cleanName.length > 60) {

            alert("Investigation name must not exceed 60 characters.");

            return;

        }

        const duplicate = Object.values(investigations).some(
            function (investigation) {

                return investigation.name &&
                    investigation.name.toLowerCase() === cleanName.toLowerCase();

            }
        );

        if (duplicate) {

            alert("An investigation with this name already exists.");

            return;

        }

        const id = createID();

        investigations[id] = createInvestigationData(cleanName);

        const previousID = currentID;

        currentID = id;

        currentData = getCurrentInvestigation();

        if (!saveData()) {

            delete investigations[id];

            currentID = previousID;

            currentData = getCurrentInvestigation();

            return;

        }

        selectedCards = [];

        exitConnectionMode();

        renderInvestigationList();

        renderBoard();

    });


    // =====================================
    // 13. SWITCH INVESTIGATION
    // =====================================

    investigationSelect.addEventListener("change", function () {

        const selectedID = this.value;

        if (!investigations[selectedID]) {
            return;
        }

        currentID = selectedID;

        currentData = getCurrentInvestigation();

        selectedCards = [];

        exitConnectionMode();

        renderInvestigationList();

        renderBoard();

    });


    // =====================================
    // 14. DELETE INVESTIGATION
    // =====================================

    deleteInvestigationBtn.addEventListener("click", function () {

        if (currentID === DEFAULT_ID) {

            alert(
                "The default investigation cannot be deleted."
            );

            return;

        }

        const confirmed = confirm(
            'Delete "' + currentData.name +
            '" and all its evidence, notes, and connections?'
        );

        if (!confirmed) {
            return;
        }

        const deletedID = currentID;

        delete investigations[deletedID];

        currentID = DEFAULT_ID;

        currentData = getCurrentInvestigation();

        selectedCards = [];

        exitConnectionMode();

        if (!saveData()) {

            alert("Unable to complete deletion.");

            return;

        }

        renderInvestigationList();

        renderBoard();

    });


    // =====================================
    // 15. MODAL SYSTEM
    // =====================================

    function openModal(modal) {

        modal.hidden = false;

    }


    function closeModal(modal) {

        modal.hidden = true;

    }


    addEvidenceBtn.addEventListener("click", function () {

        openModal(evidenceModal);

    });


    emptyAddBtn.addEventListener("click", function () {

        openModal(evidenceModal);

    });


    addNoteBtn.addEventListener("click", function () {

        openModal(noteModal);

    });


    closeEvidenceModal.addEventListener("click", function () {

        closeModal(evidenceModal);

    });


    closeNoteModal.addEventListener("click", function () {

        closeModal(noteModal);

    });


    cancelEvidenceBtn.addEventListener("click", function () {

        closeModal(evidenceModal);

    });


    cancelNoteBtn.addEventListener("click", function () {

        closeModal(noteModal);

    });


    [evidenceModal, noteModal].forEach(function (modal) {

        modal.addEventListener("click", function (event) {

            if (event.target === modal) {

                closeModal(modal);

            }

        });

    });


    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeModal(evidenceModal);

            closeModal(noteModal);

            if (connectMode) {
                exitConnectionMode();
            }

        }

    });


    // =====================================
    // 16. IMAGE PREVIEW
    // =====================================

    evidenceImage.addEventListener("change", function () {

        const file = this.files[0];

        selectedFile = null;

        imagePreview.replaceChildren();

        if (!file) {

            imagePreview.textContent = "IMAGE PREVIEW";

            return;

        }

        if (!file.type.startsWith("image/")) {

            alert("Please select a valid image.");

            this.value = "";

            imagePreview.textContent = "IMAGE PREVIEW";

            return;

        }

        if (file.size > MAX_IMAGE_SIZE) {

            alert("Image size must not exceed 1 MB.");

            this.value = "";

            imagePreview.textContent = "IMAGE PREVIEW";

            return;

        }

        const reader = new FileReader();

        reader.onload = function (event) {

            selectedFile = event.target.result;

            const image = document.createElement("img");

            image.src = selectedFile;

            image.alt = "Evidence preview";

            imagePreview.replaceChildren(image);

        };

        reader.onerror = function () {

            alert("Unable to read this image.");

        };

        reader.readAsDataURL(file);

    });


    // =====================================
    // 17. GET NEXT CARD POSITION
    // =====================================

    function getNextPosition() {

        const total =
            currentData.evidence.length +
            currentData.notes.length;

        const boardWidth = board.clientWidth || 900;

        const columns = Math.max(
            1,
            Math.floor(
                (boardWidth - 40) /
                (CARD_WIDTH + CARD_GAP)
            )
        );

        const column = total % columns;

        const row = Math.floor(total / columns);

        return {

            x: 20 + column * (CARD_WIDTH + CARD_GAP),

            y: 20 + row * CARD_HEIGHT

        };

    }


    // =====================================
    // 18. ADD EVIDENCE
    // =====================================

    evidenceForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const title = evidenceTitle.value.trim();

        const type = evidenceType.value;

        const description = evidenceDescription.value.trim();

        if (!title || !type) {

            alert("Please complete the required fields.");

            return;

        }

        const position = getNextPosition();

        const evidence = {

            id: createID(),

            title: title,

            type: type,

            description: description,

            image: selectedFile,

            date: new Date().toLocaleDateString(),

            x: position.x,

            y: position.y

        };

        currentData.evidence.push(evidence);

        if (!saveData()) {

            currentData.evidence.pop();

            return;

        }

        renderBoard();

        evidenceForm.reset();

        selectedFile = null;

        imagePreview.textContent = "IMAGE PREVIEW";

        closeModal(evidenceModal);

    });


    // =====================================
    // 19. ADD NOTE
    // =====================================

    noteForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const title = noteTitle.value.trim();

        const content = noteContent.value.trim();

        if (!title || !content) {

            alert("Please complete the note.");

            return;

        }

        const position = getNextPosition();

        const note = {

            id: createID(),

            title: title,

            content: content,

            date: new Date().toLocaleDateString(),

            x: position.x,

            y: position.y

        };

        currentData.notes.push(note);

        if (!saveData()) {

            currentData.notes.pop();

            return;

        }

        renderBoard();

        noteForm.reset();

        closeModal(noteModal);

    });


    // =====================================
    // 20. GET ALL BOARD ITEMS
    // =====================================

    function getAllItems() {

        return [
            ...currentData.evidence,
            ...currentData.notes
        ];

    }


    function findItem(id) {

        return getAllItems().find(function (item) {

            return item.id === id;

        });

    }


    // =====================================
    // 21. EXPAND BOARD HEIGHT
    // =====================================

    function updateBoardHeight() {

        const items = getAllItems();

        let lowestPoint = 650;

        items.forEach(function (item) {

            const itemBottom = (item.y || 0) + CARD_HEIGHT;

            if (itemBottom > lowestPoint) {

                lowestPoint = itemBottom;

            }

        });

        board.style.minHeight = (lowestPoint + 80) + "px";

    }


    // =====================================
    // 22. DRAG AND DROP
    // =====================================

    function enableDragging(card, item) {

        card.addEventListener("pointerdown", function (event) {

            if (event.target.closest(".delete-item-btn")) {
                return;
            }

            if (event.button !== 0) {
                return;
            }

            const cardRect = card.getBoundingClientRect();

            const offsetX = event.clientX - cardRect.left;

            const offsetY = event.clientY - cardRect.top;

            let moved = false;

            activePointerCard = card;

            card.classList.add("dragging");

            card.setPointerCapture(event.pointerId);


            function moveCard(moveEvent) {

                if (
                    Math.abs(moveEvent.movementX) > 1 ||
                    Math.abs(moveEvent.movementY) > 1
                ) {

                    moved = true;

                }

                const boardRect = board.getBoundingClientRect();

                let newLeft =
                    moveEvent.clientX -
                    boardRect.left -
                    offsetX;

                let newTop =
                    moveEvent.clientY -
                    boardRect.top -
                    offsetY;

                const maxLeft = Math.max(
                    0,
                    board.clientWidth - card.offsetWidth
                );

                newLeft = Math.max(
                    0,
                    Math.min(newLeft, maxLeft)
                );

                newTop = Math.max(0, newTop);

                card.style.left = newLeft + "px";

                card.style.top = newTop + "px";

                item.x = newLeft;

                item.y = newTop;

                updateBoardHeight();

                renderConnections();

            }


            function stopDragging() {

                card.classList.remove("dragging");

                activePointerCard = null;

                card.removeEventListener("pointermove", moveCard);

                card.removeEventListener("pointerup", stopDragging);

                card.removeEventListener("pointercancel", stopDragging);

                item.x = parseFloat(card.style.left) || 0;

                item.y = parseFloat(card.style.top) || 0;

                if (moved) {

                    card.dataset.wasDragged = "true";

                    setTimeout(function () {

                        delete card.dataset.wasDragged;

                    }, 150);

                }

                saveData();

                updateBoardHeight();

                renderConnections();

            }


            card.addEventListener("pointermove", moveCard);

            card.addEventListener("pointerup", stopDragging);

            card.addEventListener("pointercancel", stopDragging);

        });

    }


    // =====================================
    // 23. CREATE EVIDENCE CARD
    // =====================================

    function createEvidenceCard(item) {

        const card = document.createElement("article");

        card.className = "evidence-card";

        card.dataset.id = item.id;


        const header = document.createElement("div");

        header.className = "evidence-card-header";


        const typeLabel = document.createElement("span");

        typeLabel.className = "evidence-type-label";

        typeLabel.textContent = item.type.toUpperCase();


        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-item-btn";

        deleteButton.type = "button";

        deleteButton.textContent = "×";

        deleteButton.setAttribute("aria-label", "Delete evidence");

        deleteButton.addEventListener("click", function (event) {

            event.stopPropagation();

            deleteEvidence(item.id);

        });


        header.append(typeLabel, deleteButton);

        card.appendChild(header);


        if (item.image) {

            const image = document.createElement("img");

            image.className = "evidence-card-image";

            image.src = item.image;

            image.alt = item.title;

            card.appendChild(image);

        }


        const title = document.createElement("h3");

        title.className = "evidence-card-title";

        title.textContent = item.title;

        card.appendChild(title);


        if (item.description) {

            const description = document.createElement("p");

            description.className = "evidence-card-description";

            description.textContent = item.description;

            card.appendChild(description);

        }


        const date = document.createElement("span");

        date.className = "evidence-card-date";

        date.textContent = "ADDED: " + item.date;

        card.appendChild(date);


        card.style.left = (item.x ?? 20) + "px";

        card.style.top = (item.y ?? 20) + "px";


        enableDragging(card, item);


        card.addEventListener("click", function () {

            if (card.dataset.wasDragged === "true") {
                return;
            }

            selectCardForConnection(item);

        });


        return card;

    }


    // =====================================
    // 24. CREATE NOTE CARD
    // =====================================

    function createNoteCard(item) {

        const card = document.createElement("article");

        card.className = "investigation-note";

        card.dataset.id = item.id;


        const header = document.createElement("div");

        header.className = "note-card-header";


        const label = document.createElement("span");

        label.textContent = "INVESTIGATOR NOTE";


        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-item-btn";

        deleteButton.type = "button";

        deleteButton.textContent = "×";

        deleteButton.setAttribute("aria-label", "Delete note");

        deleteButton.addEventListener("click", function (event) {

            event.stopPropagation();

            deleteNote(item.id);

        });


        header.append(label, deleteButton);


        const title = document.createElement("h3");

        title.textContent = item.title;


        const content = document.createElement("p");

        content.textContent = item.content;


        const date = document.createElement("span");

        date.className = "note-card-date";

        date.textContent = item.date;


        card.append(header, title, content, date);


        card.style.left = (item.x ?? 300) + "px";

        card.style.top = (item.y ?? 20) + "px";


        enableDragging(card, item);


        card.addEventListener("click", function () {

            if (card.dataset.wasDragged === "true") {
                return;
            }

            selectCardForConnection(item);

        });


        return card;

    }


    // =====================================
    // 25. CONNECTION MODE
    // =====================================

    connectBtn.addEventListener("click", function () {

        if (connectMode) {

            exitConnectionMode();

        } else {

            enterConnectionMode();

        }

    });


    function enterConnectionMode() {

        connectMode = true;

        selectedCards = [];

        connectBtn.classList.add("active");

        connectBtn.textContent = "CANCEL CONNECTION";

        board.classList.add("connection-mode");

        updateCardSelection();

    }


    function exitConnectionMode() {

        connectMode = false;

        selectedCards = [];

        connectBtn.classList.remove("active");

        connectBtn.textContent = "CONNECT CLUES";

        board.classList.remove("connection-mode");

        updateCardSelection();

    }


    clearSelectionBtn.addEventListener("click", function () {

        selectedCards = [];

        updateCardSelection();

    });


    // =====================================
    // 26. SELECT CARDS
    // =====================================

    function selectCardForConnection(item) {

        if (!connectMode) {
            return;
        }

        const alreadySelected = selectedCards.find(
            selected => selected.id === item.id
        );

        if (alreadySelected) {

            selectedCards = selectedCards.filter(
                selected => selected.id !== item.id
            );

            updateCardSelection();

            return;

        }

        if (selectedCards.length >= 2) {
            selectedCards = [];
        }

        selectedCards.push(item);

        updateCardSelection();

        if (selectedCards.length === 2) {

            createConnection(
                selectedCards[0].id,
                selectedCards[1].id
            );

            selectedCards = [];

            updateCardSelection();

        }

    }


    // =====================================
    // 27. UPDATE SELECTED CARDS
    // =====================================

    function updateCardSelection() {

        board.querySelectorAll(
            ".evidence-card, .investigation-note"
        ).forEach(function (card) {

            card.classList.remove("selected-card");

        });

        selectedCards.forEach(function (item) {

            const card = Array.from(
                board.querySelectorAll("[data-id]")
            ).find(function (element) {

                return element.dataset.id === item.id;

            });

            if (card) {

                card.classList.add("selected-card");

            }

        });

    }


    // =====================================
    // 28. CREATE CONNECTION
    // =====================================

    function createConnection(firstID, secondID) {

        if (firstID === secondID) {
            return;
        }

        const exists = currentData.connections.some(
            connection =>

                (connection.from === firstID &&
                 connection.to === secondID) ||

                (connection.from === secondID &&
                 connection.to === firstID)

        );

        if (exists) {

            alert("These items are already connected.");

            return;

        }

        const firstItem = findItem(firstID);

        const secondItem = findItem(secondID);

        if (!firstItem || !secondItem) {
            return;
        }

        const relationship = prompt(
            "Describe the relationship between these two items:"
        );

        if (relationship === null) {
            return;
        }

        const connection = {

            id: createID(),

            from: firstID,

            to: secondID,

            relationship: relationship.trim() || "Related evidence"

        };

        currentData.connections.push(connection);

        if (!saveData()) {

            currentData.connections.pop();

            return;

        }

        renderConnections();

        updateStatistics();

    }


    // =====================================
    // 29. DRAW CONNECTIONS
    // =====================================

    function renderConnections() {

        connectionLayer.replaceChildren();

        currentData.connections.forEach(function (connection) {

            const firstCard = Array.from(
                board.querySelectorAll("[data-id]")
            ).find(function (card) {

                return card.dataset.id === connection.from;

            });

            const secondCard = Array.from(
                board.querySelectorAll("[data-id]")
            ).find(function (card) {

                return card.dataset.id === connection.to;

            });

            if (!firstCard || !secondCard) {
                return;
            }

            const x1 =
                firstCard.offsetLeft +
                firstCard.offsetWidth / 2;

            const y1 =
                firstCard.offsetTop +
                firstCard.offsetHeight / 2;

            const x2 =
                secondCard.offsetLeft +
                secondCard.offsetWidth / 2;

            const y2 =
                secondCard.offsetTop +
                secondCard.offsetHeight / 2;


            const group = document.createElementNS(
                SVG_NS,
                "g"
            );

            group.classList.add("connection-group");


            const line = document.createElementNS(
                SVG_NS,
                "line"
            );

            line.setAttribute("x1", x1);
            line.setAttribute("y1", y1);
            line.setAttribute("x2", x2);
            line.setAttribute("y2", y2);

            line.classList.add("connection-line");


            const hitArea = document.createElementNS(
                SVG_NS,
                "line"
            );

            hitArea.setAttribute("x1", x1);
            hitArea.setAttribute("y1", y1);
            hitArea.setAttribute("x2", x2);
            hitArea.setAttribute("y2", y2);

            hitArea.classList.add("connection-hit-area");

            hitArea.addEventListener("click", function () {

                showConnectionDetails(connection);

            });


            const label = document.createElementNS(
                SVG_NS,
                "text"
            );

            label.setAttribute("x", (x1 + x2) / 2);
            label.setAttribute("y", (y1 + y2) / 2 - 9);
            label.setAttribute("text-anchor", "middle");

            label.classList.add("connection-label");

            label.textContent = connection.relationship;


            group.append(line, hitArea, label);

            connectionLayer.appendChild(group);

        });

    }


    // =====================================
    // 30. CONNECTION DETAILS
    // =====================================

    function showConnectionDetails(connection) {

        const firstItem = findItem(connection.from);

        const secondItem = findItem(connection.to);

        if (!firstItem || !secondItem) {
            return;
        }

        const message =

            "FIRST ITEM: " + firstItem.title +

            "\nSECOND ITEM: " + secondItem.title +

            "\nRELATIONSHIP: " + connection.relationship +

            "\n\nPress OK to delete this connection. Press Cancel to keep it.";

        if (confirm(message)) {

            deleteConnection(connection.id);

        }

    }


    // =====================================
    // 31. DELETE CONNECTION
    // =====================================

    function deleteConnection(id) {

        const previousConnections = currentData.connections;

        currentData.connections = previousConnections.filter(
            connection => connection.id !== id
        );

        if (!saveData()) {

            currentData.connections = previousConnections;

            return;

        }

        renderConnections();

        updateStatistics();

    }


    // =====================================
    // 32. DELETE EVIDENCE
    // =====================================

    function deleteEvidence(id) {

        const confirmed = confirm(
            "Are you sure you want to delete this evidence?"
        );

        if (!confirmed) {
            return;
        }

        const previousEvidence = currentData.evidence;

        const previousConnections = currentData.connections;

        currentData.evidence = previousEvidence.filter(
            item => item.id !== id
        );

        currentData.connections = previousConnections.filter(
            connection =>
                connection.from !== id &&
                connection.to !== id
        );

        if (!saveData()) {

            currentData.evidence = previousEvidence;

            currentData.connections = previousConnections;

            return;

        }

        selectedCards = [];

        renderBoard();

    }


    // =====================================
    // 33. DELETE NOTE
    // =====================================

    function deleteNote(id) {

        const confirmed = confirm(
            "Are you sure you want to delete this note?"
        );

        if (!confirmed) {
            return;
        }

        const previousNotes = currentData.notes;

        const previousConnections = currentData.connections;

        currentData.notes = previousNotes.filter(
            item => item.id !== id
        );

        currentData.connections = previousConnections.filter(
            connection =>
                connection.from !== id &&
                connection.to !== id
        );

        if (!saveData()) {

            currentData.notes = previousNotes;

            currentData.connections = previousConnections;

            return;

        }

        selectedCards = [];

        renderBoard();

    }


    // =====================================
    // 34. UPDATE STATISTICS
    // =====================================

    function updateStatistics() {

        evidenceCount.textContent =
            currentData.evidence.length;

        notesCount.textContent =
            currentData.notes.length;

        connectionsCount.textContent =
            currentData.connections.length;

    }


    // =====================================
    // 35. RENDER BOARD
    // =====================================

    function renderBoard() {

        board.querySelectorAll(
            ".evidence-card, .investigation-note"
        ).forEach(function (card) {

            card.remove();

        });

        currentData.evidence.forEach(function (item) {

            board.appendChild(
                createEvidenceCard(item)
            );

        });

        currentData.notes.forEach(function (item) {

            board.appendChild(
                createNoteCard(item)
            );

        });

        const isEmpty =

            currentData.evidence.length === 0 &&

            currentData.notes.length === 0;

        emptyState.hidden = !isEmpty;

        updateInvestigationHeading();

        updateStatistics();

        updateCardSelection();

        updateBoardHeight();

        renderConnections();

    }


    // =====================================
    // 36. RESIZE HANDLING
    // =====================================

    window.addEventListener("resize", function () {

        renderConnections();

    });


    // =====================================
    // 37. INITIALIZE SYSTEM
    // =====================================

    initializeInvestigations();

    renderInvestigationList();

    renderBoard();

    console.log(
        "MYSTERION Independent Investigation Board Initialized"
    );

});
