import { setToken } from './api.js';

const form = document.getElementById('login-form');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  try {
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (data.token) {
      setToken(data.token);
      localStorage.setItem('token', data.token); // ذخیره توکن
      window.location.href = 'buildings.html';
    } else {
      alert(data.error || 'خطا در ورود');
    }
  } catch (err) {
    console.error(err);
    alert('خطا در اتصال به سرور');
  }
});
