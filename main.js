


let btn = document.getElementById("btn");
let ok = document.querySelector(".ok");
let form = document.getElementById("form");




// btn.addEventListener("click", function() {
//     form.style.opacity = "0";
//     setTimeout(() => {
//         form.style.display = "none";
//         ok.style.display = "flex";
//     }, 500);
//     setTimeout(() => {
//         ok.style.opacity = "1";
//     }, 600);

// });



































// بيانات الطلاب
const students = {
    "2025001": {
        password: "123456",
        name: "Ahmed"
    },
    "2025002": {
        password: "654321",
        name: "Ali"
    },
    "2025003": {
        password: "abcdef",
        name: "Mona"
    }
};
























// العناصر
const codeInput = document.getElementById("studentCode");
const passwordInput = document.getElementById("password");

// تعطيل الزر في البداية
btn.disabled = true;

// التحقق من امتلاء الحقول
function checkInputs() {
    if (
        codeInput.value.trim() !== "" &&
        passwordInput.value.trim() !== ""
    ) {
        btn.disabled = false;
    } else {
        btn.disabled = true;
    }
}

// عند الكتابة في الحقول
codeInput.addEventListener("input", checkInputs);
passwordInput.addEventListener("input", checkInputs);

// عند الضغط على زر الدخول
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const code = codeInput.value.trim();
    const password = passwordInput.value.trim();

    // التأكد من وجود الطالب
    if (!students[code]) {
        alert("كود الطالب غير صحيح");
        return;
    }

    // التأكد من كلمة المرور
    if (students[code].password !== password) {
        alert("كلمة المرور غير صحيحة");
        return;
    }

    // نجاح تسجيل الدخول
    // نجاح تسجيل الدخول
    // نجاح تسجيل الدخول
    // نجاح تسجيل الدخول
    // نجاح تسجيل الدخول
    // نجاح تسجيل الدخول
    // نجاح تسجيل الدخول
    // نجاح تسجيل الدخول


    form.style.opacity = "0";
    setTimeout(() => {
        form.style.display = "none";
        ok.style.display = "flex";
    }, 500);
    setTimeout(() => {
        ok.style.opacity = "1";
    }, 600);
});