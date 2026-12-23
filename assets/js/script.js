
// Mobile navigation
function toggleMenu() {
    document.getElementById("navMenu")?.classList.toggle("active");
}

// Language switching
function changeLanguage(lang) {
    localStorage.setItem("agriLanguage", lang);
    applyLanguage();
}

function applyLanguage() {
    const lang = localStorage.getItem("agriLanguage") || "en";

    document.querySelectorAll("[data-en]").forEach(element => {
        element.textContent = element.getAttribute("data-" + lang);
    });

    const selector = document.getElementById("languageSelect");
    if (selector) selector.value = lang;

    document.documentElement.lang = lang;
}

document.addEventListener("DOMContentLoaded", () => {
    applyLanguage();
});

// Demo farmer registration
function registerFarmer(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    if (password.length < 8) {
        alert("Password must contain at least 8 characters.");
        return;
    }

    let farmers = JSON.parse(
        localStorage.getItem("demoFarmers") || "[]"
    );

    if (farmers.some(f => f.email === email)) {
        alert("Email already registered.");
        return;
    }

    farmers.push({name, email, password});
    localStorage.setItem("demoFarmers", JSON.stringify(farmers));

    alert("User registration successful!");
    window.location.href = "login.html";
}

// Demo login
function loginFarmer(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const farmers = JSON.parse(
        localStorage.getItem("demoFarmers") || "[]"
    );

    const farmer = farmers.find(
        f => f.email === email && f.password === password
    );

    if (farmer) {
        localStorage.setItem("demoUser", farmer.name);
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid User login details. Please register first.");
    }
}

// Community post
function addPost(event) {
    event.preventDefault();

    const input = document.getElementById("postText");
    const name = localStorage.getItem("demoUser") || "Guest Farmer";

    if (!input.value.trim()) return;

    const posts = JSON.parse(
        localStorage.getItem("communityPosts") || "[]"
    );

    posts.unshift({
        name,
        content: input.value.trim(),
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem("communityPosts", JSON.stringify(posts));
    input.value = "";
    displayPosts();
}

function displayPosts() {
    const container = document.getElementById("posts");
    if (!container) return;

    const posts = JSON.parse(
        localStorage.getItem("communityPosts") || "[]"
    );

    container.innerHTML = "";

    posts.forEach(post => {
        const card = document.createElement("div");
        card.className = "info-card";

        const author = document.createElement("h3");
        author.textContent = post.name;

        const content = document.createElement("p");
        content.textContent = post.content;

        const date = document.createElement("small");
        date.textContent = post.date;

        card.append(author, content, date);
        container.appendChild(card);
    });
}

document.addEventListener("DOMContentLoaded", displayPosts);
