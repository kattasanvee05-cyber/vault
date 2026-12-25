document.addEventListener("DOMContentLoaded", function () {
    const vaultSection = document.querySelector(".vault-section");
    const emptyVault = document.querySelector(".empty-vault");
    const summaryNumbers = document.querySelectorAll(".summary-card .summary-number");
    const modal = document.getElementById("passwordModal");
    const openButton = document.getElementById("openPasswordForm");
    const closeButton = document.getElementById("closePasswordForm");
    const cancelButton = document.getElementById("cancelPasswordForm");
    const form = document.getElementById("passwordForm");
    const message = document.getElementById("passwordMessage");

    function showMessage(text, isError = false) {
        message.textContent = text;
        message.style.color = isError ? "#ff6b6b" : "#65e5cb";
    }

    function formatActivityTime(value) {
        if (!value) return "Unknown";
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return "Unknown";
        return date.toLocaleString([], {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit"
        });
    }

    function updateActivitySummary(credentials) {
        const recentlyAdded = [...credentials].sort(
            (a, b) => new Date(b.created_at) - new Date(a.created_at)
        )[0];
        const lastUpdated = [...credentials].sort(
            (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
        )[0];

        if (recentlyAdded) {
            document.getElementById("recentlyAdded").textContent = recentlyAdded.name;
            document.getElementById("recentlyAddedTime").textContent =
                `Added ${formatActivityTime(recentlyAdded.created_at)}`;
        }
        if (lastUpdated) {
            document.getElementById("lastUpdated").textContent = lastUpdated.name;
            document.getElementById("lastUpdatedTime").textContent =
                `Updated ${formatActivityTime(lastUpdated.updated_at)}`;
        }

        let copyActivity = [];
        try {
            copyActivity = JSON.parse(localStorage.getItem("vaultify_copy_activity") || "[]");
        } catch (error) {
            copyActivity = [];
        }
        const recentCopies = copyActivity.filter(item =>
            Date.now() - new Date(item.timestamp).getTime() < 24 * 60 * 60 * 1000
        );
        document.getElementById("recentCopyCount").textContent = recentCopies.length;
        document.getElementById("recentCopyDetail").textContent = recentCopies.length
            ? `Last copied ${formatActivityTime(recentCopies[0].timestamp)}`
            : "No passwords copied in the last 24 hours";
    }

    async function loadCredentials() {
        const response = await fetch("/api/credentials", { headers: { "Accept": "application/json" } });
        const result = await response.json();
        if (!response.ok || !result.ok) {
            throw new Error(result.error || "Unable to load credentials.");
        }

        document.querySelectorAll(".credential-card").forEach(card => card.remove());
        const credentials = result.credentials;
        summaryNumbers[0].textContent = credentials.length;
        updateActivitySummary(credentials);
        try {
            const securityResponse = await fetch("/api/security-report", {
                headers: { "Accept": "application/json" }
            });
            const security = await securityResponse.json();
            if (!securityResponse.ok || !security.ok) {
                throw new Error(security.error || "Unable to load security summary.");
            }
            summaryNumbers[1].textContent =
                security.score === null ? "--" : `${security.score}%`;
            summaryNumbers[2].textContent = security.weak_count;
        } catch (error) {
            showMessage(`Security summary unavailable: ${error.message}`, true);
        }
        emptyVault.style.display = credentials.length ? "none" : "block";

        credentials.slice(0, 5).forEach(credential => {
            const card = document.createElement("article");
            card.className = "credential-card";
            const heading = document.createElement("h3");
            heading.textContent = credential.name;
            const username = document.createElement("p");
            username.textContent = `Username: ${credential.username}`;
            const password = document.createElement("p");
            password.textContent = "Password: ••••••••";
            card.append(heading, username, password);
            if (credential.url) {
                const link = document.createElement("a");
                link.href = credential.url;
                link.textContent = credential.url;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                card.appendChild(link);
            }
            vaultSection.appendChild(card);
        });
    }

    function closeModal() {
        modal.style.display = "none";
        form.reset();
        message.textContent = "";
    }

    if (openButton) {
        openButton.addEventListener("click", () => {
            message.textContent = "";
            modal.style.display = "flex";
        });
    }
    if (closeButton) closeButton.addEventListener("click", closeModal);
    if (cancelButton) cancelButton.addEventListener("click", closeModal);
    if (modal) {
        modal.addEventListener("click", event => {
            if (event.target === modal) closeModal();
        });
    }

    form.addEventListener("submit", async event => {
        event.preventDefault();
        try {
            const response = await fetch(form.action, {
                method: "POST",
                headers: {
                    "Accept": "application/json",
                    "X-Requested-With": "XMLHttpRequest",
                    "X-CSRFToken": document.querySelector('meta[name="csrf-token"]')?.content || ""
                },
                body: new FormData(form)
            });
            const result = await response.json();
            if (!response.ok || !result.ok) {
                throw new Error(result.error || "Unable to save credential.");
            }
            showMessage(result.message || "Credential saved.");
            form.reset();
            await loadCredentials();
            window.setTimeout(closeModal, 500);
        } catch (error) {
            showMessage(error.message || "Unable to contact the server.", true);
        }
    });

    loadCredentials().catch(error => {
        if (emptyVault) {
            emptyVault.style.display = "block";
            emptyVault.querySelector("h3").textContent = "Unable to load credentials";
            emptyVault.querySelector("p").textContent = error.message;
        }
    });
});
