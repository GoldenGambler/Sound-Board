document.addEventListener("DOMContentLoaded", () => {
    console.log("JS loaded, wiring buttons...");

    let currentVolume = 1.0;
    const volumeSlider = document.getElementById("volume-slider");

    if (volumeSlider.value > 0) {
        volumeSlider.classList.add("purple");
    }

    volumeSlider.addEventListener("input", (e) => {
        const value = Number(e.target.value);
        currentVolume = value / 100;
        if (value === 0) {
            volumeSlider.classList.remove("purple");
        } else {
            volumeSlider.classList.add("purple");
        }
        console.log("Volume:", currentVolume);
    });

    const soundMap = {
        neon1:  "Work_it.mp3",
        neon2:  "Make_it.mp3",
        neon3:  "Do_it.mp3",
        neon4:  "Make_us.mp3",
        neon5:  "Harder.mp3",
        neon6:  "Better.mp3",
        neon7:  "Faster.mp3",
        neon8:  "Stronger.mp3",
        neon9:  "More_than.mp3",
        neon10: "Hour.mp3",
        neon11: "Our.mp3",
        neon12: "Never.mp3",
        neon13: "Ever.mp3",
        neon14: "After.mp3",
        neon15: "Work_is.mp3",
        neon16: "Over.mp3"
    };

    for (const className in soundMap) {
        const file = soundMap[className];
        const button = document.querySelector("." + className);

        if (!button) continue;

        button.addEventListener("click", () => {
            const audio = new Audio("audio/" + file);
            audio.currentTime = 0;
            audio.volume = currentVolume;

            audio.play().catch(err => {
                console.error("Audio play error:", err);
            });
        });
    }
});