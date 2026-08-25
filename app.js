// ========== RAHMATH.IT Solution – Main App JS ==========

// ---------- Mock Data ----------
const mockCustomers = [
  { id: 1, name: 'Aisha Rahman', email: 'aisha@email.com', phone: '+91 98765 43210', orders: 12, status: 'active' },
  { id: 2, name: 'Mohammed Khan', email: 'mkhan@biz.in', phone: '+91 91234 56789', orders: 8, status: 'active' },
  { id: 3, name: 'Priya Sharma', email: 'priya.s@gmail.com', phone: '+91 99887 76655', orders: 5, status: 'active' },
  { id: 4, name: 'Rajesh Kumar', email: 'rajesh@company.com', phone: '+91 97654 32109', orders: 3, status: 'inactive' },
  { id: 5, name: 'Fatima Begum', email: 'fatima@mail.com', phone: '+91 93456 78901', orders: 15, status: 'active' },
  { id: 6, name: 'Suresh Patel', email: 'suresh.p@outlook.com', phone: '+91 94567 89012', orders: 2, status: 'active' },
];

const mockProducts = [
  { id: 1, name: 'Wireless Mouse', sku: 'WM-001', category: 'Electronics', price: 599, stock: 45, status: 'active' },
  { id: 2, name: 'USB-C Cable 2m', sku: 'UC-002', category: 'Accessories', price: 299, stock: 8, status: 'low' },
  { id: 3, name: 'Laptop Stand', sku: 'LS-003', category: 'Accessories', price: 1299, stock: 22, status: 'active' },
  { id: 4, name: 'Mechanical Keyboard', sku: 'MK-004', category: 'Electronics', price: 3499, stock: 0, status: 'out' },
  { id: 5, name: 'Webcam HD', sku: 'WC-005', category: 'Electronics', price: 1899, stock: 5, status: 'low' },
  { id: 6, name: 'Notebook A5', sku: 'NB-006', category: 'Stationery', price: 149, stock: 120, status: 'active' },
  { id: 7, name: 'Power Bank 10000mAh', sku: 'PB-007', category: 'Electronics', price: 999, stock: 18, status: 'active' },
];

const mockInvoices = [
  { id: 'INV-1048', customer: 'Aisha Rahman', date: '2026-08-20', amount: 4599, status: 'paid' },
  { id: 'INV-1047', customer: 'Mohammed Khan', date: '2026-08-18', amount: 8790, status: 'paid' },
  { id: 'INV-1046', customer: 'Priya Sharma', date: '2026-08-15', amount: 2499, status: 'pending' },
  { id: 'INV-1045', customer: 'Fatima Begum', date: '2026-08-12', amount: 12500, status: 'paid' },
  { id: 'INV-1044', customer: 'Suresh Patel', date: '2026-08-10', amount: 1899, status: 'overdue' },
  { id: 'INV-1043', customer: 'Rajesh Kumar', date: '2026-08-08', amount: 3200, status: 'pending' },
];

const mockPayments = [
  { id: 'PAY-301', invoice: 'INV-1048', customer: 'Aisha Rahman', amount: 4599, method: 'UPI', date: '2026-08-20', status: 'paid' },
  { id: 'PAY-300', invoice: 'INV-1047', customer: 'Mohammed Khan', amount: 8790, method: 'Card', date: '2026-08-19', status: 'paid' },
  { id: 'PAY-299', invoice: 'INV-1045', customer: 'Fatima Begum', amount: 12500, method: 'Bank Transfer', date: '2026-08-13', status: 'paid' },
  { id: 'PAY-298', invoice: 'INV-1044', customer: 'Suresh Patel', amount: 1899, method: 'UPI', date: '2026-08-11', status: 'pending' },
];

