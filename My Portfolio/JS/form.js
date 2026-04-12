const form = document.getElementById("sendMessageForm");
const fname = document.getElementById("fname");
const lname = document.getElementById("lname");
const email = document.getElementById("email");
const message = document.getElementById("message");
const errorElement = document.getElementById("error");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let messages = [];

  // === FIRST NAME VALIDATION ===
  if (fname.value === "") {
    messages.push("First name is required!");
  } else if (fname.value.length < 2) {
    messages.push("First name must be at least 2 characters!");
  } else if (fname.value.length > 50) {
    messages.push("First name cannot exceed 50 characters!");
  } else if (/\d/.test(fname.value)) {
    messages.push("The first name cannot contain numbers!");
  }

  // === LAST NAME VALIDATION ===
  if (lname.value === "") {
    messages.push("Last name is required!");
  } else if (lname.value.length < 2) {
    messages.push("Last name must be at least 2 characters!");
  } else if (lname.value.length > 50) {
    messages.push("Last name cannot exceed 50 characters!");
  } else if (/\d/.test(lname.value)) {
    messages.push("The last name cannot contain numbers!");
  }

  // === EMAIL ===
  if (email.value === "") {
    messages.push("Email address is required!");
  } else if (!email.value.includes("@")) {
    messages.push("Email must contain @ symbol!");
  } else if (email.value.includes(" ")) {
    messages.push("Email cannot contain spaces!");
  } else {
    let parts = email.value.split("@");
    let domain = parts[1];
    if (!domain || !domain.includes(".")) {
      messages.push("Email must contain a domain (e.g., @gmail.com!)");
    } else if (domain.startsWith(".") || domain.endsWith(".")) {
      messages.push("Email domain cannot start or end with a dot!");
    }
  }

  // === TEXTAREA VALIDATION ===
  if (message.value === "") {
    messages.push("Message cannot be empty!");
  } else if (message.value.length < 10) {
    messages.push("Message must be at least 10 characters!");
  } else if (message.value.length > 500) {
    messages.push("Message cannot exceed 500 characters!");
  }

  // ===  ===

  if (messages.length > 0) {
    errorElement.innerText = messages.join(", ");
  } else {
    errorElement.innerText = "Message sent Successfully!";

    form.reset();

    setTimeout(() => {
      errorElement.innerText = "";
    }, 3000);
  }
});
