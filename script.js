// Sidebar Toggle

const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");

menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("active");
});


// Close sidebar when clicking outside (mobile)

document.addEventListener("click", (e) => {

    if (
        !sidebar.contains(e.target) &&
        !menuToggle.contains(e.target)
    ) {
        sidebar.classList.remove("active");
    }

});


// Active menu item

const menuItems = document.querySelectorAll(".menu li");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        menuItems.forEach(li => {
            li.classList.remove("active");
        });

        item.classList.add("active");

    });

});


// Card hover animation

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-5px)";
        card.style.transition = ".3s";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});


// Quick action animation

const actionBoxes = document.querySelectorAll(".action-box");

actionBoxes.forEach(box => {

    box.addEventListener("mouseenter", () => {

        box.style.transform = "translateY(-5px)";
        box.style.boxShadow = "0 10px 20px rgba(0,0,0,.15)";

    });

    box.addEventListener("mouseleave", () => {

        box.style.transform = "translateY(0)";
        box.style.boxShadow = "none";

    });

});


// Search box

const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("keyup", () => {

    console.log("Searching:", searchInput.value);

});


// Notification button

const bellIcon = document.querySelector(".fa-bell");

if (bellIcon) {

    bellIcon.addEventListener("click", () => {

        alert("No new notifications.");

    });

}


// Home button

const homeBtn = document.querySelector(".home-btn");

if (homeBtn) {

    homeBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// Logout button

const logoutBtn = document.querySelector(".logout-btn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        const confirmLogout = confirm(
            "Are you sure you want to sign out?"
        );

        if (confirmLogout) {

            alert("Signed out successfully.");

        }

    });

}