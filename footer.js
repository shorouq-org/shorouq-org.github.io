(function () {
  const host = document.getElementById('site-footer') || document.querySelector('footer');
  const html = `
    <footer dir="rtl" style="width:100%;max-width:100%;background:#0b1120;color:#e2e8f0;padding:32px 16px;margin:0;margin-top:auto;clear:both;box-sizing:border-box;font-family:'Cairo',sans-serif;">
      <div style="max-width:1200px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px;">
        <div>
          <h3 style="margin:0 0 8px;color:#fff;font-size:18px;">منظمة شروق للتميز</h3>
          <p style="margin:0;color:#cbd5e1;font-size:14px;line-height:1.7;">
            منظمة تعمل في المجال الإنساني والتنموي والصحي والزراعي والإغاثي عبر محليات ولاية نهر النيل بالسودان.
          </p>
        </div>
        <div>
          <h4 style="margin:0 0 8px;color:#fff;font-size:15px;">روابط سريعة</h4>
          <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:6px;">
            <li><a href="#programs" style="color:#38bdf8;text-decoration:none;">البرامج والمشاريع</a></li>
            <li><a href="#coverage" style="color:#38bdf8;text-decoration:none;">التغطية الجغرافية</a></li>
            <li><a href="#partners" style="color:#38bdf8;text-decoration:none;">الشركاء والجهات</a></li>
          </ul>
        </div>
        <div>
          <h4 style="margin:0 0 8px;color:#fff;font-size:15px;">التواصل والإدارة</h4>
          <p style="margin:0;color:#cbd5e1;font-size:14px;">ولاية نهر النيل - السودان • shroq1912@gmail.com</p>
        </div>
      </div>
      <div style="max-width:1200px;margin:20px auto 0;padding-top:14px;border-top:1px solid rgba(148,163,184,0.25);text-align:center;color:#cbd5e1;font-size:13px;">
        جميع الحقوق محفوظة - لمنظمة شروق للتميز 2026 ©
      </div>
    </footer>
  `;
  if (host) {
    host.outerHTML = html;
  } else {
    document.body.insertAdjacentHTML('beforeend', html);
  }
})();
