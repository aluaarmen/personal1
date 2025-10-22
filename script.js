let users = [];

// Загружаем JSON с пользователями
fetch('users.json')
  .then(response => response.json())
  .then(data => {
    users = data;
  });

const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const loginContainer = document.getElementById('login-container');
const dashboard = document.getElementById('dashboard');
const errorMsg = document.getElementById('error-msg');
const welcome = document.getElementById('welcome');
const userEmail = document.getElementById('user-email');

// Проверка состояния входа через localStorage
window.onload = () => {
  const loggedUser = JSON.parse(localStorage.getItem('loggedUser'));
  if (loggedUser) {
    showDashboard(loggedUser);
  }
};

loginBtn.addEventListener('click', () => {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    localStorage.setItem('loggedUser', JSON.stringify(user));
    showDashboard(user);
  } else {
    errorMsg.textContent = 'Неверный логин или пароль!';
  }
});

logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('loggedUser');
  dashboard.classList.add('hidden');
  loginContainer.classList.remove('hidden');
});

function showDashboard(user) {
  loginContainer.classList.add('hidden');
  dashboard.classList.remove('hidden');
  welcome.textContent = `Добро пожаловать, ${user.name}!`;
  userEmail.textContent = `Ваш email: ${user.email}`;
}
