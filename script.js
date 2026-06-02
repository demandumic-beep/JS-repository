function go(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(page).classList.add('active');
}

/* AUTH */
function openAuth() {
  document.getElementById("auth").classList.add("show");
}

function closeAuth() {
  document.getElementById("auth").classList.remove("show");
}

/* REGISTER */
function register() {
  let u = document.getElementById("username").value;
  let p = document.getElementById("password").value;

  if (!u || !p) {
    document.getElementById("msg").innerText = "⚠️ Заповни всі поля";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let exists = users.find(user => user.u === u);
  if (exists) {
    document.getElementById("msg").innerText = "⚠️ Користувач вже існує";
    return;
  }

  users.push({ u, p });
  localStorage.setItem("users", JSON.stringify(users));

  document.getElementById("msg").innerText = "✨ Реєстрація успішна!";
}

/* LOGIN */
function login() {
  let u = document.getElementById("username").value;
  let p = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  let found = users.find(user => user.u === u && user.p === p);

  if (found) {
    localStorage.setItem("currentUser", JSON.stringify(found));
    document.getElementById("msg").innerText = "🔥 Вхід успішний!";
    setTimeout(closeAuth, 700);
  } else {
    document.getElementById("msg").innerText = "❌ Невірні дані";
  }
}