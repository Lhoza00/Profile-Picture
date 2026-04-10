let editButton = document.getElementById("editButton");
let editForms = document.querySelectorAll(".editForm");
let bio = document.getElementsByClassName("bio")[0];
let userName = document.getElementById("username");

let imageInput = document.getElementById("imageInput");
let profileImage = document.getElementById("profileImage");

let isEditing = false;

imageInput.style.display = "none";


// ==========================
// LOAD FROM LOCALSTORAGE
// ==========================
window.addEventListener("load", () => {
    let savedName = localStorage.getItem("username");
    let savedBio = localStorage.getItem("bio");
    let savedImage = localStorage.getItem("profileImage");

    if (savedName) userName.value = savedName;
    if (savedBio) bio.innerText = savedBio;
    if (savedImage) profileImage.src = savedImage;
});


// ==========================
// EDIT TOGGLE
// ==========================
editButton.addEventListener("click", () => {
    isEditing = !isEditing;

    editForms.forEach(form => {
        form.style.display = isEditing ? "inline" : "none";
    });

    bio.contentEditable = isEditing;
    userName.readOnly = !isEditing;

    userName.style.textAlign = isEditing ? "left" : "center";

    userName.style.backgroundColor = isEditing ? "#C1E1C1" : "transparent";
    userName.style.border = isEditing ? "1px solid black" : "0px solid black";
    userName.style.padding = "0 0.1rem";

    bio.style.backgroundColor = isEditing ? "#C1E1C1" : "transparent";
    bio.style.border = isEditing ? "1px solid black" : "0px solid black";

    imageInput.style.display = isEditing ? "block" : "none";

    editButton.value = isEditing ? "Save" : "Edit Profile";

    // ==========================
    // SAVE TO LOCALSTORAGE
    // ==========================
    if (!isEditing) {
        localStorage.setItem("username", userName.value);
        localStorage.setItem("bio", bio.innerText);
    }
});


// ==========================
// IMAGE UPLOAD + SAVE
// ==========================
imageInput.addEventListener("change", function () {
    let file = this.files[0];

    if (file) {
        let reader = new FileReader();

        reader.onload = function (e) {
            profileImage.src = e.target.result;

            // save image
            localStorage.setItem("profileImage", e.target.result);
        };

        reader.readAsDataURL(file);
    }
});