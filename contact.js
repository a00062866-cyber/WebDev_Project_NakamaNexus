// Runs the function when the form is submitted
document.getElementById("contactForm").addEventListener("submit", function(event) {

    // Prevents the form from submitting normally
    event.preventDefault();

    // Stores the name entered by the user
    let fullName = document.getElementById("fullName").value;

    // Removes surrounding spaces and checks if the name is empty
    if (fullName.trim() === "") {

        // Displays an error message
        alert("Please enter a valid name.");

    } else {

        // Displays a message if validation is successful
        alert("Form validated successfully!");
    }

});