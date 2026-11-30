const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const form = document.getElementById("loginForm");
const message = document.getElementById("message");

togglePassword.addEventListener("click", () => {
  const show = passwordInput.type === "password";
  passwordInput.type = show ? "text" : "password";
  togglePassword.textContent = show ? "◎" : "◉";
  togglePassword.setAttribute("aria-label", show ? "إخفاء كلمة المرور" : "إظهار كلمة المرور");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("studentName").value.trim();
  const password = passwordInput.value.trim();
  if (!name || !password) {
    message.textContent = "يرجى إدخال اسم الطالب ورمز الدخول.";
    return;
  }
  // نموذج تجريبي فقط؛ المصادقة الحقيقية تحتاج Backend.
  message.textContent = `أهلاً ${name} — تم إدخال بيانات الدخول. سيتم ربط الدخول الحقيقي لاحقاً.`;
});

document.getElementById("forgotPassword").addEventListener("click", () => {
  message.textContent = "استعادة رمز الدخول ستكون متاحة بعد ربط نظام الحسابات.";
});
document.getElementById("createAccount").addEventListener("click", () => {
  message.textContent = "إنشاء الحساب سيتم تفعيله في المرحلة التالية.";
});
