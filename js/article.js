/* หน้าบทความและหน้าผลิตภัณฑ์ (dynamics-365-sales/): แถบขอความยินยอมคุกกี้ + GA4 + GTM + event ของปุ่มติดต่อ
   - หน้าผลิตภัณฑ์ตั้ง <html data-product="sales">: event ส่ง product แทน article และ location เป็นชื่อ section แบบหน้าแรก
   - ค่า ga_consent ใน localStorage ใช้ร่วมกับหน้าแรก (origin เดียวกัน) กดยอมรับ/ปฏิเสธที่หน้าไหนก็มีผลทั้งเว็บ
   - GA, Google Ads และ GTM โหลดหลังยินยอมเท่านั้น เหมือน index.html, GA_ID ADS_ID และ GTM_ID ต้องตรงกับใน index.html
   - CSP ของบทความต้องมี script-src 'self' 'inline-speculation-rules' https://www.googletagmanager.com, โดเมน Google Ads (googleadservices, googleads.g.doubleclick, www.google.com) และ connect-src ของ GA
   - CSP ของบทความไม่มี 'unsafe-inline': แท็ก Custom HTML ใน GTM ที่มีสคริปต์ inline จึงไม่ทำงานในหน้าบทความ */
(function () {
  var GA_ID = 'G-NGDPEC4BZ1';
  var ADS_ID = 'AW-18434668129'; // Google Ads ต้องตรงกับใน index.html
  var GTM_ID = 'GTM-MZJ5QMM3'; // container GTM ต้องตรงกับใน index.html
  var ADS_CONTACT = ADS_ID + '/VUJVCIyYspMdEOHsqtZE'; // conversion action Contact
  var KEY = 'ga_consent';
  function getConsent() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setConsent(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadGA() {
    if (typeof window.gtag === 'function') return;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    if (ADS_ID) window.gtag('config', ADS_ID);
    if (GTM_ID) {
      var t = document.createElement('script');
      t.async = true;
      t.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
      document.head.appendChild(t);
    }
  }
  function track(name, params) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', name, params || {});
    if (name === 'contact_click') window.gtag('event', 'conversion', { send_to: ADS_CONTACT });
  }

  // ข้อความตาม <html lang>: บทความเป็นไทยเสมอ หน้าผลิตภัณฑ์สลับ TH/EN ได้ (คำอังกฤษตรงกับ I18N ของหน้าแรก)
  var TEXT = {
    th: ['การใช้คุกกี้', 'เราขอใช้คุกกี้ Google Analytics และ Google Ads เพื่อปรับปรุงเว็บไซต์ วัดผลโฆษณา และแสดงโฆษณาที่ตรงกับความสนใจของคุณ ปฏิเสธได้โดยไม่กระทบการอ่าน', 'ยอมรับ', 'ปฏิเสธ'],
    en: ['Cookie consent', 'May we use Google Analytics and Google Ads cookies to improve this site, measure our ads and show you ads based on your interests? It works the same either way.', 'Accept', 'Reject']
  };
  var bar = document.createElement('div');
  bar.className = 'cookie-bar';
  bar.setAttribute('role', 'region');
  bar.hidden = true;
  bar.innerHTML = '<p></p><div class="cookie-actions"><button type="button" class="accept"></button><button type="button" class="decline"></button></div>';
  function paint() {
    var t = TEXT[document.documentElement.lang] || TEXT.th;
    bar.setAttribute('aria-label', t[0]);
    bar.querySelector('p').textContent = t[1];
    bar.querySelector('.accept').textContent = t[2];
    bar.querySelector('.decline').textContent = t[3];
  }
  paint();
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  document.body.appendChild(bar);

  // หน้าที่ Chrome prerender ไว้ล่วงหน้ายังไม่มีคนเห็น — นับ GA ตอนเปิดดูจริง
  function whenShown(fn) {
    if (document.prerendering) document.addEventListener('prerenderingchange', fn, { once: true });
    else fn();
  }
  var consent = getConsent();
  if (consent === 'granted') whenShown(loadGA);
  else if (!consent) bar.hidden = false;

  bar.querySelector('.accept').addEventListener('click', function () { setConsent('granted'); bar.hidden = true; loadGA(); });
  bar.querySelector('.decline').addEventListener('click', function () {
    var had = getConsent() === 'granted';
    setConsent('denied'); bar.hidden = true;
    // ถอนความยินยอมหลัง GA โหลดไปแล้ว สคริปต์ยังค้างในหน้า ต้องโหลดใหม่ให้หลุด
    if (had) location.reload();
  });
  var manage = document.querySelector('footer .cookie-manage');
  if (manage) {
    manage.hidden = false;
    manage.addEventListener('click', function () { bar.hidden = false; bar.querySelector('.accept').focus(); });
  }

  // เปิดบทความถัดไปได้ทันที: Chrome/Edge prerender บทความเมื่อชี้ลิงก์ค้าง ~200ms · หน้าแรกหนักกว่า เริ่มตอนกดลงเท่านั้น
  // ใส่ด้วยสคริปต์ไฟล์นี้ บทความใหม่จะได้ตามไปเอง · CSP ต้องมี 'inline-speculation-rules'
  if (window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
    var rules = document.createElement('script');
    rules.type = 'speculationrules';
    rules.textContent = JSON.stringify({ prerender: [
      { where: { href_matches: '/articles/*' }, eagerness: 'moderate' },
      { where: { href_matches: '/#*' }, eagerness: 'conservative' }
    ] });
    document.head.appendChild(rules);
  }

  var slug = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
  var product = document.documentElement.getAttribute('data-product');
  function whereOf(a) {
    if (!product) return a.closest('.article-cta') ? 'article_cta' : a.closest('footer') ? 'article_footer' : 'article_body';
    var box = a.closest('.topnav, footer, section[id]');
    return box ? (box.id || box.className.split(' ')[0] || box.tagName.toLowerCase()) : 'page';
  }
  function page(params) { params[product ? 'product' : 'article'] = product || slug; return params; }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    var where = whereOf(a);
    if (href.indexOf('tel:') === 0) track('contact_click', page({ method: 'phone', location: where }));
    else if (href.indexOf('mailto:') === 0) track('contact_click', page({ method: 'email', location: where }));
    else if (href.indexOf('line.me') > -1) track('contact_click', page({ method: 'line', location: where }));
    else if (/\/#(contact|pricing)$/.test(href) || (product && href === '#contact')) track('cta_click', page({ location: where, target: href.split('#')[1] }));
    else if (product && a.dataset.product && a.dataset.product !== product) track('product_switch', { from: product, to: a.dataset.product, location: where });
    else if (/\/articles\/[\w-]+\.html$/.test(href)) track('article_click', { from: slug, to: href.split('/').pop().replace(/\.html$/, '') });
  });
})();
