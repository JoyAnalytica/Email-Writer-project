
const userInput = document.getElementById("userInput");
const tone = document.getElementById("tone");
const length = document.getElementById("length");

const generateBtn = document.getElementById("generateBtn");
const emailOutput = document.getElementById("emailOutput");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const status = document.getElementById("status");


// Generate Email

generateBtn.addEventListener("click", async () => {

    if (!userInput.value.trim()) {
        alert("Please enter your email request!");
        return;
    }

    generateBtn.disabled = true;
    generateBtn.innerHTML = "Generating Email...";

    status.style.display = "none";

    emailOutput.textContent = "AI is generating your email...";

    try {

        const response = await fetch("/generate-email", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                user_input: userInput.value,
                tone: tone.value,
                length: length.value
            })

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Email generation failed");
        }

        emailOutput.textContent = data.generated_email;

        status.className = "status";

        status.textContent = "Email generated successfully! 🎉";

        status.style.display = "block";

    }

    catch (error) {

        emailOutput.textContent = "Something went wrong!";

        status.className = "status error";

        status.textContent = error.message;

        status.style.display = "block";

    }

    finally {

        generateBtn.disabled = false;

        generateBtn.innerHTML =
            '<i class="fa-solid fa-wand-magic-sparkles"></i> Generate Email <i class="fa-solid fa-arrow-right"></i>';

    }

});


// Copy Email

copyBtn.addEventListener("click", async () => {

    const email = emailOutput.innerText;

    if (!email.trim()) {
        alert("No email to copy!");
        return;
    }

    try {

        await navigator.clipboard.writeText(email);

        copyBtn.textContent = "Copied!";

        setTimeout(() => {
            copyBtn.innerHTML =
                '<i class="fa-regular fa-copy"></i> Copy';
        }, 2000);

    }

    catch (error) {
        alert("Copy failed. Please copy manually.");
    }

});


// Clear All

clearBtn.addEventListener("click", () => {

    userInput.value = "";

    emailOutput.innerHTML = `
        <div class="placeholder">
            <i class="fa-solid fa-envelope-open-text"></i>
            <h3>Your email will appear here</h3>
            <p>Enter your request and click Generate Email.</p>
        </div>
    `;

    status.style.display = "none";

    tone.value = "Formal";
    length.value = "Medium";

});


// Example Prompts

document.querySelectorAll(".example").forEach(example => {

    example.addEventListener("click", () => {

        userInput.value = example.textContent.trim();

    });

});
