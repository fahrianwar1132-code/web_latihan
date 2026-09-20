const exercises = document.querySelectorAll(".exercise");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const progressDetail = document.getElementById("progressDetail");
const resetBtn = document.getElementById("resetBtn");


// ==========================
// LOAD DATA
// ==========================

exercises.forEach((checkbox, index) => {

    const saved = localStorage.getItem("exercise_" + index);

    if (saved === "true") {
        checkbox.checked = true;
        checkbox.parentElement.classList.add("done");
    }

    checkbox.addEventListener("change", function () {

        localStorage.setItem(
            "exercise_" + index,
            checkbox.checked
        );

        if (checkbox.checked) {
            checkbox.parentElement.classList.add("done");
        } else {
            checkbox.parentElement.classList.remove("done");
        }

        updateProgress();
    });

});


// ==========================
// UPDATE PROGRESS
// ==========================

function updateProgress() {

    const total = exercises.length;

    let completed = 0;

    exercises.forEach((checkbox) => {

        if (checkbox.checked) {
            completed++;
        }

    });

    const percentage =
        total === 0
            ? 0
            : Math.round((completed / total) * 100);

    progressFill.style.width = percentage + "%";

    progressText.textContent =
        percentage + "%";

    progressDetail.textContent =
        completed +
        " latihan selesai dari " +
        total;

}


// ==========================
// RESET
// ==========================

resetBtn.addEventListener("click", function () {

    const confirmReset = confirm(
        "Yakin ingin mereset semua jadwal minggu ini?"
    );

    if (!confirmReset) {
        return;
    }

    exercises.forEach((checkbox, index) => {

        checkbox.checked = false;

        checkbox.parentElement.classList.remove("done");

        localStorage.removeItem(
            "exercise_" + index
        );

    });

    updateProgress();

});


// ==========================
// JALANKAN SAAT WEBSITE DIBUKA
// ==========================

updateProgress();