/* =========================================================
   إعدادات الاتصال بـ n8n
   غيّر القيمة دي فقط لو غيّرت اسم n8n instance بتاعتك
   ========================================================= */
const N8N_BASE_URL = "https://elsawy77.app.n8n.cloud/webhook";

const ENDPOINTS = {
  createInvoice: `${N8N_BASE_URL}/create-invoice`,
  reports: `${N8N_BASE_URL}/reports`
};

/* دالة موحّدة لإرسال الطلبات لـ n8n */
async function callN8n(url, method = "GET", body = null) {
  const options = {
    method,
    headers: { "Content-Type": "application/json" }
  };
  if (body) options.body = JSON.stringify(body);

  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error("فشل الاتصال بالسيرفر (n8n). تأكد إن الـ Workflow مُفعّل (Active).");
  }
  return response.json();
}
