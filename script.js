
const form = document.getElementById("login");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    openHeart();
});

function openHeart() {

    const password = document.getElementById("password").value;

    if (password === "22-12-2026") {

        document.getElementById("gateScreen").classList.add("hidden");

        document.getElementById("main").classList.remove("hidden");

        // Floating hearts
        for (let i = 0; i < 9; i++) {

            const heart = document.createElement("span");

            heart.className = "heart";

            heart.textContent = i % 2 ? "♡" : "♥";

            heart.style.left = Math.random() * 100 + "%";

            heart.style.animationDelay = Math.random() * 9 + "s";

            heart.style.fontSize = (14 + Math.random() * 16) + "px";

            document.body.appendChild(heart);
        }

    } else {

        document.getElementById("error").textContent =
            "الباسورد مش صحيح، جرّب تاني ♡";

    }
}


// Open the final envelope

document.getElementById("envelope").addEventListener("click", function() {

    const envelope = document.getElementById("envelope");

    const letter = document.getElementById("letter");

    envelope.classList.add("open");

    letter.classList.add("show");

    document.getElementById("hint").textContent =
        "رسالة من القلب، ليك أنت ❤️";

    setTimeout(function() {

        letter.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 450);

});
