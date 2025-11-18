function nextScreen(number) {
    document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
    document.getElementById("screen" + number).classList.remove("hidden");

    if (number === 4) {
        const video = document.getElementById("loveVideo");
        video.play();
    }
}