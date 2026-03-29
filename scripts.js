const avatarInput = document.getElementById("avatarInput");
const avatar = document.getElementById("avatar");

// загружаем сохранённый (если есть)
const savedAvatar = localStorage.getItem("avatar");
if (savedAvatar) {
    avatar.src = savedAvatar;
}

avatarInput.addEventListener("change", function () {
    const file = this.files[0];
    if (!file) return;

    // проверка
    if (!file.type.startsWith("image/")) {
        alert("Выбери картинку!");
        return;
    }

    // 🔥 работает даже без сервера
    const imageURL = URL.createObjectURL(file);

    avatar.src = imageURL;

    // пробуем сохранить (может не всегда сработать в file://)
    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            localStorage.setItem("avatar", e.target.result);
        } catch (e) {
            console.log("localStorage не сохранил (это нормально без сервера)");
        }
    };
    reader.readAsDataURL(file);
});