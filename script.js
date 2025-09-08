document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("message").textContent = "تم إرسال الرسالة بنجاح! سنرد عليك قريبًا.";
});
