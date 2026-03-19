const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name");
    const phone = document.getElementById("phone");
    const pkg = document.getElementById("package");
    const success = document.getElementById("successMessage");

    const nameError = document.getElementById("nameError");
    const phoneError = document.getElementById("phoneError");
    const packageError = document.getElementById("packageError");

    let valid = true;

    if (name && !name.value.trim()) {
      nameError.textContent = "يرجى إدخال الاسم الكامل.";
      valid = false;
    } else {
      nameError.textContent = "";
    }

    if (phone && !/^[0-9+\s-]{7,}$/.test(phone.value.trim())) {
      phoneError.textContent = "يرجى إدخال رقم هاتف صحيح.";
      valid = false;
    } else {
      phoneError.textContent = "";
    }

    if (pkg && !pkg.value) {
      packageError.textContent = "يرجى اختيار الحزمة المطلوبة.";
      valid = false;
    } else {
      packageError.textContent = "";
    }

    if (valid) {
      success.textContent = "تم إرسال طلبك بنجاح. سيتواصل معك فريقنا قريبًا.";
      contactForm.reset();
    } else {
      success.textContent = "";
    }
  });
}
