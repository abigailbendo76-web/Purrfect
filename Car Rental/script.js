const VALID_USERNAME = "admin";
const VALID_PASSWORD = "12345";

function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let message = document.getElementById("message");

  if (username === VALID_USERNAME && password === VALID_PASSWORD) {
    message.style.color = "green";
    message.innerHTML = "✅ Login successful! Welcome " + username;
    
  } else {
    message.style.color = "red";
    message.innerHTML = "❌ Invalid username or password.";
  }
}