const API_URL = 'http://localhost:5000/api/v1';

const authSection = document.getElementById('auth-section');
const dashboardSection = document.getElementById('dashboard-section');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const logoutBtn = document.getElementById('logout-btn');
const taskForm = document.getElementById('task-form');
const taskList = document.getElementById('task-list');
const notification = document.getElementById('notification');

let currentToken = localStorage.getItem('token');

// Helper to show notifications
function showNotification(msg, type = 'success') {
    notification.textContent = msg;
    notification.className = type;
    notification.style.display = 'block';
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// Check initial state
function init() {
    if (currentToken) {
        authSection.style.display = 'none';
        dashboardSection.style.display = 'block';
        fetchTasks();
    } else {
        authSection.style.display = 'block';
        dashboardSection.style.display = 'none';
        taskList.innerHTML = '';
    }
}

// Logout
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('token');
    currentToken = null;
    init();
});

init();

// ----------- AUTH LOGIC -----------

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
        const res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();

        if (res.ok) {
            localStorage.setItem('token', data.token);
            currentToken = data.token;
            showNotification('Login successful!', 'success');
            loginForm.reset();
            init(); // Go to dashboard
        } else {
            showNotification(data.message || 'Login failed', 'error');
        }
    } catch (err) {
        showNotification('Server error, please try again.', 'error');
    }
});

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const role = document.getElementById('reg-role').value;

    try {
        const res = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password, role })
        });
        const data = await res.json();

        if (res.ok) {
            showNotification('Registration successful! You can now log in.', 'success');
            registerForm.reset();
        } else {
            showNotification(data.message || 'Registration failed', 'error');
        }
    } catch (err) {
        showNotification('Server error, please try again.', 'error');
    }
});

function fetchTasks() {
    // Placeholder for now until backend is complete
    taskList.innerHTML = '<p>Loading tasks...</p>';
}
