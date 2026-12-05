// ==================================
// RICEVISION JAVASCRIPT
// ==================================


// 1. IMAGE PREVIEW FUNCTION

function previewImage() {

    const imageInput = document.getElementById("imageInput");
    const preview = document.getElementById("preview");
    const result = document.getElementById("result");

    const file = imageInput.files[0];

    if (!file) {
        preview.style.display = "none";
        return;
    }

    // Check whether uploaded file is an image
    if (!file.type.startsWith("image/")) {
        alert("Please upload a valid image!");
        imageInput.value = "";
        preview.style.display = "none";
        return;
    }

    // Display uploaded image
    const reader = new FileReader();

    reader.onload = function(event) {

        preview.src = event.target.result;
        preview.style.display = "block";

    };

    reader.readAsDataURL(file);

    result.innerText = "Image uploaded successfully. Click Predict Rice Category.";

}


// 2. RICE PREDICTION FUNCTION

async function predictRice() {

    const imageInput = document.getElementById("imageInput");
    const result = document.getElementById("result");

    const file = imageInput.files[0];

    if (!file) {
        alert("Please upload a rice image first!");
        return;
    }

    result.innerText = "Please wait... Analyzing rice image.";

    try {

        // Connect to Python Flask backend
        const formData = new FormData();

        formData.append("file", file);

        const response = await fetch(
            "http://127.0.0.1:5000/predict",
            {
                method: "POST",
                body: formData
            }
        );

        if (!response.ok) {
            throw new Error("Prediction server error");
        }

        const data = await response.json();

        if (data.prediction) {

            result.innerHTML =
                "Predicted Rice Category: <strong>" +
                data.prediction +
                "</strong>";

        } else {

            result.innerText =
                data.error || "Unable to identify rice category.";

        }

    } catch (error) {

        console.error(error);

        result.innerText =
            "Prediction server is not connected. Please start the Python backend.";

    }

}


// 3. LOGIN POPUP FUNCTION

function openLogin() {

    const modal = document.getElementById("loginModal");

    modal.style.display = "flex";

}


// 4. CLOSE LOGIN POPUP FUNCTION

function closeLogin() {

    const modal = document.getElementById("loginModal");

    modal.style.display = "none";

}


// 5. CLOSE POPUP WHEN CLICKING OUTSIDE

window.addEventListener("click", function(event) {

    const modal = document.getElementById("loginModal");

    if (event.target === modal) {

        modal.style.display = "none";

    }

});


// 6. KEYBOARD ESCAPE TO CLOSE LOGIN

window.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeLogin();

    }

});