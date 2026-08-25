// ========== RAHMATH.IT Solution – Full App JS ==========

let customers = [
  { id: 1, name: 'Aisha Rahman', email: 'aisha@email.com', phone: '+91 98765 43210', orders: 12, status: 'active' },
  { id: 2, name: 'Mohammed Khan', email: 'mkhan@biz.in', phone: '+91 91234 56789', orders: 8, status: 'active' },
  { id: 3, name: 'Priya Sharma', email: 'priya.s@gmail.com', phone: '+91 99887 76655', orders: 5, status: 'active' },
  { id: 4, name: 'Rajesh Kumar', email: 'rajesh@company.com', phone: '+91 97654 32109', orders: 3, status: 'inactive' },
  { id: 5, name: 'Fatima Begum', email: 'fatima@mail.com', phone: '+91 93456 78901', orders: 15, status: 'active' },
  { id: 6, name: 'Suresh Patel', email: 'suresh.p@outlook.com', phone: '+91 94567 89012', orders: 2, status: 'active' },
];

let products = [
  { id: 1, name: 'Wireless Mouse', sku: 'WM-001', category: 'Electronics', price: 599, stock: 45, status: 'active' },
  { id: 2, name: 'USB-C Cable 2m', sku: 'UC-002', category: 'Accessories', price: 299, stock: 8, status: 'low' },
  { id: 3, name: 'Laptop Stand', sku: 'LS-003', category: 'Accessories', price: 1299, stock: 22, status: 'active' },
  { id: 4, name: 'Mechanical Keyboard', sku: 'MK-004', category: 'Electronics', price: 3499, stock: 0, status: 'out' },
  { id: 5, name: 'Webcam HD', sku: 'WC-005', category: 'Electronics', price: 1899, stock: 5, status: 'low' },
  { id: 6, name: 'Notebook A5', sku: 'NB-006', category: 'Stationery', price: 149, stock: 120, status: 'active' },
  { id: 7, name: 'Power Bank 10000mAh', sku: 'PB-007', category: 'Electronics', price: 999, stock: 18, status: 'active' },
];

let invoices = [
  { id: 'INV-1048', customer: 'Aisha Rahman', date: '2026-08-20', amount: 4599, status: 'paid' },
  { id: 'INV-1047', customer: 'Mohammed Khan', date: '2026-08-18', amount: 8790, status: 'paid' },
  { id: 'INV-1046', customer: 'Priya Sharma', date: '2026-08-15', amount: 2499, status: 'pending' },
  { id: 'INV-1045', customer: 'Fatima Begum', date: '2026-08-12', amount: 12500, status: 'paid' },
  { id: 'INV-1044', customer: 'Suresh Patel', date: '2026-08-10', amount: 1899, status: 'overdue' },
  { id: 'INV-1043', customer: 'Rajesh Kumar', date: '2026-08-08', amount: 3200, status: 'pending' },
];

const payments = [
  { id: 'PAY-301', invoice: 'INV-1048', customer: 'Aisha Rahman', amount: 4599, method: 'UPI', date: '2026-08-20', status: 'paid' },
  { id: 'PAY-300', invoice: 'INV-1047', customer: 'Mohammed Khan', amount: 8790, method: 'Card', date: '2026-08-19', status: 'paid' },
  { id: 'PAY-299', invoice: 'INV-1045', customer: 'Fatima Begum', amount: 12500, method: 'Bank Transfer', date: '2026-08-13', status: 'paid' },
  { id: 'PAY-298', invoice: 'INV-1044', customer: 'Suresh Patel', amount: 1899, method: 'UPI', date: '2026-08-11', status: 'pending' },
];

