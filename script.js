
// NETSPEED - JavaScript Functionality

// Mobile Navigation Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close Mobile Menu After Clicking a Link
const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});

// Monthly and Yearly Pricing Toggle
const billingToggle = document.getElementById("billingToggle");
const prices = document.querySelectorAll(".price");
const planButtons = document.querySelectorAll(".plan-button");

let selectedBilling = "monthly";

function updatePrices() {
    selectedBilling = billingToggle.checked ? "yearly" : "monthly";

    prices.forEach(function (price) {
        const monthlyPrice = price.dataset.monthly;
        const yearlyPrice = price.dataset.yearly;

        if (selectedBilling === "yearly") {
            price.innerHTML =
                "₹" + Number(yearlyPrice).toLocaleString("en-IN") +
                "<span>/year</span>";
        } else {
            price.innerHTML =
                "₹" + Number(monthlyPrice).toLocaleString("en-IN") +
                "<span>/month</span>";
        }
    });
}

billingToggle.addEventListener("change", updatePrices);

// Plan Selection
planButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const planName = button.dataset.plan;

        const monthlyPrice = Number(button.dataset.price);

        const yearlyPrice = Number(
            button.closest(".pricing-card").querySelector(".price").dataset.yearly
        );

        const finalPrice = selectedBilling === "yearly"
            ? yearlyPrice
            : monthlyPrice;

        const duration = selectedBilling === "yearly"
            ? "year"
            : "month";

        alert(
            "Thank you for choosing NETSPEED!\n\n" +
            "Selected Plan: " + planName + "\n" +
            "Subscription: " + duration.toUpperCase() + "\n" +
            "Price: ₹" + finalPrice.toLocaleString("en-IN") + "/" + duration +
            "\n\nPlease contact our support team to request your connection."
        );
    });
});

// Customer Support Form
const supportForm = document.getElementById("supportForm");

supportForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const customerName =
        document.getElementById("customerName").value.trim();

    const customerEmail =
        document.getElementById("customerEmail").value.trim();

    const requestType =
        document.getElementById("requestType").value;

    const message =
        document.getElementById("message").value.trim();

    if (
        customerName === "" ||
        customerEmail === "" ||
        requestType === "" ||
        message === ""
    ) {
        alert("Please complete all the fields.");
        return;
    }

    alert(
        "Thank you, " + customerName + "!\n\n" +
        "Your " + requestType + " request has been prepared.\n" +
        "Email: " + customerEmail + "\n\n" +
        "This is a demo website. Your request has not been sent to a real support team."
    );

    supportForm.reset();
});

// Welcome Message in Browser Console
console.log("Welcome to NETSPEED Broadband Website!");
console.log("Website developed using HTML, CSS and JavaScript.");
