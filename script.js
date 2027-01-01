const envelope = document.querySelector(".envelope");
const video = document.querySelector(".memory-video");

if (envelope) {
    envelope.addEventListener("click", function () {
        window.location.href = "./memory.html";
    });
}

if (video) {
    video.addEventListener("ended", function () {
        window.location.href = "./letter.html";
    });
}


