import { getRequest, postRequest, setToken } from './api.js';

// دریافت توکن از localStorage
const token = localStorage.getItem('token');
setToken(token);

const tableBody = document.getElementById('units-table-body');
const form = document.getElementById('add-unit-form');

// فرض می‌کنیم buildingId از query string یا localStorage گرفته می‌شود
const urlParams = new URLSearchParams(window.location.search);
const buildingId = urlParams.get('buildingId') || 1;

// بارگذاری واحدها
async function loadUnits() {
  const units = await getRequest(`/buildings/${buildingId}/units`);
  tableBody.innerHTML = '';
  units.forEach(u => {
    const row = `<tr>
      <td>${u.unit_number}</td>
      <td>${u.owner_name || '-'}</td>
      <td>${u.tenant_name || '-'}</td>
      <td>${u.area || '-'}</td>
    </tr>`;
    tableBody.innerHTML += row;
  });
}

// افزودن واحد جدید
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const unit_number = document.getElementById('unit-number').value;
  const owner_name = document.getElementById('owner-name').value;
  const tenant_name = document.getElementById('tenant-name').value;
  const area = document.getElementById('area').value;

  const res = await postRequest(`/buildings/${buildingId}/units`, { unit_number, owner_name, tenant_name, area });
  if (res.id) {
    alert('واحد با موفقیت اضافه شد');
    form.reset();
    loadUnits();
  } else {
    alert(res.error || 'خطا در افزودن واحد');
  }
});

// بارگذاری اولیه
loadUnits();