// ---------- Theme ----------
function initTheme() {
  const saved = localStorage.getItem('rahmath_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('rahmath_theme', next);
  updateThemeIcon(next);
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('#themeToggle i');
  if (icon) {
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
}

// ---------- Navigation ----------
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const page = document.getElementById('page-' + pageId);
  if (page) page.classList.add('active');

  const nav = document.querySelector(`.nav-item[data-page="${pageId}"]`);
  if (nav) nav.classList.add('active');

  // Close mobile sidebar
  document.getElementById('sidebar')?.classList.remove('open');
}

// ---------- Toast ----------
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = 'toast show ' + type;
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ---------- Render Tables ----------
function renderCustomers() {
  const tbody = document.getElementById('customersTable');
  if (!tbody) return;
  tbody.innerHTML = mockCustomers.map(c => `
    <tr>
      <td><strong>${c.name}</strong></td>
      <td>${c.email}</td>
      <td>${c.phone}</td>
      <td>${c.orders}</td>
      <td><span class="badge-status ${c.status}">${c.status}</span></td>
      <td>
        <button class="btn btn-sm btn-outline">Edit</button>
      </td>
    </tr>
  `).join('');
}

function renderInventory() {
  const tbody = document.getElementById('inventoryTable');
  if (!tbody) return;
  tbody.innerHTML = mockProducts.map(p => `
    <tr>
      <td><strong>${p.name}</strong></td>
      <td>${p.sku}</td>
      <td>${p.category}</td>
      <td>₹${p.price.toLocaleString()}</td>
      <td>${p.stock}</td>
      <td><span class="badge-status ${p.status}">${p.status === 'out' ? 'Out of Stock' : p.status === 'low' ? 'Low Stock' : 'In Stock'}</span></td>
      <td>
        <button class="btn btn-sm btn-outline">Edit</button>
      </td>
    </tr>
  `).join('');
}

function renderInvoices() {
  const tbody = document.getElementById('invoicesTable');
  if (!tbody) return;
  tbody.innerHTML = mockInvoices.map(inv => `
    <tr>
      <td><strong>${inv.id}</strong></td>
      <td>${inv.customer}</td>
      <td>${inv.date}</td>
      <td>₹${inv.amount.toLocaleString()}</td>
      <td><span class="badge-status ${inv.status}">${inv.status}</span></td>
      <td>
        <button class="btn btn-sm btn-outline">View</button>
        <button class="btn btn-sm btn-outline">PDF</button>
      </td>
    </tr>
  `).join('');
}

function renderPayments() {
  const tbody = document.getElementById('paymentsTable');
  if (!tbody) return;
  tbody.innerHTML = mockPayments.map(p => `
    <tr>
      <td><strong>${p.id}</strong></td>
      <td>${p.invoice}</td>
      <td>${p.customer}</td>
      <td>₹${p.amount.toLocaleString()}</td>
      <td>${p.method}</td>
      <td>${p.date}</td>
      <td><span class="badge-status ${p.status}">${p.status}</span></td>
    </tr>
  `).join('');
}

function renderRecentInvoices() {
  const tbody = document.getElementById('recentInvoices');
  if (!tbody) return;
  tbody.innerHTML = mockInvoices.slice(0, 5).map(inv => `
    <tr>
      <td><strong>${inv.id}</strong></td>
      <td>${inv.customer}</td>
      <td>₹${inv.amount.toLocaleString()}</td>
      <td><span class="badge-status ${inv.status}">${inv.status}</span></td>
    </tr>
  `).join('');
}

function renderLowStock() {
  const list = document.getElementById('lowStockList');
  if (!list) return;
  const low = mockProducts.filter(p => p.stock <= 10);
  list.innerHTML = low.map(p => `
    <li>
      <span>${p.name}</span>
      <span class="stock">${p.stock} left</span>
    </li>
  `).join('');
}

function renderTopLists() {
  const topCust = document.getElementById('topCustomers');
  const topProd = document.getElementById('topProducts');
  if (topCust) {
    topCust.innerHTML = mockCustomers
      .sort((a, b) => b.orders - a.orders)
      .slice(0, 5)
      .map((c, i) => `
        <li>
          <span class="rank-num">${i + 1}</span>
          <div>
            <strong>${c.name}</strong>
            <div style="font-size:0.8rem;color:var(--text-muted)">${c.orders} orders</div>
          </div>
        </li>
      `).join('');
  }
  if (topProd) {
    topProd.innerHTML = mockProducts
      .slice(0, 5)
      .map((p, i) => `
        <li>
          <span class="rank-num">${i + 1}</span>
          <div>
            <strong>${p.name}</strong>
            <div style="font-size:0.8rem;color:var(--text-muted)">₹${p.price}</div>
          </div>
        </li>
      `).join('');
  }
}

// ---------- Charts ----------
let salesChart, categoryChart, monthlyChart;

function initCharts() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const gridColor = isDark ? '#334155' : '#e2e8f0';
  const textColor = isDark ? '#94a3b8' : '#64748b';

  // Sales Chart
  const salesCtx = document.getElementById('salesChart');
  if (salesCtx) {
    if (salesChart) salesChart.destroy();
    salesChart = new Chart(salesCtx, {
      type: 'line',
      data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [{
          label: 'Revenue (₹)',
          data: [42000, 58000, 51000, 72000],
          borderColor: '#4f46e5',
          backgroundColor: 'rgba(79, 70, 229, 0.1)',
          fill: true,
          tension: 0.4,
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: gridColor }, ticks: { color: textColor } },
          y: { grid: { color: gridColor }, ticks: { color: textColor } }
        }
      }
    });
  }

  // Category Chart
  const catCtx = document.getElementById('categoryChart');
  if (catCtx) {
    if (categoryChart) categoryChart.destroy();
    categoryChart = new Chart(catCtx, {
      type: 'doughnut',
      data: {
        labels: ['Electronics', 'Accessories', 'Stationery'],
        datasets: [{
          data: [55, 30, 15],
          backgroundColor: ['#4f46e5', '#10b981', '#f59e0b'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom', labels: { color: textColor, padding: 16 } }
        }
      }
    });
  }

  // Monthly Chart
  const monCtx = document.getElementById('monthlyChart');
  if (monCtx) {
    if (monthlyChart) monthlyChart.destroy();
    monthlyChart = new Chart(monCtx, {
      type: 'bar',
      data: {
        labels: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
        datasets: [{
          label: 'Revenue',
          data: [145000, 168000, 152000, 189000, 210000, 248500],
          backgroundColor: '#4f46e5',
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: textColor } },
          y: { grid: { color: gridColor }, ticks: { color: textColor } }
        }
      }
    });
  }
}