const activities = [
  { icon: 'green', text: 'Invoice INV-1048 marked as Paid', time: '2 hours ago', user: 'System' },
  { icon: 'blue', text: 'New customer Aisha Rahman added', time: '5 hours ago', user: 'Admin' },
  { icon: 'orange', text: 'Low stock alert: USB-C Cable (8 left)', time: 'Yesterday', user: 'System' },
  { icon: 'purple', text: 'Invoice INV-1046 created for Priya Sharma', time: '2 days ago', user: 'Admin' },
  { icon: 'green', text: 'Payment received Rs 12,500 from Fatima Begum', time: '3 days ago', user: 'System' },
  { icon: 'blue', text: 'Product Mechanical Keyboard stock updated to 0', time: '4 days ago', user: 'Staff' },
];

const notifications = [
  { id: 1, text: 'Invoice INV-1044 is overdue (Rs 1,899)', time: '1 hour ago', unread: true },
  { id: 2, text: 'Low stock: Webcam HD (5 left)', time: '3 hours ago', unread: true },
  { id: 3, text: 'New payment received from Mohammed Khan', time: 'Yesterday', unread: true },
  { id: 4, text: 'Invoice INV-1048 paid successfully', time: '2 days ago', unread: false },
];

function initTheme() {
  const saved = localStorage.getItem('rahmath_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);
  const sel = document.getElementById('settingsTheme');
  if (sel) sel.value = saved;
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('rahmath_theme', next);
  updateThemeIcon(next);
  const sel = document.getElementById('settingsTheme');
  if (sel) sel.value = next;
  setTimeout(initCharts, 50);
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('#themeToggle i');
  if (icon) icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const page = document.getElementById('page-' + pageId);
  if (page) page.classList.add('active');
  const nav = document.querySelector('.nav-item[data-page="' + pageId + '"]');
  if (nav) nav.classList.add('active');
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('notifDropdown')?.classList.remove('show');
}

function showToast(message, type) {
  type = type || 'success';
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = 'toast show ' + type;
  setTimeout(function() { toast.classList.remove('show'); }, 3200);
}

function exportCSV(filename, rows) {
  if (!rows.length) return showToast('No data to export', 'error');
  const headers = Object.keys(rows[0]);
  const csv = [headers.join(',')].concat(
    rows.map(function(r) {
      return headers.map(function(h) {
        return '"' + String(r[h] != null ? r[h] : '').replace(/"/g, '""') + '"';
      }).join(',');
    })
  ).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  showToast('CSV downloaded: ' + filename);
}

function getStockStatus(p) {
  if (p.stock <= 0) return 'out';
  if (p.stock <= 10) return 'low';
  return 'active';
}

function renderCustomers(filter, status) {
  filter = filter || '';
  status = status || '';
  const tbody = document.getElementById('customersTable');
  if (!tbody) return;
  var list = customers.filter(function(c) {
    var matchSearch = !filter || c.name.toLowerCase().indexOf(filter) !== -1 || c.email.toLowerCase().indexOf(filter) !== -1 || (c.phone || '').indexOf(filter) !== -1;
    var matchStatus = !status || c.status === status;
    return matchSearch && matchStatus;
  });
  tbody.innerHTML = list.map(function(c) {
    return '<tr><td><strong>' + c.name + '</strong></td><td>' + c.email + '</td><td>' + (c.phone || '—') + '</td><td>' + c.orders + '</td><td><span class="badge-status ' + c.status + '">' + c.status + '</span></td><td><button class="btn btn-sm btn-outline" onclick="showToast(\'Edit feature coming soon\')">Edit</button></td></tr>';
  }).join('') || '<tr><td colspan="6" style="text-align:center;color:var(--text-muted)">No customers found</td></tr>';
  var countEl = document.getElementById('customerCount');
  if (countEl) countEl.textContent = 'Showing ' + list.length + ' of ' + customers.length + ' customers';
  var stat = document.getElementById('statCustomers');
  if (stat) stat.textContent = customers.length;
}

function renderInventory(filter, stock) {
  filter = filter || '';
  stock = stock || '';
  const tbody = document.getElementById('inventoryTable');
  if (!tbody) return;
  products.forEach(function(p) { p.status = getStockStatus(p); });
  var list = products.filter(function(p) {
    var matchSearch = !filter || p.name.toLowerCase().indexOf(filter) !== -1 || p.sku.toLowerCase().indexOf(filter) !== -1;
    var matchStock = !stock || p.status === stock;
    return matchSearch && matchStock;
  });
  tbody.innerHTML = list.map(function(p) {
    var statusLabel = p.status === 'out' ? 'Out of Stock' : p.status === 'low' ? 'Low Stock' : 'In Stock';
    return '<tr><td><strong>' + p.name + '</strong></td><td>' + p.sku + '</td><td>' + p.category + '</td><td>Rs ' + p.price.toLocaleString() + '</td><td>' + p.stock + '</td><td><span class="badge-status ' + p.status + '">' + statusLabel + '</span></td><td><button class="btn btn-sm btn-outline" onclick="showToast(\'Edit feature coming soon\')">Edit</button></td></tr>';
  }).join('') || '<tr><td colspan="7" style="text-align:center;color:var(--text-muted)">No products found</td></tr>';
  var countEl = document.getElementById('productCount');
  if (countEl) countEl.textContent = 'Showing ' + list.length + ' of ' + products.length + ' products';
  var stat = document.getElementById('statProducts');
  if (stat) stat.textContent = products.length;
}

function renderInvoices(filter, status) {
  filter = filter || '';
  status = status || '';
  const tbody = document.getElementById('invoicesTable');
  if (!tbody) return;
  var list = invoices.filter(function(inv) {
    var matchSearch = !filter || inv.id.toLowerCase().indexOf(filter) !== -1 || inv.customer.toLowerCase().indexOf(filter) !== -1;
    var matchStatus = !status || inv.status === status;
    return matchSearch && matchStatus;
  });
  tbody.innerHTML = list.map(function(inv) {
    return '<tr><td><strong>' + inv.id + '</strong></td><td>' + inv.customer + '</td><td>' + inv.date + '</td><td>Rs ' + inv.amount.toLocaleString() + '</td><td><span class="badge-status ' + inv.status + '">' + inv.status + '</span></td><td><button class="btn btn-sm btn-outline" onclick="showToast(\'View: ' + inv.id + '\')">View</button> <button class="btn btn-sm btn-outline" onclick="showToast(\'PDF simulated for ' + inv.id + '\')">PDF</button></td></tr>';
  }).join('') || '<tr><td colspan="6" style="text-align:center;color:var(--text-muted)">No invoices found</td></tr>';
  var countEl = document.getElementById('invoiceCount');
  if (countEl) countEl.textContent = 'Showing ' + list.length + ' of ' + invoices.length + ' invoices';
  var stat = document.getElementById('statInvoices');
  if (stat) stat.textContent = invoices.length;
}

function renderPayments() {
  const tbody = document.getElementById('paymentsTable');
  if (!tbody) return;
  tbody.innerHTML = payments.map(function(p) {
    return '<tr><td><strong>' + p.id + '</strong></td><td>' + p.invoice + '</td><td>' + p.customer + '</td><td>Rs ' + p.amount.toLocaleString() + '</td><td>' + p.method + '</td><td>' + p.date + '</td><td><span class="badge-status ' + p.status + '">' + p.status + '</span></td></tr>';
  }).join('');
}

function renderRecentInvoices() {
  const tbody = document.getElementById('recentInvoices');
  if (!tbody) return;
  tbody.innerHTML = invoices.slice(0, 5).map(function(inv) {
    return '<tr><td><strong>' + inv.id + '</strong></td><td>' + inv.customer + '</td><td>Rs ' + inv.amount.toLocaleString() + '</td><td><span class="badge-status ' + inv.status + '">' + inv.status + '</span></td></tr>';
  }).join('');
}

function renderLowStock() {
  const list = document.getElementById('lowStockList');
  if (!list) return;
  var low = products.filter(function(p) { return p.stock <= 10; });
  list.innerHTML = low.length ? low.map(function(p) {
    return '<li><span>' + p.name + '</span><span class="stock">' + p.stock + ' left</span></li>';
  }).join('') : '<li style="color:var(--text-muted)">No low stock items</li>';
}

function renderTopLists() {
  var topCust = document.getElementById('topCustomers');
  var topProd = document.getElementById('topProducts');
  if (topCust) {
    topCust.innerHTML = customers.slice().sort(function(a,b) { return b.orders - a.orders; }).slice(0,5).map(function(c,i) {
      return '<li><span class="rank-num">' + (i+1) + '</span><div><strong>' + c.name + '</strong><div style="font-size:0.8rem;color:var(--text-muted)">' + c.orders + ' orders</div></div></li>';
    }).join('');
  }
  if (topProd) {
    topProd.innerHTML = products.slice(0,5).map(function(p,i) {
      return '<li><span class="rank-num">' + (i+1) + '</span><div><strong>' + p.name + '</strong><div style="font-size:0.8rem;color:var(--text-muted)">Rs ' + p.price + '</div></div></li>';
    }).join('');
  }
}

function renderActivity() {
  const list = document.getElementById('activityList');
  if (!list) return;
  list.innerHTML = activities.map(function(a) {
    var iconClass = a.icon === 'green' ? 'check' : a.icon === 'blue' ? 'user-plus' : a.icon === 'orange' ? 'exclamation' : 'file-invoice';
    return '<li class="activity-item"><div class="activity-icon ' + a.icon + '"><i class="fas fa-' + iconClass + '"></i></div><div class="activity-text"><strong>' + a.text + '</strong><span>' + a.time + ' · ' + a.user + '</span></div></li>';
  }).join('');
}

function renderNotifications() {
  const list = document.getElementById('notifList');
  const badge = document.getElementById('notifBadge');
  if (!list) return;
  list.innerHTML = notifications.map(function(n) {
    return '<div class="notif-item ' + (n.unread ? 'unread' : '') + '" data-id="' + n.id + '">' + n.text + '<div class="time">' + n.time + '</div></div>';
  }).join('');
  var unread = notifications.filter(function(n) { return n.unread; }).length;
  if (badge) {
    badge.textContent = unread;
    badge.style.display = unread ? 'flex' : 'none';
  }
}

var salesChart, categoryChart, monthlyChart;

function initCharts() {
  var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  var gridColor = isDark ? '#334155' : '#e2e8f0';
  var textColor = isDark ? '#94a3b8' : '#64748b';

  var salesCtx = document.getElementById('salesChart');
  if (salesCtx) {
    if (salesChart) salesChart.destroy();
    salesChart = new Chart(salesCtx, {
      type: 'line',
      data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [{ label: 'Revenue', data: [42000, 58000, 51000, 72000], borderColor: '#4f46e5', backgroundColor: 'rgba(79,70,229,0.1)', fill: true, tension: 0.4, borderWidth: 2 }]
      },
      options: { responsive: true, plugins: { legend: { display: false } }, scales: { x: { grid: { color: gridColor }, ticks: { color: textColor } }, y: { grid: { color: gridColor }, ticks: { color: textColor } } } }
    });
  }

  var catCtx = document.getElementById('categoryChart');
  if (catCtx) {
    if (categoryChart) categoryChart.destroy();
    categoryChart = new Chart(catCtx, {
      type: 'doughnut',
      data: { labels: ['Electronics', 'Accessories', 'Stationery'], datasets: [{ data: [55, 30, 15], backgroundColor: ['#4f46e5', '#10b981', '#f59e0b'], borderWidth: 0 }] },
      options: { responsive: true, plugins: { legend: { position: 'bottom', labels: { color: textColor, padding: 16 } } } }
    });
  }

  var monCtx = document.getElementById('monthlyChart');
  if (monCtx) {
    if (monthlyChart) monthlyChart.destroy();
    monthlyChart = new Chart(monCtx, {
      type: 'bar',
      data: { labels: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'], datasets: [{ label: 'Revenue', data: [145000, 168000, 152000, 189000, 210000, 248500], backgroundColor: '#4f46e5', borderRadius: 6 }] },
      options: { responsive: true, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: textColor } }, y: { grid: { color: gridColor }, ticks: { color: textColor } } } }
    });
  }
}

