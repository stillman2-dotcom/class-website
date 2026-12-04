// Find the Dance Mode button and message
const danceButton = document.querySelector("#dance-button");
const danceMessage = document.querySelector("#dance-message");
const danceGif = document.querySelector("#dance-gif");
// Listen for a button click
danceButton.addEventListener("click", function() {

    // Show or hide the dance message
    danceMessage.hidden = !danceMessage.hidden;
danceGif.hidden = !danceGif.hidden;
    // Change the button text
    if (danceMessage.hidden) {
        danceButton.textContent = "💃 Turn On Dance Mode!";
    } else {
        danceButton.textContent = "🪩 Turn Off Dance Mode!";
    }

});

// Find the Mood Picker elements
const moodInput = document.querySelector("#mood-color");
const moodBox = document.querySelector("#mood-box");

// Listen for typing in the input field
moodInput.addEventListener("input", function() {
    const color = moodInput.value.trim();

    // Change the mood box when a valid color is entered
    if (CSS.supports("color", color)) {
        moodBox.style.backgroundColor = color;
        moodBox.textContent = "Your mood color is " + color + "!";
    } else if (color === "") {
        moodBox.style.backgroundColor = "#F8D7E3";
        moodBox.textContent = "Your mood color will appear here!";
    }
});
const favoriteInput = document.querySelector("#favorite-input");
const favoriteList = document.querySelector("#favorite-list");

document.querySelector("#add-favorite").addEventListener("click", function() {
    if (favoriteInput.value.trim() !== "") {
        const item = document.createElement("li");
        item.textContent = favoriteInput.value;
        favoriteList.appendChild(item);
        favoriteInput.value = "";
    }
});
// Find the contact form and its fields
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const subjectInput = document.querySelector("#subject");
const messageInput = document.querySelector("#message");

// Check the form when submitted
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let valid = true;

    // Check for empty fields
    if (nameInput.value.trim() === "") {
        document.querySelector("#name-error").textContent = "Please enter your name.";
        valid = false;
    }

    if (emailInput.value.trim() === "") {
        document.querySelector("#email-error").textContent = "Please enter your email.";
        valid = false;
    } else if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
        document.querySelector("#email-error").textContent = "Please enter a valid email.";
        valid = false;
    }

    if (subjectInput.value.trim() === "") {
        document.querySelector("#subject-error").textContent = "Please enter a subject.";
        valid = false;
    }

    if (messageInput.value.trim() === "") {
        document.querySelector("#message-error").textContent = "Please enter a message.";
        valid = false;
    }
});

// Clear each error when the user starts correcting a field
contactForm.addEventListener("input", function(event) {
    if (event.target.id === "name") {
        document.querySelector("#name-error").textContent = "";
    }

    if (event.target.id === "email") {
        document.querySelector("#email-error").textContent = "";
    }

    if (event.target.id === "subject") {
        document.querySelector("#subject-error").textContent = "";
    }

    if (event.target.id === "message") {
        document.querySelector("#message-error").textContent = "";
    }
});