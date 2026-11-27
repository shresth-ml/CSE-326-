// ------------------------------
// TREKGUIDE - JAVASCRIPT
// ------------------------------

// Mobile navigation menu
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });
}

// Trail filter elements
const difficultyFilter = document.querySelector("#difficulty");
const durationFilter = document.querySelector("#duration");
const altitudeFilter = document.querySelector("#altitude");
const applyButton = document.querySelector("#apply-filters");
const resetButton = document.querySelector("#reset-filters");

// Apply selected filters to the trail cards
if (applyButton) {
    applyButton.addEventListener("click", filterTrails);
}

function filterTrails() {
    const selectedDifficulty = difficultyFilter.value;
    const selectedDuration = durationFilter.value;
    const selectedAltitude = altitudeFilter.value;

    const trailCards = document.querySelectorAll(".trail-card");
    let visibleTrails = 0;

    trailCards.forEach(function (trail) {
        const difficulty = trail.dataset.difficulty;
        const days = Number(trail.dataset.days);
        const altitude = Number(trail.dataset.altitude);

        let matchesDifficulty = selectedDifficulty === "all" || difficulty === selectedDifficulty;
        let matchesDuration = selectedDuration === "all";

        if (selectedDuration === "short" && days <= 2) {
            matchesDuration = true;
        } else if (selectedDuration === "medium" && days >= 3 && days <= 5) {
            matchesDuration = true;
        } else if (selectedDuration === "long" && days >= 6) {
            matchesDuration = true;
        }

        const matchesAltitude = selectedAltitude === "all" || altitude <= Number(selectedAltitude);

        if (matchesDifficulty && matchesDuration && matchesAltitude) {
            trail.style.display = "grid";
            visibleTrails++;
        } else {
            trail.style.display = "none";
        }
    });

    document.querySelector("#result-count").textContent = visibleTrails + " trails";
    document.querySelector("#no-results").style.display = visibleTrails === 0 ? "block" : "none";
}

// Reset all filters
if (resetButton) {
    resetButton.addEventListener("click", function () {
        difficultyFilter.value = "all";
        durationFilter.value = "all";
        altitudeFilter.value = "all";
        filterTrails();
    });
}

// Open and close each trail's elevation and checkpoint details
const detailButtons = document.querySelectorAll(".details-button");

detailButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const trailName = button.dataset.trail;
        const detailBox = document.querySelector("#" + trailName + "-details");

        detailBox.classList.toggle("show");

        if (detailBox.classList.contains("show")) {
            button.textContent = "Hide route details ↑";
        } else {
            button.textContent = "View route details ↓";
        }
    });
});
