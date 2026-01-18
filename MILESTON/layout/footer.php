  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SpaceECE</title>
      <!-- jQuery -->
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.5.1/jquery.min.js"></script>
    <!-- SweetAlert -->
    <script src="https://unpkg.com/sweetalert/dist/sweetalert.min.js"></script>
    <!-- Font Awesome -->

    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" 
    integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA==" crossorigin="anonymous" referrerpolicy="no-referrer" />

    <style>
      /* ===============================
          FOOTER STYLES
      ================================ */
        footer {
          background-color: #ffffff;
          border-top: 2px solid #e6e6e6;
          padding: 30px 0;  
          width: 100%;
          margin-top: 50px;
          height: auto;
          position: relative;
      }

      /* ===============================
         ROW ALIGNMENT
      ================================ */
      footer .row {
          display: flex;
          align-items: flex-start; /* ✅ FIX */
          justify-content: space-between;
          flex-wrap: wrap;
      }

      /* ===============================
         COLUMN FIX
      ================================ */
      footer .col-md-3 {
          align-items: center;
          padding: 0 15px;
          flex: 0 0 20%;
          max-width: 20%;
      }

      /* ===============================
         LOGO SECTION
      ================================ */
      footer img {
          max-width: 220px;
          height: auto;
          margin-bottom: 15px;
      }

      /* ===============================
         HEADINGS
      ================================ */
      footer h5 {
          font-size: 25px;
          font-weight: 500;
          margin-bottom: 12px;
          color: #000;
      }

      /* Highlight heading */
      footer .text-warning {
          color: #f4b400 !important;
      }

      /* ===============================
         TEXT STYLE
      ================================ */
      footer p {
          font-size: 16px;
          color: #000;
          margin-bottom: 8px;
          line-height: 2.0;
      }

      /* ===============================
         CONTACT ICON ALIGN
      ================================ */
      .contact-widget p {
          display: flex;
          align-items: center;
          gap: 10px;
      }

      /* ===============================
         SOCIAL ICONS
      ================================ */
        .fa,
        .fa-brands {
            display: inline-flex;
            justify-content: center;
            align-items: center;
        
            width: 42px;
            height: 42px;
        
            font-size: 20px;
            margin: 4px;
        
            text-align: center;
            text-decoration: none;
        
            border-radius: 20%; /* ✅ KEY FIX */
            transition: transform 0.2s ease, opacity 0.2s ease;
        }
        
        .fa:hover,
        .fa-brands:hover {
            transform: scale(1.1);
            opacity: 0.9;
        }

        .fa-facebook-f {
            background: #1877f2;
            color: #fff;
        }

        .fa-twitter {
            background: #1da1f2;
            color: #fff;
        }

        .fa-linkedin {
            background: #0a66c2;
            color: #fff;
        }

        .fa-instagram {
            color: #fff;
            background: radial-gradient(circle at 30% 107%,
                #fdf497 0%, #fdf497 5%,
                #fd5949 45%, #d6249f 60%, #285AEB 90%);
        }
              @media only screen and (max-width: 600px) {
            .on-desktop {
              display: none;
            }
          
            .on-mobile {
              display: block;
            }
          }
        
          @media (min-width: 1025px) and (max-width: 1280px) {
            .on-desktop {
              display: block;
            }
          
            .on-mobile {
              display: none;
            }
          }
        
      /* ===============================
         NEWSLETTER INPUT
      ================================ */
          .footer-widget {
            padding-left: 5px !important;
            padding-right: 5px !important;
          }
        
          .email-container {
            max-width: 100%;
            margin: 0 auto;
          }
        
          .email-label {
            display: block;
            margin-bottom: 10px;
            font-size: 18px;
            color: #333;
          }
        
          .email-form {
            display: flex;
            border: 1px solid #ccc;
            border-radius: 16px;
            padding: 6px;
            background: white;
          }
        
          .email-form input[type="email"] {
            flex: 1;
            min-width: 100px;
            padding: 16px;
            border: none;
            outline: none;
            font-size: 16px;
          }
        
          .email-form button {
            padding: 12px 20px;
            background-color: #fff;
            font-weight: bold;
            font-size: 16px;
            border: 1px solid #ccc;
            border-radius: 12px;
            cursor: pointer;
            transition: background 0.2s ease;
          }
        
          .email-form button:hover {
            background-color: rgb(215, 211, 211);
          }
        
      /* ===============================
   EXTRA SMALL DEVICES (≤360px)
================================ */
@media (max-width: 360px) {
    footer {
        padding: 25px 0;
    }

    footer h5 {
        font-size: 20px;
    }

    footer p {
        font-size: 14px;
        line-height: 1.6;
    }

    footer img {
        max-width: 180px;
    }

    .fa,
    .fa-brands {
        width: 36px;
        height: 36px;
        font-size: 18px;
    }

    .email-form input[type="email"] {
        padding: 12px;
        font-size: 14px;
    }

    .email-form button {
        padding: 10px 14px;
        font-size: 14px;
    }
}

/* ===============================
   SMALL MOBILE (≤480px)
================================ */
@media (max-width: 480px) {
    footer {
        padding: 30px 0;
    }

    footer .row {
        gap: 20px;
    }

    footer img {
        max-width: 200px;
    }

    .email-form {
        flex-direction: column;
        gap: 10px;
    }

    .email-form button {
        width: 100%;
    }
}

/* ===============================
   MOBILE / PHABLET (≤600px)
================================ */
@media (max-width: 600px) {
    footer h5 {
        font-size: 22px;
    }

    footer p {
        font-size: 15px;
    }

    .contact-widget p {
        gap: 8px;
    }
}

/* ===============================
   TABLET (≤768px)
================================ */
@media (max-width: 768px) {
    footer {
        text-align: center;
    }

    footer .col-md-3 {
        flex: 0 0 100%;
        max-width: 100%;
        margin-bottom: 30px;
    }

    .contact-widget p {
        justify-content: center;
    }

    .email-container {
        max-width: 90%;
        margin: auto;
    }
}

/* ===============================
   SMALL LAPTOP (≤1024px)
================================ */
@media (max-width: 1024px) {
    footer .col-md-3 {
        flex: 0 0 50%;
        max-width: 50%;
        margin-bottom: 30px;
    }

    footer h5 {
        font-size: 23px;
    }
}

/* ===============================
   DESKTOP (≥1200px)
================================ */
@media (min-width: 1200px) {
    footer .col-md-3 {
        flex: 0 0 20%;
        max-width: 20%;
    }

    footer h5 {
        font-size: 25px;
    }

    footer p {
        font-size: 16px;
    }
}

/* ===============================
   EXTRA LARGE / 2XL (≥1440px)
================================ */
@media (min-width: 1440px) {
    footer {
        padding: 40px 0;
    }

    footer img {
        max-width: 240px;
    }

    footer h5 {
        font-size: 26px;
    }

    footer p {
        font-size: 17px;
    }

    .fa,
    .fa-brands {
        width: 46px;
        height: 46px;
        font-size: 22px;
    }
}

/* ===============================
   ULTRA WIDE / 4K (≥1800px)
================================ */
@media (min-width: 1800px) {
    footer {
        padding: 50px 0;
    }

    footer img {
        max-width: 260px;
    }

    footer h5 {
        font-size: 28px;
    }

    footer p {
        font-size: 18px;
    }

    footer .row {
        max-width: 1600px;
        margin: auto;
    }
}

    </style>
  </head>
  <body>


    <footer class="bg-white border-top mb-5">
      <div class="container">
        <div class="row">

          <!-- Logo Section -->
          <div class="col-md-3 mb-3 mt-5">
            <a href="http://www.spacece.in">
              <img src="assets/img/SpacECELogo.jpg" class="img img-fluid img-thumbnail img-circle" alt="Logo" style="width: 240px; height:240px; border:none; margin-top:-30px !important;" />
            </a>
          </div>

          <!-- Contact Section -->
          <div class="col-md-3 mb-3 mt-5 text-start">
            <div class="contact-widget" style="color: black;">
              <h5 style="font-size: 20px;">Contact Us</h5>
              <p class="mb-3 fs-6"style="color: black;"><i class="fa-solid fa-phone text-warning me-2"></i> +91 90963 05648</p>
              <p class="mb-3 fs-6"style="color: black;"><i class="fas fa-envelope text-warning me-2"></i> events@spaceece.co</p>
              <p class="mb-3 fs-6"style="color: black;"><i class="fas fa-map-marker-alt text-warning me-2"></i> SPACE-ECE</p>
              <p class="mb-3 fs-6"style="color: black;"><i class="f as fa-clock text-warning me-2"></i> Mon - Sat 8 AM - 6 PM</p>

            </div>
          </div>

          <!-- Health Message + Social Media -->
          <div class="col-md-3 mb-3 mt-5 text-start" >
            <h5 class="text-warning" style="font-size:20px;">Still delaying treatment for your child's health concerns?</h5>
            <p class="mb-3 fs-6" style="color: black;">Connect with India’s top doctors online, today!</p>
            <h5 style="font-size:20px">Our Socials</h6>
              <div>
                <a href="https://www.facebook.com/SpacECEIn" target="_blank" class="text-dark me-3"><i class="fa-brands fa-facebook "></i></a>
                <a href="https://twitter.com/" target="_blank" class="text-dark me-3"><i class="fa-brands fa-twitter "></i></a>
                <a href="https://www.linkedin.com/company/spacece-co/" target="_blank" class="text-dark me-3"><i class="fa-brands fa-linkedin "></i></a>
                <a href="https://www.instagram.com/spacece.in/" target="_blank" class="text-dark"><i class="fa-brands fa-instagram "></i></a>
              </div>

          </div>

          <!-- Newsletter Section -->
          <div class="col-md-3 mb-3 mt-5 text-start">
            <h5 style="font: size 20px;">Subscribe To Our Newsletter</h5>
            <p class="mb-3 fs-6" style="color: black;">Subscribe to our newsletter to get updates, offers and discounts.</p>

            <div class="email-container">
              <label class="email-label fs-6" for="email" onblur="validateEmail(this.email.value)">Enter your email -</label>
              <form id="sub" class="email-form">
                <input type="email" id="email" placeholder="Email here"  required />
                <button type="submit" id="subscribeBtn">Submit</button>
              </form>
            </div>

          </div>

        </div>
      </div>

    </footer>

    <script>
const BASE_URL = "https://hustle-7c68d043.mileswebhosting.com/spacece/api";

/* =====================================
   EMAIL VALIDATION
===================================== */
function isValidEmail(email) {
  const regex = /^[a-zA-Z0-9._%+-]+@(gmail\.com|yahoo\.com)$/i;
  return regex.test(email);
}

/* =====================================
   SUBSCRIBE NEWSLETTER
===================================== */
document.getElementById("sub").addEventListener("submit", async function (e) {
  e.preventDefault();

  const emailInput = document.getElementById("email");
  const email = emailInput.value.trim();
  const btn = document.getElementById("subscribeBtn");

  if (!isValidEmail(email)) {
    swal("Error!", "Please enter a valid Gmail or Yahoo email.", "error");
    return;
  }

  btn.disabled = true;
  btn.innerText = "Submitting...";

  try {
    const res = await fetch(`${BASE_URL}/subscribeNewsletter`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email })
    });

    const data = await res.json();

    if (data.status) {
      swal("Success!", data.message || "Subscribed successfully!", "success");
      emailInput.value = "";
    } else {
      swal("Error!", data.message || "Already subscribed!", "error");
    }

  } catch (error) {
    console.error(error);
    swal("Error!", "Server error. Please try again later.", "error");
  } finally {
    btn.disabled = false;
    btn.innerText = "Submit";
  }
});
</script>

  </body>
  </html>