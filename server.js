const express = require("express");
const app = express();

app.use(express.json());

// база в памяти (потом сделаем норм)
let users = {};
let keys = [];

// генерация ключа (админ)
app.get("/generate", (req, res) => {
    let key = "SHAKE-" + Math.random().toString(36).substring(2,10).toUpperCase();
    keys.push(key);
    res.json({ key });
});

// регистрация
app.post("/register", (req, res) => {
    const { login, password } = req.body;

    if (users[login]) return res.json({ error: "exists" });

    users[login] = {
        password,
        premium: false
    };

    res.json({ success: true });
});

// логин
app.post("/login", (req, res) => {
    const { login, password } = req.body;

    if (!users[login] || users[login].password !== password)
        return res.json({ error: "wrong" });

    res.json({ success: true });
});

// активация ключа
app.post("/activate", (req, res) => {
    const { login, key } = req.body;

    if (!keys.includes(key))
        return res.json({ error: "invalid key" });

    users[login].premium = true;

    // удаляем ключ
    keys = keys.filter(k => k !== key);

    res.json({ success: true });
});

// проверка
app.get("/check", (req, res) => {
    const { login } = req.query;

    if (users[login] && users[login].premium) {
        res.json({ premium: true });
    } else {
        res.json({ premium: false });
    }
});

app.listen(3000, () => console.log("Server started"));
