document.addEventListener('DOMContentLoaded', () => {
    // 1. القائمة الجانبية في الموبايل
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    const closeSidebar = document.querySelector('.close-sidebar');
    if (menuToggle) menuToggle.addEventListener('click', () => sidebar.classList.add('active'));
    if (closeSidebar) closeSidebar.addEventListener('click', () => sidebar.classList.remove('active'));

    // 2. تحديث بيانات الموقع من config.js
    const wa = siteConfig.whatsapp.replace(/[^\d]/g, '');

    document.querySelectorAll('.company-name').forEach(el => el.textContent = siteConfig.companyName);
    document.querySelectorAll('.company-tagline').forEach(el => el.textContent = siteConfig.tagline);
    document.querySelectorAll('.site-logo').forEach(img => {
        // الصفحات اللي جوه فولدر services محتاجة ../ قبل المسار
        const prefix = img.getAttribute('data-prefix') || '';
        img.src = /^https?:/.test(siteConfig.logoUrl) ? siteConfig.logoUrl : prefix + siteConfig.logoUrl;
        img.alt = siteConfig.companyName;
    });
    document.querySelectorAll('.whatsapp-link').forEach(link => {
        if (link.tagName === 'A') link.href = `https://wa.me/${wa}`;
        else link.textContent = siteConfig.whatsapp;
    });
    document.querySelectorAll('.phone-link').forEach(link => {
        if (link.tagName === 'A') link.href = `tel:${siteConfig.phone}`;
        else link.textContent = siteConfig.phone;
    });

    // السوشيال: أي رابط فاضي بيختفي
    [['insta-link', 'instagram'], ['tiktok-link', 'tiktok'], ['snap-link', 'snapchat']].forEach(([cls, key]) => {
        const url = siteConfig.social[key];
        document.querySelectorAll('.' + cls).forEach(a => {
            if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
            else a.remove();
        });
    });
    document.querySelectorAll('.social-links').forEach(box => {
        if (!box.children.length) box.remove();
    });

    // 3. كروت الخدمات
    const cardHTML = (service, full, prefix) => `
        <div class="service-card">
            <div class="watermark">
                <img src="${service.image1}" alt="${service.name}" loading="lazy">
            </div>
            <h3>${service.name}</h3>
            <p>${full ? service.description : service.description.substring(0, 90) + '...'}</p>
            <a href="${prefix}services/service-detail.html?id=${service.id}" class="btn">التفاصيل</a>
        </div>`;

    const homeGrid = document.querySelector('#services .services-grid');
    if (homeGrid) homeGrid.innerHTML = siteConfig.services.map(s => cardHTML(s, false, '')).join('');
    const allGrid = document.getElementById('allServicesGrid');
    if (allGrid) allGrid.innerHTML = siteConfig.services.map(s => cardHTML(s, true, '')).join('');

    // قائمة الخدمات في نموذج الاستشارة بتتملى من config تلقائياً
    const select = document.querySelector('select#service-type');
    if (select) {
        select.innerHTML = '<option value="استشارة عامة">استشارة عامة</option>' +
            siteConfig.services.map(s => `<option value="${s.name}">${s.name}</option>`).join('');
    }

    // 4. إرسال النموذج على واتساب مع موقع العميل
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const city = document.getElementById('city').value;
            const service = document.getElementById('service-type')?.value || "استشارة عامة";
            const details = document.getElementById('details').value;

            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (pos) => sendToWhatsApp(name, phone, city, service, details, `https://www.google.com/maps?q=${pos.coords.latitude},${pos.coords.longitude}`),
                    () => sendToWhatsApp(name, phone, city, service, details, "لم يشارك الموقع"),
                    { timeout: 8000 }
                );
            } else {
                sendToWhatsApp(name, phone, city, service, details, "غير متاح");
            }
        });
    }

    function sendToWhatsApp(name, phone, city, service, details, locationUrl) {
        const message = `طلب جديد من موقع ${siteConfig.companyName}:\n\n` +
            `الاسم: ${name}\n` +
            `الجوال: ${phone}\n` +
            `المدينة: ${city}\n` +
            `الخدمة: ${service}\n` +
            `التفاصيل: ${details}\n` +
            `موقع العميل: ${locationUrl}`;
        window.open(`https://wa.me/${wa}?text=${encodeURIComponent(message)}`, '_blank');
    }
});
