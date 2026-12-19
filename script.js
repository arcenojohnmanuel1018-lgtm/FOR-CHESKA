
const surpriseBtn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");

surpriseBtn.addEventListener("click", () => {

    surprise.classList.toggle("hidden");

    if (surprise.classList.contains("hidden")) {
        surpriseBtn.innerHTML = "One more thing... ♡";
    } else {
        surpriseBtn.innerHTML = "Close message ♡";
    }

});
