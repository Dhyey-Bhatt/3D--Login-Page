$(document).ready(function () {
    try {
      const password = document.getElementById("password");
      if (password) {
        password.addEventListener("keypress", function (event) {
          if (event.key === "Enter") {
            event.preventDefault();
            document.getElementById("loginButton").click();
          }
        });
      }
    } catch (error) {
      console.log("Initialization error:", error);
    }
  });
  
  async function sendOTP() {
    const loader = document.getElementById("otp-loader");
    const loginText = document.getElementById("login-text");
    const loginButton = document.getElementById("loginButton");
  
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
  
    localStorage.setItem("username", username);
    localStorage.setItem("password", password);
  
    // Validation
    if (!username) {
      alertbox("danger", "Please Enter Username");
      return;
    }
    if (!password) {
      alertbox("danger", "Please Enter Password");
      return;
    }
  
    // Show loader
    loader.style.display = "block";
    loginText.style.opacity = "0";
    loginButton.disabled = true;
  
    try {
      const response = await fetch(url + "/api/v1/auth/login", {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });
  
      switch (response.status) {
        case 200:
          alertbox("success", "OTP Sent Successfully");
          window.location.href = "code.html";
          break;
        case 400:
          alertbox("danger", "Send verification email failed");
          break;
        case 401:
          alertbox("danger", "Invalid username or password");
          break;
        case 404:
          alertbox("danger", "Something went wrong");
          break;
        case 500:
          alertbox("danger", "Internal Server Error");
          break;
        default:
          alertbox("danger", "Unexpected response");
      }
    } catch (error) {
      console.error("❌ Error sending OTP:", error);
      alertbox("danger", "Failed to send OTP. Please try again.");
    } finally {
      loader.style.display = "none";
      loginText.style.opacity = "1";
      loginButton.disabled = false;
    }
  }
  
  // Password toggle
  const passwordField = document.getElementById("password");
  const toggleIcon = document.querySelector(".password-toggle-icon i");
  
  if (toggleIcon && passwordField) {
    toggleIcon.addEventListener("click", function () {
      const isPassword = passwordField.type === "password";
      passwordField.type = isPassword ? "text" : "password";
      toggleIcon.classList.toggle("fa-eye", !isPassword);
      toggleIcon.classList.toggle("fa-eye-slash", isPassword);
    });
  }
  