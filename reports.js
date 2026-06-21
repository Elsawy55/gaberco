/* منطق صفحة التقارير (reports.html) */

async function loadReports() {
  const stockTable = document.getElementById("stockTable");
  const salesTable = document.getElementById("salesTable");
  const lastUpdated = document.getElementById("lastUpdated");

  stockTable.innerHTML = `<tr><td colspan="3">جاري التحميل...</td></tr>`;
  salesTable.innerHTML = `<tr><td colspan="5">جاري التحميل...</td></tr>`;

  try {
    const data = await callN8n(ENDPOINTS.reports, "GET");

    // ---- المخزون ----
    if (data.inventory && data.inventory.length) {
      stockTable.innerHTML = data.inventory.map(row => `
        <tr>
          <td>${arabicWarehouse(row.Warehouse)}</td>
          <td>${arabicUnit(row.Unit)}</td>
          <td class="${Number(row.Quantity) < 10 ? 'stock-low' : ''}">${row.Quantity}</td>
        </tr>
      `).join("");
    } else {
      stockTable.innerHTML = `<tr><td colspan="3">لا توجد بيانات مخزون.</td></tr>`;
    }

    // ---- المبيعات ----
    if (data.invoices && data.invoices.length) {
      // أحدث فاتورة أولاً
      const rows = [...data.invoices].reverse();
      salesTable.innerHTML = rows.map(row => `
        <tr>
          <td>${row["Invoice No"]}</td>
          <td>${row["Date"]}</td>
          <td>${row["Customer Name"]}</td>
          <td>${row["Product"]}</td>
          <td>${row["Quantity"]} ${arabicUnit(row["Unit"])}</td>
        </tr>
      `).join("");
    } else {
      salesTable.innerHTML = `<tr><td colspan="5">لا توجد فواتير بعد.</td></tr>`;
    }

    lastUpdated.textContent = "آخر تحديث: " + new Date().toLocaleString("ar-EG");

  } catch (err) {
    stockTable.innerHTML = `<tr><td colspan="3">تعذر تحميل البيانات: ${err.message}</td></tr>`;
    salesTable.innerHTML = `<tr><td colspan="5">تعذر تحميل البيانات.</td></tr>`;
  }
}

function arabicWarehouse(name) {
  const map = {
    "Leather": "الجلد",
    "Soles": "السوست",
    "Upper": "الفاندي",
    "Finished Product": "المنتج التام"
  };
  return map[name] || name;
}

function arabicUnit(unit) {
  const map = { "Foot": "قدم", "Bag": "شكارة", "Trayha": "طرحة", "Pair": "زوج" };
  return map[unit] || unit;
}

document.getElementById("refreshBtn").addEventListener("click", loadReports);
loadReports();