// ---------- Invoice Generator ----------
function setupInvoiceForm() {
  const customerSelect = document.getElementById('invCustomer');
  if (customerSelect) {
    customerSelect.innerHTML = '<option value="">Select customer</option>' +
      mockCustomers.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  }

  // Set today as default date
  const today = new Date().toISOString().split('T')[0];
  const invDate = document.getElementById('invDate');
  const invDue = document.getElementById('invDue');
  if (invDate) invDate.value = today;
  if (invDue) {
    const due = new Date();
    due.setDate(due.getDate() + 15);
    invDue.value = due.toISOString().split('T')[0];
  }

  // Populate product selects
  document.querySelectorAll('.item-product').forEach(sel => {
    sel.innerHTML = '<option value="">Select product</option>' +
      mockProducts.map(p => `<option value="${p.id}" data-price="${p.price}">${p.name} – ₹${p.price}</option>`).join('');
  });

  // Add item button
  document.getElementById('addItemBtn')?.addEventListener('click', () => {
    const tbody = document.getElementById('invoiceItemsBody');
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>
        <select class="item-product">
          <option value="">Select product</option>
          ${mockProducts.map(p => `<option value="${p.id}" data-price="${p.price}">${p.name} – ₹${p.price}</option>`).join('')}
        </select>
      </td>
      <td><input type="number" class="item-qty" value="1" min="1" /></td>
      <td><input type="number" class="item-price" value="0" step="0.01" /></td>
      <td class="item-total">₹0.00</td>
      <td><button type="button" class="btn-icon remove-item"><i class="fas fa-trash"></i></button></td>
    `;
    tbody.appendChild(row);
    attachItemListeners(row);
  });

  // Existing rows
  document.querySelectorAll('#invoiceItemsBody tr').forEach(row => attachItemListeners(row));

  // Form submit
  document.getElementById('invoiceForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Invoice generated successfully! (PDF download simulated)', 'success');
    document.getElementById('invoiceGenerator').style.display = 'none';
    document.getElementById('invoicesList').style.display = 'block';
  });

  document.getElementById('saveDraft')?.addEventListener('click', () => {
    showToast('Draft saved!', 'success');
  });
}

function attachItemListeners(row) {
  const productSel = row.querySelector('.item-product');
  const qtyInput = row.querySelector('.item-qty');
  const priceInput = row.querySelector('.item-price');
  const totalCell = row.querySelector('.item-total');
  const removeBtn = row.querySelector('.remove-item');

  productSel?.addEventListener('change', () => {
    const price = productSel.selectedOptions[0]?.dataset.price || 0;
    priceInput.value = price;
    updateRowTotal();
  });

  qtyInput?.addEventListener('input', updateRowTotal);
  priceInput?.addEventListener('input', updateRowTotal);

  removeBtn?.addEventListener('click', () => {
    if (document.querySelectorAll('#invoiceItemsBody tr').length > 1) {
      row.remove();
      updateInvoiceTotals();
    }
  });

  function updateRowTotal() {
    const qty = parseFloat(qtyInput.value) || 0;
    const price = parseFloat(priceInput.value) || 0;
    totalCell.textContent = '₹' + (qty * price).toFixed(2);
    updateInvoiceTotals();
  }
}

function updateInvoiceTotals() {
  let subtotal = 0;
  document.querySelectorAll('#invoiceItemsBody tr').forEach(row => {
    const qty = parseFloat(row.querySelector('.item-qty')?.value) || 0;
    const price = parseFloat(row.querySelector('.item-price')?.value) || 0;
    subtotal += qty * price;
  });
  const tax = subtotal * 0.18;
  const total = subtotal + tax;
  document.getElementById('invSubtotal').textContent = '₹' + subtotal.toFixed(2);
  document.getElementById('invTax').textContent = '₹' + tax.toFixed(2);
  document.getElementById('invTotal').textContent = '₹' + total.toFixed(2);
}

// ---------- AI Assistant (Mock) ----------
function setupAI() {
  const chat = document.getElementById('aiChat');
  const input = document.getElementById('aiInput');
  const sendBtn = document.getElementById('aiSend');

  function addMessage(text, isUser = false) {
    const div = document.createElement('div');
    div.className = 'ai-message ' + (isUser ? 'user' : 'bot');
    div.innerHTML = `
      <div class="ai-avatar"><i class="fas ${isUser ? 'fa-user' : 'fa-robot'}"></i></div>
      <div class="ai-bubble">${text}</div>
    `;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
  }

  function handleAI(query) {
    const q = query.toLowerCase();
    let reply = "I'm a demo AI Assistant. In the full version I will connect to Grok / OpenAI and answer using your real business data.";

    if (q.includes('top') && q.includes('customer')) {
      reply = "Top customers by orders:<br>1. Fatima Begum (15 orders)<br>2. Aisha Rahman (12 orders)<br>3. Mohammed Khan (8 orders)";
    } else if (q.includes('low stock') || q.includes('stock')) {
      reply = "Low stock items:<br>• USB-C Cable 2m – 8 left<br>• Webcam HD – 5 left<br>• Mechanical Keyboard – OUT OF STOCK";
    } else if (q.includes('revenue') || q.includes('sales')) {
      reply = "This month's revenue so far: <strong>₹2,48,500</strong> (+12.5% vs last month). Strong performance in Electronics category.";
    } else if (q.includes('pending') || q.includes('invoice')) {
      reply = "Pending / Overdue invoices:<br>• INV-1046 – Priya Sharma – ₹2,499 (Pending)<br>• INV-1044 – Suresh Patel – ₹1,899 (Overdue)<br>• INV-1043 – Rajesh Kumar – ₹3,200 (Pending)";
    }

    setTimeout(() => addMessage(reply), 600);
  }

  sendBtn?.addEventListener('click', () => {
    const val = input.value.trim();
    if (!val) return;
    addMessage(val, true);
    input.value = '';
    handleAI(val);
  });

  input?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendBtn.click();
  });

  document.querySelectorAll('.suggestion').forEach(btn => {
    btn.addEventListener('click', () => {
      input.value = btn.textContent;
      sendBtn.click();
    });
  });
}

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  // Check auth
  const user = JSON.parse(localStorage.getItem('rahmath_user') || 'null');
  if (!user) {
    // Allow demo access without login for prototype
    // window.location.href = 'index.html';
  } else {
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userRole').textContent = user.role;
  }

  initTheme();

  // Theme toggle
  document.getElementById('themeToggle')?.addEventListener('click', () => {
    toggleTheme();
    // Re-init charts for new theme colors
    setTimeout(initCharts, 50);
  });

  // Sidebar navigation
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      showPage(item.dataset.page);
    });
  });

  // Mobile menu
  document.getElementById('menuToggle')?.addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('open');
  });
  document.getElementById('sidebarClose')?.addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
  });

  // Logout
  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    localStorage.removeItem('rahmath_user');
    window.location.href = 'index.html';
  });

  // New Invoice button
  document.getElementById('newInvoiceBtn')?.addEventListener('click', () => {
    document.getElementById('invoiceGenerator').style.display = 'block';
    document.getElementById('invoicesList').style.display = 'none';
  });
  document.getElementById('closeInvoiceForm')?.addEventListener('click', () => {
    document.getElementById('invoiceGenerator').style.display = 'none';
    document.getElementById('invoicesList').style.display = 'block';
  });

  // Render all data
  renderCustomers();
  renderInventory();
  renderInvoices();
  renderPayments();
  renderRecentInvoices();
  renderLowStock();
  renderTopLists();
  setupInvoiceForm();
  setupAI();
  initCharts();

  // Notification demo
  document.getElementById('notifBtn')?.addEventListener('click', () => {
    showToast('3 new notifications: 1 overdue invoice, 2 low stock alerts', 'success');
  });
});
