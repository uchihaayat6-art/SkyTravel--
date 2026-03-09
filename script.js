function bookTrip(e) {
  e.preventDefault();
  alert("✅ تم استلام طلب الحجز، سنتواصل معك قريبًا!");
}

function sendMessage(e) {
  e.preventDefault();
  alert("📩 تم إرسال رسالتك بنجاح!");
}
// ======= كود الشريط (Header) =======
const headerHTML = `
  <header class="main-header">
    <h1>Sky Travel</h1>
    <nav>
      <a href="contact.html">تواصل معنا</a>
      <a href="booking.html">الحجز</a>
      <a href="services.html">الخدمات والعروض</a>
      <a href="index.html">الرئيسية</a>
      <a href="syria.html">سوريا</a>
    </nav>
  </header>
`;

// إضافة الشريط داخل body
document.body.insertAdjacentHTML('afterbegin', headerHTML);
console.log("JS يعمل!");
