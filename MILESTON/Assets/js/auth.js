// ==============================
// LOGIN API INTEGRATION
// ==============================

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");

  if (!loginForm) return;

  loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);
    formData.append("type", "parent");
    formData.append("isApi", "1");

    try {
      const response = await fetch(
        "https://hustle-7c68d043.mileswebhosting.com/spacece/api/login",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();
      console.log(result);

      if (result.status === true) {
        // Save login data
        localStorage.setItem("user_id", result.data.user_id);
        localStorage.setItem("user_name", result.data.name);
        localStorage.setItem("user_email", result.data.email);
        localStorage.setItem("user_token", result.data.token);

        alert("Login successful");

        // Redirect to dashboard
        window.location.href = "../dashboard/Parent_Dashboard.php";
      } else {
        alert(result.message || "Login failed");
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("Something went wrong. Please try again.");
    }
  });
});





// ==============================
// SIGNUP API INTEGRATION
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signupForm");
  if (!signupForm) return;

  signupForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirm_password").value.trim();

    // Basic validation
    if (!name || !email || !mobile || !password || !confirmPassword) {
      alert("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (mobile.length !== 10) {
      alert("Enter a valid 10-digit mobile number");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", mobile); // API expects 'phone'
    formData.append("password", password);
    formData.append("type", "parent");

    try {
      const response = await fetch(
        "https://hustle-7c68d043.mileswebhosting.com/spacece/api/registration",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();
      console.log(result);

      if (result.status === true) {
        alert("Registration successful. Please login.");
        window.location.href = "login.php";
      } else {
        alert(result.message || "Registration failed");
      }
    } catch (error) {
      console.error("Signup Error:", error);
      alert("Server error. Please try again later.");
    }
  });
});



// ==============================
// FORGOT PASSWORD (STEP 1)
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  const forgotForm = document.getElementById("forgotForm");

  if (forgotForm) {
    forgotForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const loginId = document.getElementById("login_id").value.trim();

      if (!loginId) {
        alert("Please enter email or mobile number");
        return;
      }

      // Store for next step
      localStorage.setItem("reset_login_id", loginId);

      // Redirect to reset page
      window.location.href = "reset-password.php";
    });
  }
});


// ==============================
// RESET PASSWORD (STEP 2)
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  const resetForm = document.getElementById("resetForm");

  if (!resetForm) return;

  resetForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const newPassword = document.getElementById("new_password").value.trim();
    const confirmPassword = document.getElementById("confirm_password").value.trim();
    const loginId = localStorage.getItem("reset_login_id");

    if (!newPassword || !confirmPassword) {
      alert("All fields are required");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (!loginId) {
      alert("Session expired. Please try again.");
      window.location.href = "forgot-password.php";
      return;
    }

    const formData = new FormData();

    // Detect email or mobile
    if (/^\d{10}$/.test(loginId)) {
      formData.append("mobile", loginId);
    } else {
      formData.append("email", loginId);
    }

    formData.append("newPassword", newPassword);

    try {
      const response = await fetch(
        "https://hustle-7c68d043.mileswebhosting.com/spacece/api/changePassword",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();
      console.log(result);

      if (result.status === true) {
        alert("Password updated successfully");
        localStorage.removeItem("reset_login_id");
        window.location.href = "login.php";
      } else {
        alert(result.message || "Password reset failed");
      }
    } catch (error) {
      console.error("Reset Error:", error);
      alert("Server error. Please try again.");
    }
  });
});