function setupInvoiceForm() {
  var customerSelect = document.getElementById('invCustomer');
  if (customerSelect) {
    customerSelect.innerHTML = '<option value="">Select customer</option>' + customers.map(function(c) { return '<option value="' + c.id + '">' + c.name + '</option>'; }).join('');
  }
  var today = new Date().toISOString().split('T')[0];
  var invDate = document.getElementById('invDate');
  var invDue = document.getElementById('invDue');
  if (invDate) invDate.value = today;
  if (invDue) { var due = new Date(); due.setDate(due.getDate() + 15); invDue.value = due.toISOString().split('T')[0]; }
  document.querySelectorAll('.item-product').forEach(function(sel) {
    sel.innerHTML = '<option value="">Select product</option>' + products.map(function(p) { return '<option value="' + p.id + '" data-price="' + p.price + '">' + p.name + ' – Rs ' + p.price + '</option>'; }).join('');
  });

  document.getElementById('addItemBtn')?.addEventListener('click', function() {
    var tbody = document.getElementById('invoiceItemsBody');
    var row = document.createElement('tr');
    row.innerHTML = '<td><select class="item-product"><option value="">Select product</option>' + products.map(function(p) { return '<option value="' + p.id + '" data-price="' + p.price + '">' + p.name + ' – Rs ' + p.price + '</option>'; }).join('') + '</select></td><td><input type="number" class="item-qty" value="1" min="1" /></td><td><input type="number" class="item-price" value="0" step="0.01" /></td><td class="item-total">Rs 0.00</td><td><button type="button" class="btn-icon remove-item"><i class="fas fa-trash"></i></button></td>';
    tbody.appendChild(row);
    attachItemListeners(row);
  });

  document.querySelectorAll('#invoiceItemsBody tr').forEach(function(row) { attachItemListeners(row); });

  document.getElementById('invoiceForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    var custId = document.getElementById('invCustomer').value;
    var cust = customers.find(function(c) { return c.id == custId; });
    if (!cust) return showToast('Please select a customer', 'error');
    var totalText = document.getElementById('invTotal').textContent;
    var amount = parseFloat(totalText.replace(/[Rs,\s]/g, '')) || 0;
    if (amount <= 0) return showToast('Add at least one item', 'error');
    var newId = 'INV-' + (1049 + invoices.length);
    var st = document.getElementById('invStatus').value;
    invoices.unshift({ id: newId, customer: cust.name, date: document.getElementById('invDate').value, amount: Math.round(amount), status: st === 'paid' ? 'paid' : st === 'sent' ? 'pending' : 'draft' });
    activities.unshift({ icon: 'purple', text: 'Invoice ' + newId + ' created for ' + cust.name, time: 'Just now', user: 'Admin' });
    renderInvoices();
    renderRecentInvoices();
    renderActivity();
    showToast('Invoice ' + newId + ' generated successfully!');
    document.getElementById('invoiceGenerator').style.display = 'none';
    document.getElementById('invoicesList').style.display = 'block';
  });

  document.getElementById('saveDraft')?.addEventListener('click', function() { showToast('Draft saved!'); });
}

