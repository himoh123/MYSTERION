
// ======================================
// MYSTERION - CASE DETAILS
// ======================================


// ======================================
// 1. GET CASE ID
// ======================================

const params = new URLSearchParams(window.location.search);

const caseId = params.get("case") || "isdal";

const currentCase = casesData[caseId];

const caseContent = document.getElementById("case-content");


// ======================================
// 2. CHECK CASE
// ======================================

if (!currentCase) {

    caseContent.innerHTML = `
        <section class="case-not-found">
            <h1>CASE NOT FOUND</h1>
            <p>The requested investigation does not exist.</p>
            <a href="cases.html">RETURN TO ARCHIVE</a>
        </section>
    `;

} else {

    // ======================================
    // 3. PAGE TITLE
    // ======================================

    document.title = `MYSTERION | ${currentCase.title}`;


    // ======================================
    // 4. IMAGE LOADER
    // ======================================

    function loadImage(imageElement, imagePath, altText) {

        if (!imageElement) return;

        imageElement.alt = altText || "Case archive image";

        imageElement.onerror = function () {

            console.error("Image failed to load:", imagePath);

            imageElement.removeAttribute("src");

            imageElement.classList.add("image-error");

            imageElement.alt = "Image unavailable";

        };

        imageElement.onload = function () {

            imageElement.classList.remove("image-error");

            console.log("Image loaded:", imagePath);

        };

        imageElement.src = imagePath;

    }


    // ======================================
    // 5. HERO SECTION
    // ======================================

    document.getElementById("hero-id").textContent =
        `CASE NO. ${currentCase.id} — ${currentCase.year}`;

    document.getElementById("hero-title").textContent =
        currentCase.heroTitle;

    document.getElementById("hero-highlight").textContent =
        currentCase.heroHighlight;

    document.getElementById("hero-description").textContent =
        currentCase.heroDescription;

    document.getElementById("hero-location").textContent =
        currentCase.location;


    const hero = document.getElementById("hero");

    const heroImage = new Image();

    heroImage.onload = function () {

        hero.style.backgroundImage =
            `url("${currentCase.heroImage}")`;

    };

    heroImage.onerror = function () {

        console.error(
            "Hero image failed:",
            currentCase.heroImage
        );

        hero.classList.add("hero-image-error");

    };

    heroImage.src = currentCase.heroImage;


    // ======================================
    // 6. CASE INFORMATION
    // ======================================

    document.getElementById("case-number").textContent =
        currentCase.id;

    document.getElementById("case-year").textContent =
        currentCase.year;

    document.getElementById("case-location").textContent =
        currentCase.location;

    document.getElementById("case-status").textContent =
        currentCase.status;


    // ======================================
    // 7. OVERVIEW SECTION
    // ======================================

    const overviewImage =
        document.getElementById("overview-image");

    loadImage(
        overviewImage,
        currentCase.overviewImage,
        currentCase.overviewCaption
    );

    document.getElementById("overview-caption").textContent =
        currentCase.overviewCaption;

    document.getElementById("overview-title").textContent =
        currentCase.overviewTitle;


    const overviewParagraphs =
        document.getElementById("overview-paragraphs");

    overviewParagraphs.innerHTML = "";

    currentCase.overview.forEach(paragraph => {

        const p = document.createElement("p");

        p.textContent = paragraph;

        overviewParagraphs.appendChild(p);

    });


    document.getElementById("investigator-note").textContent =
        `"${currentCase.investigatorNote}"`;


    // ======================================
    // 8. PORTRAIT SECTION
    // ======================================

    const portraitImage =
        document.getElementById("portrait-image");

    loadImage(
        portraitImage,
        currentCase.portraitImage,
        currentCase.portraitTitle
    );

    document.getElementById("portrait-title").textContent =
        currentCase.portraitTitle;

    document.getElementById("portrait-description").textContent =
        currentCase.portraitDescription;

    document.getElementById("portrait-reference").textContent =
        `ARCHIVE REFERENCE — ${currentCase.id}`;


    // ======================================
    // 9. TIMELINE
    // ======================================

    const timeline =
        document.getElementById("timeline");

    timeline.innerHTML = "";

    currentCase.timeline.forEach(event => {

        const article = document.createElement("article");

        article.className = "timeline-item";

        article.innerHTML = `
            <span class="timeline-date"></span>

            <div class="timeline-content">
                <h3></h3>
                <p></p>
            </div>
        `;

        article.querySelector(".timeline-date").textContent =
            event.date;

        article.querySelector("h3").textContent =
            event.title;

        article.querySelector("p").textContent =
            event.description;

        timeline.appendChild(article);

    });


    // ======================================
    // 10. EVIDENCE GALLERY
    // ======================================

    const evidenceGrid =
        document.getElementById("evidence-grid");

    evidenceGrid.innerHTML = "";

    currentCase.evidence.forEach((item, index) => {

        const article = document.createElement("article");

        article.className =
            `evidence-card evidence-card-${index + 1}`;

        article.innerHTML = `
            <figure class="evidence-figure">

                <img
                    alt=""
                    loading="lazy"
                >

                <figcaption>
                    ARCHIVE IMAGE ${String(index + 1).padStart(2, "0")}
                </figcaption>

            </figure>

            <div class="evidence-info">

                <span class="evidence-number"></span>

                <h3 class="evidence-title"></h3>

                <p class="evidence-description"></p>

            </div>
        `;

        const img = article.querySelector("img");

        loadImage(
            img,
            item.image,
            item.title
        );

        article.querySelector(".evidence-number").textContent =
            `EVIDENCE ${String(item.number).padStart(2, "0")}`;

        article.querySelector(".evidence-title").textContent =
            item.title;

        article.querySelector(".evidence-description").textContent =
            item.description;

        evidenceGrid.appendChild(article);

    });


    // ======================================
    // 11. UNANSWERED QUESTIONS
    // ======================================

    const questionsGrid =
        document.getElementById("questions-grid");

    questionsGrid.innerHTML = "";

    currentCase.questions.forEach((question, index) => {

        const article = document.createElement("article");

        article.className = "suspect-card";

        article.innerHTML = `
            <div class="suspect-info">

                <span class="question-number"></span>

                <h3 class="question-title"></h3>

                <p class="question-description"></p>

            </div>
        `;

        article.querySelector(".question-number").textContent =
            `QUESTION ${String(index + 1).padStart(2, "0")}`;

        article.querySelector(".question-title").textContent =
            question.title;

        article.querySelector(".question-description").textContent =
            question.description;

        questionsGrid.appendChild(article);

    });


    // ======================================
    // 12. FINAL ARCHIVE NOTE
    // ======================================

    document.getElementById("final-reference").textContent =
        `CASE ARCHIVE — ${currentCase.id}`;

    document.getElementById("final-title").textContent =
        currentCase.finalTitle;

    document.getElementById("final-highlight").textContent =
        currentCase.finalHighlight;

    document.getElementById("final-description").textContent =
        currentCase.finalDescription;


    // ======================================
    // 13. FURTHER READING
    // ======================================

    const readingLink =
        document.getElementById("reading-link");

    readingLink.href = currentCase.readingUrl;

    readingLink.textContent =
        currentCase.readingTitle + " ↗";

}


// ======================================
// END OF MYSTERION CASE DETAILS
// ======================================
