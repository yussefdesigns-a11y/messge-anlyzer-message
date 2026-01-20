
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const startApp = () => {
  const rootElement = document.getElementById('root');
  
  if (!rootElement) {
    // محاولة أخيرة في حال تأخر رسم الـ DOM
    setTimeout(startApp, 50);
    return;
  }

  try {
    const root = ReactDOM.createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    // إخفاء شاشة التحميل
    document.body.classList.add('app-loaded');
  } catch (error) {
    console.error("React Mounting Failed:", error);
    const serverWarning = document.getElementById('server-warning');
    if (serverWarning) {
      serverWarning.innerHTML = `
        <div class="text-red-500 p-8">
          <span class="material-symbols-outlined text-4xl">error</span>
          <h2 class="text-xl font-bold mt-2">حدث خطأ أثناء التشغيل</h2>
          <p class="text-sm mt-1">برجاء التحقق من كونسول المتصفح (F12) لمزيد من التفاصيل.</p>
        </div>
      `;
    }
  }
};

if (document.readyState === 'complete' || document.readyState === 'interactive') {
  startApp();
} else {
  document.addEventListener('DOMContentLoaded', startApp);
}
