let tg = window.Telegram.WebApp;

tg.expand();

tg.MainButton.textColor = "#FFFFFF";
tg.MainButton.color = "#2cab37";

// Выбранная категория. Значения совпадают с кодами категорий в боте
// (callback_data главного меню): их бот получит через sendData.
let item = "";

const CATEGORIES = {
    btn1: { code: "процессоры", text: "Показать процессоры" },
    btn2: { code: "видеокарты", text: "Показать видеокарты" },
    btn3: { code: "память", text: "Показать оперативную память" },
    btn4: { code: "накопители", text: "Показать накопители" },
    btn5: { code: "платы", text: "Показать материнские платы" },
    btn6: { code: "питание", text: "Показать питание и охлаждение" },
    btn7: { code: "все", text: "Показать все комплектующие" }
};

function clearActive() {
    document.querySelectorAll(".btn").forEach(function (b) {
        b.classList.remove("active");
    });
}

Object.keys(CATEGORIES).forEach(function (id) {

    let button = document.getElementById(id);

    button.addEventListener("click", function () {

        // Повторное нажатие на уже выбранную кнопку снимает выбор
        if (tg.MainButton.isVisible && item === CATEGORIES[id].code) {
            tg.MainButton.hide();
            item = "";
            clearActive();
        }
        else {
            clearActive();
            button.classList.add("active");
            tg.MainButton.setText(CATEGORIES[id].text);
            item = CATEGORIES[id].code;
            tg.MainButton.show();
        }
    });
});

Telegram.WebApp.onEvent("mainButtonClicked", function () {
    tg.sendData(item);
});
