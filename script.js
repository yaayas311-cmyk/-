
/* =========================================
   MEDLAB ACADEMY - LOGIN JAVASCRIPT
========================================= */

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

const form = document.getElementById("loginForm");
const message = document.getElementById("message");

const studentNameInput = document.getElementById("studentName");
const rememberMe = document.getElementById("rememberMe");

const forgotPassword = document.getElementById("forgotPassword");
const createAccount = document.getElementById("createAccount");

/* =========================================
   MESSAGE FUNCTION
========================================= */

function showMessage(text, type = "info") {

    message.textContent = text;

    message.className = "message " + type;

}

/* =========================================
   PASSWORD VISIBILITY
========================================= */

togglePassword.addEventListener("click", function () {

    const isPassword = passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";

    togglePassword.textContent = isPassword ? "🙈" : "👁";

    togglePassword.setAttribute(
        "aria-label",
        isPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
    );

});

/* =========================================
   REMEMBER STUDENT NAME
========================================= */

window.addEventListener("DOMContentLoaded", function () {

    const savedName = localStorage.getItem("medlab_student_name");

    if (savedName) {

        studentNameInput.value = savedName;

    }

});

/* =========================================
   LOGIN FORM
========================================= */

form.addEventListener("submit", function (event) {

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

    /*
       DEMO LOGIN ONLY

       This is a demonstration interface.
       Real authentication requires a backend/database.
    */

    showMessage(
        "أهلاً " + name + "، تم إدخال بيانات الدخول بنجاح. سيتم تفعيل نظام الدخول الحقيقي لاحقاً.",
        "success"
    );

});

/* =========================================
   FORGOT PASSWORD
========================================= */

forgotPassword.addEventListener("click", function () {

    showMessage(
        "استعادة رمز الدخول ستكون متاحة بعد ربط نظام الحسابات.",
        "info"
    );

});

/* =========================================
   CREATE ACCOUNT
========================================= */

createAccount.addEventListener("click", function () {

    showMessage(
        "إنشاء الحساب سيتم تفعيله في المرحلة التالية من تطوير المنصة.",
        "info"
    );

});
