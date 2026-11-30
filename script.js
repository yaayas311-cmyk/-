// ==========================================
// MEDLAB ACADEMY - LOGIN SYSTEM
// ==========================================

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const form = document.getElementById("loginForm");

const message = document.getElementById("message");
const studentNameInput = document.getElementById("studentName");
const rememberMe = document.getElementById("rememberMe");


// ==========================================
// SHOW / HIDE PASSWORD
// ==========================================

togglePassword.addEventListener("click", () => {

    const showPassword = passwordInput.type === "password";

    passwordInput.type = showPassword ? "text" : "password";

    togglePassword.textContent = showPassword ? "◎" : "👁";

    togglePassword.setAttribute(
        "aria-label",
        showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
    );

});


// ==========================================
// MESSAGE SYSTEM
// ==========================================

function showMessage(text, type = "info") {

    message.textContent = text;

    message.className = "message";

    message.classList.add(type);

    message.style.display = "block";

}


// ==========================================
// REMEMBER STUDENT NAME
// ==========================================

window.addEventListener("DOMContentLoaded", () => {

    const savedName = localStorage.getItem("medlab_student_name");

    if (savedName) {

        studentNameInput.value = savedName;

        rememberMe.checked = true;

    }

});


// ==========================================
// LOGIN FORM
// ==========================================

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = studentNameInput.value.trim();

    const password = passwordInput.value.trim();

    if (!name || !password) {

        showMessage(
            "يرجى إدخال اسم الطالب ورمز الدخول.",
            "error"
        );

        return;

    }


    // REMEMBER STUDENT

    if (rememberMe.checked) {

        localStorage.setItem(
            "medlab_student_name",
            name
        );

    } else {

        localStorage.removeItem(
            "medlab_student_name"
        );

    }


    // DEMO LOGIN

    showMessage(
        `أهلاً ${name} 👋 تم إدخال بيانات الدخول بنجاح. نظام تسجيل الدخول الحقيقي سيتم ربطه لاحقاً.`,
        "success"
    );


    // Future:
    // Redirect to dashboard after real authentication

});


// ==========================================
// FORGOT PASSWORD
// ==========================================

document.getElementById("forgotPassword").addEventListener("click", () => {

    showMessage(
        "🔑 استعادة رمز الدخول ستكون متاحة بعد ربط نظام الحسابات.",
        "info"
    );

});


// ==========================================
// CREATE ACCOUNT
// ==========================================

document.getElementById("createAccount").addEventListener("click", () => {

    showMessage(
        "📝 إنشاء الحساب سيتم تفعيله في المرحلة التالية.",
        "info"
    );

});


// ==========================================
// ENTER KEY SUPPORT
// ==========================================

passwordInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        form.requestSubmit();

    }

});
