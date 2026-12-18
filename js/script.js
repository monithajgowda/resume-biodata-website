$(function () {
  // Update copyright year automatically.
  $("#year").text(new Date().getFullYear());

  // Responsive navigation using jQuery.
  $(".menu-toggle").on("click", function () {
    $("nav").toggleClass("open");
  });

  // Simple client-side form validation.
  $("#contactForm").on("submit", function (event) {
    event.preventDefault();
    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const subject = $("#subject").val().trim();
    const message = $("#message").val().trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !subject || !message) {
      $("#formStatus").text("Please fill in all fields.").css("color", "#b42318");
    } else if (!emailPattern.test(email)) {
      $("#formStatus").text("Please enter a valid email address.").css("color", "#b42318");
    } else {
      $("#formStatus").text("All fields are valid! This demo does not send the message.").css("color", "#087443");
    }
  });
});