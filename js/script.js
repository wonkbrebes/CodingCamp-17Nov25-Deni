// Jalankan setelah halaman selesai dimuat
document.addEventListener("DOMContentLoaded", function () {
  // 1. Ucapan "Hi Name" di Home
  const heroNameSpan = document.getElementById("hero-name");
  const visitorName = prompt("Please enter your name:") || "Guest";
  heroNameSpan.textContent = visitorName;

  // 2. Form & Validasi
  const form = document.getElementById("contactForm");

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const messageInput = document.getElementById("message");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const phoneError = document.getElementById("phoneError");
  const messageError = document.getElementById("messageError");

  // elemen preview
  const previewEmpty = document.getElementById("previewEmpty");
  const previewCard = document.getElementById("previewCard");
  const previewName = document.getElementById("previewName");
  const previewEmail = document.getElementById("previewEmail");
  const previewPhone = document.getElementById("previewPhone");
  const previewMessage = document.getElementById("previewMessage");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // cegah submit asli

    // reset error
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    messageError.textContent = "";

    let valid = true;

    // NAME
    if (!nameInput.value.trim()) {
      nameError.textContent = "Name is required.";
      valid = false;
    }

    // EMAIL
    const emailValue = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValue) {
      emailError.textContent = "Email is required.";
      valid = false;
    } else if (!emailPattern.test(emailValue)) {
      emailError.textContent = "Please enter a valid email.";
      valid = false;
    }

    // PHONE
    const phoneValue = phoneInput.value.trim();
    const phonePattern = /^[0-9]{8,15}$/; // hanya angka 8-15 digit
    if (!phoneValue) {
      phoneError.textContent = "Phone number is required.";
      valid = false;
    } else if (!phonePattern.test(phoneValue)) {
      phoneError.textContent = "Phone must be 8–15 digits.";
      valid = false;
    }

    // MESSAGE
    if (!messageInput.value.trim()) {
      messageError.textContent = "Message is required.";
      valid = false;
    }

    if (!valid) return;

    // 3. Tampilkan nilai ke HTML (preview)
    previewName.textContent = nameInput.value;
    previewEmail.textContent = emailInput.value;
    previewPhone.textContent = phoneInput.value;
    previewMessage.textContent = messageInput.value;

    previewEmpty.classList.add("hidden");
    previewCard.classList.remove("hidden");

    // optional: reset form
    form.reset();

    alert("Your message has been submitted!");
  });
});
