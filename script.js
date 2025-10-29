// script.js
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('joinForm');
  const successModal = document.getElementById('successModal');
  const modalClose = document.getElementById('modalClose');
  const clearBtn = document.getElementById('clearBtn');
  const governorate = document.getElementById('governorate');
  const countryWrapper = document.getElementById('countryWrapper');
  const countryInput = document.getElementById('country');

  // اظهار حقل الدولة اذا اختار "خارج العراق"
  governorate.addEventListener('change', () => {
    if (governorate.value === 'خارج العراق') {
      countryWrapper.classList.remove('hidden');
      countryInput.setAttribute('required', 'required');
    } else {
      countryWrapper.classList.add('hidden');
      countryInput.removeAttribute('required');
      countryInput.value = '';
    }
  });

  // مسح النموذج
  clearBtn.addEventListener('click', () => {
    form.reset();
    countryWrapper.classList.add('hidden');
  });

  // اغلاق المودال
  modalClose.addEventListener('click', () => {
    successModal.classList.add('hidden');
  });

  // التحقق من صحة الحقول وإظهار رسالة نجاح
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // تحقق HTML5 أساسي
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // هنا يمكنك إرسال البيانات إلى خادم عبر fetch إذا أردت:
    // fetch('/submit', { method: 'POST', body: new FormData(form) })
    //   .then(resp => { /* معالجة الاستجابة */ })
    //   .catch(err => { /* معالجة الأخطاء */ });

    // عرض مودال النجاح
    successModal.classList.remove('hidden');

    // إعادة تهيئة النموذج
    form.reset();
    countryWrapper.classList.add('hidden');
  });

  // اغلاق المودال بالضغط خارجه أو بالـ Escape (تحسين واجهة)
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && !successModal.classList.contains('hidden')) {
      successModal.classList.add('hidden');
    }
  });
  successModal.addEventListener('click', (ev) => {
    if (ev.target === successModal) successModal.classList.add('hidden');
  });
});