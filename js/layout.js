/* ============================================================
   ZACHOMOTERE — Shared Nav & Footer Partials
   ============================================================ */

// ─── INJECT NAV ───
function injectNav() {
  const nav = `
  <nav>
    <a class="logo" href="../index.html">ZACHOMO<span>TERE</span></a>
    <ul>
      <li><a href="../pages/about.html">About</a></li>
      <li><a href="../pages/programs.html">Our Work</a></li>
      <li><a href="../pages/impact.html">Impact</a></li>
      <li><a href="../pages/stories.html">Stories</a></li>
      <li><a href="../pages/contact.html">Contact</a></li>
      <li><a href="../pages/donate.html" class="nav-cta">Donate</a></li>
    </ul>
  </nav>`;
  document.body.insertAdjacentHTML('afterbegin', nav);
}

// ─── INJECT FOOTER ───
function injectFooter() {
  const footer = `
  <footer>
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="logo" href="../index.html">ZACHOMO<span>TERE</span></a>
        <p>A private non-profit organisation dedicated to building pathways out of poverty across Nigerian communities since 2009.</p>
        <p style="margin-top:0.8rem;font-size:0.8rem;color:rgba(255,255,255,0.3);">CAC Reg: IT/12345 | FIRS TIN: 1234567890</p>
      </div>
      <div class="footer-col">
        <h5>Our Work</h5>
        <ul>
          <li><a href="../pages/programs.html">Housing</a></li>
          <li><a href="../pages/programs.html">Food Security</a></li>
          <li><a href="../pages/programs.html">Education</a></li>
          <li><a href="../pages/programs.html">Livelihood</a></li>
          <li><a href="../pages/programs.html">Health</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>Organisation</h5>
        <ul>
          <li><a href="../pages/about.html">About Us</a></li>
          <li><a href="../pages/about.html#team">Our Team</a></li>
          <li><a href="../pages/about.html#partners">Partners</a></li>
          <li><a href="../pages/impact.html">Annual Reports</a></li>
          <li><a href="../pages/contact.html">Careers</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>Contact</h5>
        <ul>
          <li><a href="mailto:info@zachomotere.org">info@zachomotere.org</a></li>
          <li><a href="tel:+2348012345678">+234 801 234 5678</a></li>
          <li><a href="#">Lagos, Nigeria</a></li>
          <li><a href="../pages/contact.html">Media Enquiries</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 ZACHOMOTERE. Private Non-Profit Organisation. All rights reserved.</span>
      <div class="socials">
        <a class="social-btn" href="#" title="Twitter">𝕏</a>
        <a class="social-btn" href="#" title="Instagram">📸</a>
        <a class="social-btn" href="#" title="LinkedIn">in</a>
        <a class="social-btn" href="#" title="Facebook">f</a>
      </div>
    </div>
  </footer>`;
  document.body.insertAdjacentHTML('beforeend', footer);
}

document.addEventListener('DOMContentLoaded', () => {
  injectNav();
  injectFooter();
});
