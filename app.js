/* منطق صفحة إنشاء الفاتورة (index.html) */

const form = document.getElementById("invoiceForm");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitBtn = document.getElementById("submitBtn");
    const msgBox = document.getElementById("msgBox");

    const payload = {
      customerName: document.getElementById("customerName").value.trim(),
      product: document.getElementById("product").value.trim(),
      quantity: Number(document.getElementById("quantity").value),
      unit: document.getElementById("unit").value
    };

    // تحقق بسيط قبل الإرسال
    if (!payload.customerName || !payload.product || !payload.quantity || payload.quantity <= 0) {
      showMsg(msgBox, "من فضلك املأ كل الحقول بشكل صحيح.", "error");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "جاري الحفظ...";
    hideMsg(msgBox);

    try {
      const result = await callN8n(ENDPOINTS.createInvoice, "POST", payload);

      if (result.success) {
        showMsg(msgBox, `تم حفظ الفاتورة رقم ${result.invoiceNo} بنجاح ✅`, "success");

        // نخزن بيانات الفاتورة مؤقتًا عشان صفحة الطباعة تقرأها
        sessionStorage.setItem("lastInvoice", JSON.stringify({
          invoiceNo: result.invoiceNo,
          date: result.date || new Date().toLocaleString("ar-EG"),
          customerName: payload.customerName,
          product: payload.product,
          quantity: payload.quantity,
          unit: payload.unit
        }));

        setTimeout(() => {
          window.location.href = "print.html";
        }, 700);

      } else {
        showMsg(msgBox, result.message || "حدث خطأ أثناء حفظ الفاتورة.", "error");
        submitBtn.disabled = false;
        submitBtn.textContent = "حفظ الفاتورة وطباعتها";
      }

    } catch (err) {
      showMsg(msgBox, err.message || "تعذر الاتصال بالسيرفر.", "error");
      submitBtn.disabled = false;
      submitBtn.textContent = "حفظ الفاتورة وطباعتها";
    }
  });
}

function showMsg(box, text, type) {
  box.textContent = text;
  box.className = `msg show ${type}`;
}
function hideMsg(box) {
  box.className = "msg";
}
