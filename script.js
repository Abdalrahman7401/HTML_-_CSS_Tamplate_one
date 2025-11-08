// اختار العناصر من الصفحة
const icon = document.querySelector(".links .icon");
const menu = document.querySelector(".header .links ul");

// لما المستخدم يضغط على الأيقونة
icon.addEventListener("click", () => {
    menu.classList.toggle("show");
});
