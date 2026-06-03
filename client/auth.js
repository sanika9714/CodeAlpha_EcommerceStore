const API = 'http://localhost:5000/api';


async function register() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  
  if (!name || !email || !password) {
    showError('Please fill all fields');
    return;
  }

  try {
    const res = await fetch(`${API}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (res.ok) {
      showSuccess('Account created! Redirecting to login...');
      setTimeout(() => window.location = 'login.html', 1500);
    } else {
      showError(data.message || 'Registration failed');
    }
  } catch (err) {
    showError('Server error. Make sure backend is running.');
  }
}


async function login() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  
  if (!email || !password) {
    showError('Please fill all fields');
    return;
  }

  try {
    const res = await fetch(`${API}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      showSuccess('Login successful! Redirecting...');
      setTimeout(() => window.location = 'index.html', 1500);
    } else {
      showError(data.message || 'Login failed');
    }
  } catch (err) {
    showError('Server error. Make sure backend is running.');
  }
}


function showError(msg) {
  const err = document.getElementById('error-msg');
  const suc = document.getElementById('success-msg');
  err.textContent = msg;
  err.classList.remove('hidden');
  suc.classList.add('hidden');
}


function showSuccess(msg) {
  const suc = document.getElementById('success-msg');
  const err = document.getElementById('error-msg');
  suc.textContent = msg;
  suc.classList.remove('hidden');
  err.classList.add('hidden');
}