// js/api.js
const API_BASE = 'http://localhost:5000/api';
let token = ''; // مقدار JWT بعد از لاگین

export function setToken(newToken) {
  token = newToken;
}

export async function getRequest(path) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return res.json();
}

export async function postRequest(path, data) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });
  return res.json();
}

// مشابه برای PUT, DELETE
