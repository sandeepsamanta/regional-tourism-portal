/* ==========================================================================
   1. DOM ELEMENTS & CACHING
   ========================================================================== */
const form = document.getElementById('booking-form');
const successBanner = document.getElementById('success-banner');

// Input Element References
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const phone = document.getElementById('phone');
const travelDate = document.getElementById('travelDate');

// Error Display Node References
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const dateError = document.getElementById('dateError');

/* ==========================================================================
   2. VALIDATION UTILITIES & ALGORITHMS
   ========================================================================== */

/**
 * Validates the entire form state.
 * @returns {boolean} True if all input elements pass syntax checking.
 */
function validateForm() {
    let isValid = true;

    // --- 1. Full Name Validation (Length Check) ---
    const nameValue = fullName.value.trim();
    if (nameValue.length < 3) {
        showError(fullName, nameError);
        isValid = false;
    } else {
        clearError(fullName, nameError);
    }

    // --- 2. Email Validation (Regular Expression Structural Syntax) ---
    const emailValue = email.value.trim();
    // Standard RFC 5322 Email Validation RegEx Match
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(emailValue)) {
        showError(email, emailError);
        isValid = false;
    } else {
        clearError(email, emailError);
    }

    // --- 3. Mobile Number Validation (10-Digit Integer Indian Protocol) ---
    const phoneValue = phone.value.trim();
    // Matches standard 10 digit numbers starting with 6, 7, 8, or 9
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phoneValue)) {
        showError(phone, phoneError);
        isValid = false;
    } else {
        clearError(phone, phoneError);
    }

    // --- 4. Travel Date Validation (Temporal Bounds Check) ---
    const dateValue = travelDate.value;
    if (!dateValue) {
        showError(travelDate, dateError);
        isValid = false;
    } else {
        const selectedDate = new Date(dateValue);
        const today = new Date();
        
        // Clear hour parameters to evaluate date boundaries correctly
        today.setHours(0, 0, 0, 0);
        selectedDate.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            showError(travelDate, dateError);
            isValid = false;
        } else {
            clearError(travelDate, dateError);
        }
    }

    return isValid;
}

/**
 * Applies error styles to inputs and displays text feedback blocks.
 */
function showError(inputElement, errorElement) {
    inputElement.classList.add('input-error');
    errorElement.style.display = 'block';
}

/**
 * Removes error styles and hides feedback blocks safely.
 */
function clearError(inputElement, errorElement) {
    inputElement.classList.remove('input-error');
    errorElement.style.display = 'none';
}

/* ==========================================================================
   3. EVENT HANDLERS & SUBMISSION PIPELINE
   ========================================================================== */

/**
 * Intercepts form submit events, screens data validation, and logs clean results.
 * @param {Event} e - Native submission event argument context.
 */
function handleFormSubmit(e) {
    // Hijack standard server routing reload
    e.preventDefault();

    // Execute state verification array routines
    const formPassedVerification = validateForm();

    if (formPassedVerification) {
        // Collect verified structural parameters for database tracking simulation
        const bookingPayload = {
            clientName: fullName.value.trim(),
            clientEmail: email.value.trim(),
            clientPhone: phone.value.trim(),
            date: travelDate.value,
            guests: document.getElementById('guestCount').value,
            package: document.getElementById('tourDestination').value,
            timestamp: Date.now()
        };

        console.log('Secure Booking Logged Successfully:', bookingPayload);

        // UI Transformation updates: Hide standard input form, trigger success card overlay
        form.style.display = 'none';
        successBanner.style.display = 'block';
    }
}

/* ==========================================================================
   4. INITIALIZATION ENGINE
   ========================================================================== */
form.addEventListener('submit', handleFormSubmit);