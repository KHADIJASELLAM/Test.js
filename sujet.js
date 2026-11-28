/* =====================================
   1. SELECTION DES ELEMENTS DOM
===================================== */

let profileName = document.getElementById("profileName");
let profileJob = document.getElementById("profileJob");
let profileDescription = document.getElementById("profileDescription");

let nameInput = document.getElementById("nameInput");
let jobInput = document.getElementById("jobInput");
let descriptionInput = document.getElementById("descriptionInput");

let profileImage = document.getElementById("profileImage");
let photoInput = document.getElementById("photoInput");
let colorInput = document.getElementById("colorInput");

let profileForm = document.getElementById("profileForm");
let message = document.getElementById("message");


/* =====================================
   2. QUERYSELECTOR
===================================== */

let cover = document.querySelector(".cover");

let skills = document.querySelectorAll(".skill");


/* =====================================
   3. CHANGER LE TITRE - CLICK
===================================== */

let titleBtn = document.getElementById("titleBtn");
let mainTitle = document.getElementById("mainTitle");

titleBtn.addEventListener("click", function() {

    mainTitle.textContent = "Welcome to my portfolio!";

});


/* =====================================
   4. LIVE PREVIEW - INPUT
===================================== */

nameInput.addEventListener("input", function() {

    profileName.textContent = nameInput.value;

});

jobInput.addEventListener("input", function() {

    profileJob.textContent = jobInput.value;

});

descriptionInput.addEventListener("input", function() {

    profileDescription.textContent =
        descriptionInput.value;

});


/* =====================================
   5. CHANGER LA PHOTO - CHANGE
===================================== */

photoInput.addEventListener("change", function() {

    profileImage.setAttribute("src", photoInput.value);

    profileImage.setAttribute("alt", "Nouvelle photo de profil");

});


/* =====================================
   6. CHANGER LA COULEUR - STYLE
===================================== */

colorInput.addEventListener("change", function() {

    cover.style.background =
        colorInput.value;

});


/* =====================================
   7. DARK MODE - CLASSLIST
===================================== */

let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.textContent = "☀ Light Mode";

    } else {

        themeBtn.textContent = "☾ Dark Mode";

    }

});


/* =====================================
   8. FORM VALIDATION - SUBMIT
===================================== */

profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (nameInput.value.trim() === "" ||
        jobInput.value.trim() === "" ||
        descriptionInput.value.trim() === "") {

        message.textContent = "Veuillez remplir tous les champs.";

        return;
    }

    profileName.textContent = nameInput.value;
    profileJob.textContent = jobInput.value;
    profileDescription.textContent = descriptionInput.value;

    message.innerHTML = "<strong>✓ Profil enregistré avec succès !</strong>";

});


/* =====================================
   9. COMPTEUR - CLICK
===================================== */

let counter = document.getElementById("counter");
let counterBtn = document.getElementById("counterBtn");

let nombre = 0;

counterBtn.addEventListener("click", function() {

    nombre++;

    counter.textContent = nombre;

});


/* =====================================
   10. MOUSEOVER - IMAGE
===================================== */

profileImage.addEventListener("mouseover", function() {

    profileImage.style.transform = "scale(1.08)";

});

profileImage.addEventListener("mouseout", function() {

    profileImage.style.transform = "scale(1)";

});


/* =====================================
   11. QUERYSELECTORALL - SKILLS
===================================== */

for (let i = 0; i < skills.length; i++) {

    skills[i].addEventListener("click", function() {

        message.textContent =
            "Compétence sélectionnée : " + skills[i].textContent;

    });

}