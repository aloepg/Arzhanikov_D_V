document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("orderForm");

    form.addEventListener("submit", function(e) {
        e.preventDefault();

        let name = document.getElementById("username").value.trim();
        let email = document.getElementById("useremail").value.trim();
        let quantity = document.getElementById("quantity").value.trim();
        let password = document.getElementById("password").value.trim();

        let errors = [];

        if (name.length < 1) {
            errors.push("Укажите Имя");
        }

        if (!email.includes("@")) {
            errors.push("Некорректный email");
        }

        if (quantity <= 0) {
            errors.push("Введите Количество");
        }

        if (password.length < 4) {
            errors.push("Пароль должен быть минимум 4 символов");
        }

        if (errors.length > 0) {
            alert(errors.join("\n"));
            return;
        }

        document.getElementById("result").innerHTML =
            `<p>Имя: ${name}</p>
             <p>Email: ${email}</p>
             <p>Количество: ${quantity}</p>`;

        document.getElementById("result").style.color = "green";
        document.getElementById("header").style.background = "linear-gradient(to bottom, #ff7a9e 0%, #f85c7a 44%, #e63b5f 100%)";
    });

});