function attachItemListeners(row) {
  var productSel = row.querySelector('.item-product');
  var qtyInput = row.querySelector('.item-qty');
  var priceInput = row.querySelector('.item-price');
  var totalCell = row.querySelector('.item-total');
  var removeBtn = row.querySelector('.remove-item');

  function updateRowTotal() {
    var qty = parseFloat(qtyInput.value) || 0;
    var price = parseFloat(priceInput.value) || 0;
    totalCell.textContent = 'Rs ' + (qty * price).toFixed(2);
    updateInvoiceTotals();
  }

  productSel?.addEventListener('change', function() {
    var price = productSel.selectedOptions[0]?.dataset.price || 0;
    priceInput.value = price;
    updateRowTotal();
  });
  qtyInput?.addEventListener('input', updateRowTotal);
  priceInput?.addEventListener('input', updateRowTotal);
  removeBtn?.addEventListener('click', function() {
    if (document.querySelectorAll('#invoiceItemsBody tr').length > 1) {
      row.remove();
      updateInvoiceTotals();
    }
  });
}

function updateInvoiceTotals() {
  var subtotal = 0;
  document.querySelectorAll('#invoiceItemsBody tr').forEach(function(row) {
    var qty = parseFloat(row.querySelector('.item-qty')?.value) || 0;
    var price = parseFloat(row.querySelector('.item-price')?.value) || 0;
    subtotal += qty * price;
  });
  var tax = subtotal * 0.18;
  document.getElementById('invSubtotal').textContent = 'Rs ' + subtotal.toFixed(2);
  document.getElementById('invTax').textContent = 'Rs ' + tax.toFixed(2);
  document.getElementById('invTotal').textContent = 'Rs ' + (subtotal + tax).toFixed(2);
}

