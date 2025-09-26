// Custom JavaScript for validation logic using jQuery
$(document).ready(function() {

    // Function to validate the email format using a regular expression
    function isValidEmail(email) {
        const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        return emailRegex.test(email);
    }

    // Function to validate password strength
    function isStrongPassword(password) {
        // Password must be at least 8 characters long
        // Must contain at least one uppercase letter
        // Must contain at least one lowercase letter
        // Must contain at least one number
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
        return passwordRegex.test(password);
    }

    // Handle form submission
    $('#registrationForm').on('submit', function(event) {
        let form = $(this);
        let isValid = true; // Flag to track overall form validity

        // Prevent the form from submitting normally
        event.preventDefault();
        event.stopPropagation();

        // Clear previous validation styles
        form.find('.form-control').removeClass('is-invalid is-valid');

        // Validate Name
        let name = $('#name').val().trim();
        if (name === '') {
            $('#name').addClass('is-invalid');
            isValid = false;
        } else {
            $('#name').addClass('is-valid');
        }

        // Validate Email
        let email = $('#email').val().trim();
        if (email === '' || !isValidEmail(email)) {
            $('#email').addClass('is-invalid');
            isValid = false;
        } else {
            $('#email').addClass('is-valid');
        }

        // Validate Password
        let password = $('#password').val();
        if (!isStrongPassword(password)) {
            $('#password').addClass('is-invalid');
            isValid = false;
        } else {
            $('#password').addClass('is-valid');
        }

        // Validate Confirm Password
        let confirmPassword = $('#confirmPassword').val();
        if (confirmPassword === '' || password !== confirmPassword) {
            $('#confirmPassword').addClass('is-invalid');
            isValid = false;
        } else {
            $('#confirmPassword').addClass('is-valid');
        }

        // If all fields are valid, you can submit the form
        if (isValid) {
            // You can add an AJAX call here to send data to a server
            alert("Form submitted successfully!");
            form[0].reset(); // Reset the form fields
            form.find('.form-control').removeClass('is-valid'); // Clear green validation indicators
        }
    });
});