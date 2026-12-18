const status = new URLSearchParams(window.location.search).get("status");
const title = document.querySelector("#submission-title");
const message = document.querySelector("#submission-message");

if (status === "success") {
  title.textContent = "Message sent";
  message.textContent = "Your message was submitted successfully. Thank you for reaching out.";
} else if (status === "error") {
  title.textContent = "Message not sent";
  message.textContent = "We couldn't send your message. Please try again or email balojoel013@gmail.com.";
} else {
  title.textContent = "Sending your message";
  message.textContent = "Please wait while we send your message.";
}
