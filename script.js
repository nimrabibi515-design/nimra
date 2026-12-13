
// ==================================
// 1. WELCOME MESSAGE
// ==================================

const welcomeBtn = document.getElementById("welcomeBtn");

const welcomeMessage = document.getElementById("welcomeMessage");

welcomeBtn.addEventListener("click", function() {

    welcomeMessage.textContent =
        "Welcome to my portfolio! Thank you for visiting.";

});


// ==================================
// 2. CHANGE BACKGROUND COLOR
// ==================================

const colorBtn = document.getElementById("colorBtn");

const aboutSection = document.getElementById("about");

let backgroundChanged = false;

colorBtn.addEventListener("click", function() {

    if (backgroundChanged === false) {

        aboutSection.style.backgroundColor = "#1e1b4b";

        backgroundChanged = true;

    } else {

        aboutSection.style.backgroundColor = "#0b1120";

        backgroundChanged = false;

    }

});


// ==================================
// 3. CONTACT FORM VALIDATION
// ==================================

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    // Check empty fields

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill in all fields.";

        formMessage.style.color = "#f87171";

    }


    // Check email format

    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        formMessage.textContent =
            "Please enter a valid email address.";

        formMessage.style.color = "#f87171";

    }


    // Successful submission

    else {

        formMessage.textContent =
            "Thank you! Your message has been submitted successfully.";

        formMessage.style.color = "#4ade80";

        contactForm.reset();

    }

});