function setupAI() {
  var chat = document.getElementById('aiChat');
  var input = document.getElementById('aiInput');
  var sendBtn = document.getElementById('aiSend');

  function addMessage(text, isUser) {
    var div = document.createElement('div');
    div.className = 'ai-message ' + (isUser ? 'user' : 'bot');
    div.innerHTML = '<div class="ai-avatar"><i class="fas ' + (isUser ? 'fa-user' : 'fa-robot') + '"></i></div><div class="ai-bubble">' + text + '</div>';
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
  }

  function handleAI(query) {
    var q = query.toLowerCase();
    var reply = "I'm a demo AI. In full version I connect to Grok / OpenAI with your real data.";
    if (q.indexOf('top') !== -1 && q.indexOf('customer') !== -1) {
      var top = customers.slice().sort(function(a,b) { return b.orders - a.orders; }).slice(0,5);
      reply = 'Top customers by orders:<br>' + top.map(function(c,i) { return (i+1) + '. ' + c.name + ' (' + c.orders + ' orders)'; }).join('<br>');
    } else if (q.indexOf('low stock') !== -1 || (q.indexOf('stock') !== -1 && q.indexOf('low') !== -1)) {
      var low = products.filter(function(p) { return p.stock <= 10; });
      reply = low.length ? 'Low stock items:<br>' + low.map(function(p) { return '• ' + p.name + ' – ' + p.stock + ' left'; }).join('<br>') : 'No low stock items right now.';
    } else if (q.indexOf('revenue') !== -1 || q.indexOf('sales') !== -1) {
      reply = "This month's revenue so far: <strong>Rs 2,48,500</strong> (+12.5% vs last month). Strong in Electronics.";
    } else if (q.indexOf('pending') !== -1 || (q.indexOf('invoice') !== -1 && q.indexOf('pending') !== -1)) {
      var pend = invoices.filter(function(i) { return i.status === 'pending' || i.status === 'overdue'; });
      reply = pend.length ? 'Pending / Overdue:<br>' + pend.map(function(i) { return '• ' + i.id + ' – ' + i.customer + ' – Rs ' + i.amount; }).join('<br>') : 'No pending invoices.';
    } else if (q.indexOf('product') !== -1) {
      reply = 'You currently have <strong>' + products.length + '</strong> products in inventory.';
    } else if (q.indexOf('customer') !== -1 && q.indexOf('total') !== -1) {
      reply = 'Total customers: <strong>' + customers.length + '</strong>';
    }
    setTimeout(function() { addMessage(reply); }, 500);
  }

  sendBtn?.addEventListener('click', function() {
    var val = input.value.trim();
    if (!val) return;
    addMessage(val, true);
    input.value = '';
    handleAI(val);
  });
  input?.addEventListener('keypress', function(e) { if (e.key === 'Enter') sendBtn.click(); });
  document.querySelectorAll('.suggestion').forEach(function(btn) {
    btn.addEventListener('click', function() { input.value = btn.textContent; sendBtn.click(); });
  });
}

