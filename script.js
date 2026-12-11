// ===================================
// IHEMA TOURS & TRAVEL
// WEBSITE JAVASCRIPT
// ===================================

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    // Close menu after selecting a link
    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (event) => {
        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        }
    });
}

// AUTOMATIC COPYRIGHT YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// PREVENT PAST TRAVEL DATES
const travelDateInput = document.getElementById("travelDate");

if (travelDateInput) {
    const now = new Date();

    const localDate = new Date(
        now.getTime() - now.getTimezoneOffset() * 60000
    )
        .toISOString()
        .split("T")[0];

    travelDateInput.min = localDate;
}

// TRAVEL INQUIRY FORM
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!bookingForm.reportValidity()) return;

        // Collect customer information
        const getValue = (id) => {
            return document.getElementById(id)?.value.trim() || "";
        };

        const fullName = getValue("fullName");
        const email = getValue("email");
        const phone = getValue("phone");
        const service = getValue("service");

        const departure =
            getValue("departure") || "Not provided";

        const destination =
            getValue("destination") || "Not provided";

        const travelDate =
            getValue("travelDate") || "Not provided";

        const passengers =
            getValue("passengers") || "1";

        const message =
            getValue("message") || "No additional details provided.";

        // Email subject
        const subject =
            "New Travel Inquiry - Ihema Tours & Travel";

        // Email content
        const body = [
            "NEW TRAVEL INQUIRY",
            "",
            `Customer Name: ${fullName}`,
            `Email: ${email}`,
            `Phone: ${phone}`,
            "",
            `Service Requested: ${service}`,
            `Departure: ${departure}`,
            `Destination: ${destination}`,
            `Travel Date: ${travelDate}`,
            `Number of Travelers: ${passengers}`,
            "",
            "Additional Details:",
            message,
            "",
            "----------------------------------",
            "Ihema Tours & Travel Website"
        ].join("\n");

        // Prepare email
        const mailtoLink =
            "mailto:info@ihematrading.com" +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(body);

        // Display confirmation message
        const formMessage =
            document.getElementById("formMessage");

        if (formMessage) {
            formMessage.textContent =
                "Your email application should open with your inquiry. Please review and send the email to complete your request.";
        }

        // Open visitor's email application
        window.location.href = mailtoLink;
    });
}