import { getRequest, postRequest, setToken } from './api.js';

// دریافت توکن از localStorage
const token = localStorage.getItem('token');
setToken(token);

const tableBody = document.getElementById('buildings-table-body');
const form = document.getElementById('add-building-form');

// نمایش ساختمان‌ها
async function loadBuildings() {
  const buildings = await getRequest('/buildings');
  tableBody.innerHTML = '';
  buildings.forEach(b => {
    const row = `<tr>
      <td>${b.name}</td>
      <td>${b.address || '-'}</td>
    </tr>`;
    tableBody.innerHTML += row;
  });
}

// افزودن ساختمان جدید
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('building-name').value;
  const address = document.getElementById('building-address').value;
  const res = await postRequest('/buildings', { name, address });
  if (res.id) {
    alert('ساختمان با موفقیت اضافه شد');
    form.reset();
    loadBuildings();
  } else {
    alert(res.error || 'خطا در اضافه کردن ساختمان');
  }
});

// بارگذاری اولیه
loadBuildings();