function openModal(id) { document.getElementById(id)?.classList.add('show'); }
function closeModal(id) { document.getElementById(id)?.classList.remove('show'); }

document.addEventListener('DOMContentLoaded', function() {
  var user = JSON.parse(localStorage.getItem('rahmath_user') || 'null');
  if (user) {
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userRole').textContent = user.role;
    var initial = user.name.charAt(0).toUpperCase();
    document.getElementById('sidebarAvatar').textContent = initial;
    document.getElementById('headerAvatar').textContent = initial;
    document.getElementById('setName').value = user.name;
    document.getElementById('setEmail').value = user.email || '';
    document.getElementById('setRole').value = user.role;
    document.getElementById('welcomeText').textContent = 'Welcome back, ' + user.name.split(' ')[0] + "! Here's what's happening today.";
  }

  initTheme();
  document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
  document.getElementById('settingsTheme')?.addEventListener('change', function(e) {
    document.documentElement.setAttribute('data-theme', e.target.value);
    localStorage.setItem('rahmath_theme', e.target.value);
    updateThemeIcon(e.target.value);
    setTimeout(initCharts, 50);
  });

  document.querySelectorAll('.nav-item').forEach(function(item) {
    item.addEventListener('click', function(e) { e.preventDefault(); showPage(item.dataset.page); });
  });
  document.querySelectorAll('[data-goto]').forEach(function(el) {
    el.addEventListener('click', function(e) { e.preventDefault(); showPage(el.dataset.goto); });
  });

  document.getElementById('menuToggle')?.addEventListener('click', function() { document.getElementById('sidebar').classList.add('open'); });
  document.getElementById('sidebarClose')?.addEventListener('click', function() { document.getElementById('sidebar').classList.remove('open'); });
  document.getElementById('logoutBtn')?.addEventListener('click', function() {
    localStorage.removeItem('rahmath_user');
    window.location.href = 'index.html';
  });

  document.getElementById('notifBtn')?.addEventListener('click', function(e) {
    e.stopPropagation();
    document.getElementById('notifDropdown').classList.toggle('show');
  });
  document.getElementById('markAllRead')?.addEventListener('click', function() {
    notifications.forEach(function(n) { n.unread = false; });
    renderNotifications();
    showToast('All notifications marked as read');
  });
  document.addEventListener('click', function() { document.getElementById('notifDropdown')?.classList.remove('show'); });

  document.getElementById('newInvoiceBtn')?.addEventListener('click', function() {
    document.getElementById('invoiceGenerator').style.display = 'block';
    document.getElementById('invoicesList').style.display = 'none';
  });
  document.getElementById('dashNewInvoice')?.addEventListener('click', function() {
    showPage('invoices');
    setTimeout(function() { document.getElementById('newInvoiceBtn')?.click(); }, 50);
  });
  document.getElementById('closeInvoiceForm')?.addEventListener('click', function() {
    document.getElementById('invoiceGenerator').style.display = 'none';
    document.getElementById('invoicesList').style.display = 'block';
  });

  document.getElementById('customerSearch')?.addEventListener('input', function(e) {
    renderCustomers(e.target.value.toLowerCase(), document.getElementById('customerFilter').value);
  });
  document.getElementById('customerFilter')?.addEventListener('change', function(e) {
    renderCustomers(document.getElementById('customerSearch').value.toLowerCase(), e.target.value);
  });
  document.getElementById('productSearch')?.addEventListener('input', function(e) {
    renderInventory(e.target.value.toLowerCase(), document.getElementById('stockFilter').value);
  });
  document.getElementById('stockFilter')?.addEventListener('change', function(e) {
    renderInventory(document.getElementById('productSearch').value.toLowerCase(), e.target.value);
  });
  document.getElementById('invoiceSearch')?.addEventListener('input', function(e) {
    renderInvoices(e.target.value.toLowerCase(), document.getElementById('invoiceStatusFilter').value);
  });
  document.getElementById('invoiceStatusFilter')?.addEventListener('change', function(e) {
    renderInvoices(document.getElementById('invoiceSearch').value.toLowerCase(), e.target.value);
  });

  document.getElementById('exportCustomersBtn')?.addEventListener('click', function() { exportCSV('customers.csv', customers); });
  document.getElementById('exportProductsBtn')?.addEventListener('click', function() { exportCSV('products.csv', products); });
  document.getElementById('exportInvoicesBtn')?.addEventListener('click', function() { exportCSV('invoices.csv', invoices); });
  document.getElementById('exportPaymentsBtn')?.addEventListener('click', function() { exportCSV('payments.csv', payments); });
  document.getElementById('exportAnalyticsBtn')?.addEventListener('click', function() { showToast('Excel export simulated'); });

  document.getElementById('addCustomerBtn')?.addEventListener('click', function() { openModal('customerModal'); });
  document.getElementById('addProductBtn')?.addEventListener('click', function() { openModal('productModal'); });
  document.querySelectorAll('.modal-close').forEach(function(btn) {
    btn.addEventListener('click', function() { closeModal(btn.dataset.modal || btn.closest('.modal-overlay')?.id); });
  });
  document.querySelectorAll('.modal-overlay').forEach(function(ov) {
    ov.addEventListener('click', function(e) { if (e.target === ov) closeModal(ov.id); });
  });

  document.getElementById('customerForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    var name = document.getElementById('custName').value.trim();
    var email = document.getElementById('custEmail').value.trim();
    var phone = document.getElementById('custPhone').value.trim();
    var status = document.getElementById('custStatus').value;
    customers.push({ id: Date.now(), name: name, email: email, phone: phone, orders: 0, status: status });
    activities.unshift({ icon: 'blue', text: 'New customer ' + name + ' added', time: 'Just now', user: 'Admin' });
    renderCustomers();
    renderActivity();
    closeModal('customerModal');
    e.target.reset();
    showToast('Customer added successfully!');
  });

  document.getElementById('productForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    var name = document.getElementById('prodName').value.trim();
    var sku = document.getElementById('prodSku').value.trim();
    var category = document.getElementById('prodCategory').value;
    var price = parseFloat(document.getElementById('prodPrice').value) || 0;
    var stock = parseInt(document.getElementById('prodStock').value) || 0;
    products.push({ id: Date.now(), name: name, sku: sku, category: category, price: price, stock: stock, status: getStockStatus({ stock: stock }) });
    activities.unshift({ icon: 'green', text: 'Product ' + name + ' added to inventory', time: 'Just now', user: 'Admin' });
    renderInventory();
    renderLowStock();
    renderActivity();
    closeModal('productModal');
    e.target.reset();
    showToast('Product added successfully!');
  });

  document.getElementById('saveProfileBtn')?.addEventListener('click', function() {
    var name = document.getElementById('setName').value;
    var email = document.getElementById('setEmail').value;
    var user = JSON.parse(localStorage.getItem('rahmath_user') || '{}');
    user.name = name; user.email = email;
    localStorage.setItem('rahmath_user', JSON.stringify(user));
    document.getElementById('userName').textContent = name;
    document.getElementById('sidebarAvatar').textContent = name.charAt(0).toUpperCase();
    document.getElementById('headerAvatar').textContent = name.charAt(0).toUpperCase();
    showToast('Profile saved!');
  });

  renderCustomers();
  renderInventory();
  renderInvoices();
  renderPayments();
  renderRecentInvoices();
  renderLowStock();
  renderTopLists();
  renderActivity();
  renderNotifications();
  setupInvoiceForm();
  setupAI();
  initCharts();
});
