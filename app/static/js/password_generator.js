
const passwordOutput = document.getElementById("generatedPassword");
const lengthSlider = document.getElementById("passwordLength");
const lengthValue = document.getElementById("lengthValue");
const generateButton = document.getElementById("generatePassword");
const copyButton = document.getElementById("copyPassword");
const message = document.getElementById("generatorMessage");
const clipboardClearSeconds = 20;

function secureRandomIndex(max) {
    const limit = Math.floor(0x100000000 / max) * max;
    const value = new Uint32Array(1);
    do {
        crypto.getRandomValues(value);
    } while (value[0] >= limit);
    return value[0] % max;
}

lengthSlider.addEventListener("input", () => {
    lengthValue.textContent = lengthSlider.value;
});

function generateSecurePassword() {
    const length = Number(lengthSlider.value);

    const options = [
        { id: "includeUppercase", chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" },
        { id: "includeLowercase", chars: "abcdefghijklmnopqrstuvwxyz" },
        { id: "includeNumbers", chars: "0123456789" },
        { id: "includeSymbols", chars: "!@#$%^&*()_+-=[]{}?" }
    ];

    const selected = options.filter(option =>
        document.getElementById(option.id).checked
    );

    if (selected.length === 0) {
        message.textContent = "Please select at least one character type.";
        passwordOutput.value = "";
        return;
    }

    const allCharacters = selected.map(option => option.chars).join("");
    const passwordCharacters = [];

    // Ensure at least one character from every selected type.
    selected.forEach(option => {
        passwordCharacters.push(option.chars[secureRandomIndex(option.chars.length)]);
    });

    // Fill the remaining password length.
    while (passwordCharacters.length < length) {
        passwordCharacters.push(
            allCharacters[secureRandomIndex(allCharacters.length)]
        );
    }

    // Shuffle the password characters.
    for (let i = passwordCharacters.length - 1; i > 0; i--) {
        const j = secureRandomIndex(i + 1);

        [passwordCharacters[i], passwordCharacters[j]] =
            [passwordCharacters[j], passwordCharacters[i]];
    }

    passwordOutput.value = passwordCharacters.join("");
    message.textContent = "Strong password generated!";
}

generateButton.addEventListener("click", generateSecurePassword);

copyButton.addEventListener("click", async () => {
    if (!passwordOutput.value) {
        message.textContent = "Generate a password first.";
        return;
    }

    try {
        const password = passwordOutput.value;
        await navigator.clipboard.writeText(password);
        let activity = [];
        try {
            activity = JSON.parse(localStorage.getItem("vaultify_copy_activity") || "[]");
        } catch (error) {
            activity = [];
        }
        activity.unshift({ name: "Password Generator", timestamp: new Date().toISOString() });
        localStorage.setItem("vaultify_copy_activity", JSON.stringify(activity.slice(0, 50)));

        let remaining = clipboardClearSeconds;
        message.textContent = `Password copied. Clipboard clears in ${remaining} seconds.`;
        const countdown = window.setInterval(() => {
            remaining -= 1;
            if (remaining > 0) {
                message.textContent = `Password copied. Clipboard clears in ${remaining} seconds.`;
            } else {
                window.clearInterval(countdown);
            }
        }, 1000);

        window.setTimeout(async () => {
            try {
                if (typeof navigator.clipboard.readText === "function") {
                    const currentValue = await navigator.clipboard.readText();
                    if (currentValue === password) {
                        await navigator.clipboard.writeText("");
                        message.textContent = "Clipboard cleared for your security.";
                    }
                } else {
                    await navigator.clipboard.writeText("");
                    message.textContent = "Clipboard cleared for your security.";
                }
            } catch (error) {
                // Do not overwrite newer clipboard content when verification is unavailable.
            }
        }, clipboardClearSeconds * 1000);
    } catch (error) {
        message.textContent = "Copy failed. Please copy the password manually.";
    }
});
