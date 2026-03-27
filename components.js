// shared-components.js
// Injects header, modal, and footer into any page

function getBasePath() {
  // works for both root and subdirectory pages on GitHub Pages
  const depth = window.location.pathname.split('/').filter(Boolean).length;
  // if we're at root of repo (e.g. username.github.io/repo/), depth=1 (just repo name)
  // pages are at /ios/, /android/ etc so depth=2
  // We store everything relative, so just use '../' * (depth - 1)
  // Actually easier: detect if we're in a subdir
  const path = window.location.pathname;
  const isSubdir = /\/(ios|android|publishing|about|team|contacts|policy)\/?$/.test(path);
  return isSubdir ? '../' : './';
}

function injectHeader() {
  const base = getBasePath();
  const html = `
  <header>
    <a href="${base}index.html" class="logo">
      <div class="logo-icon">Z</div>
      <span class="logo-text">ZEPHON ENTERPRISES</span>
    </a>
    <div class="header-right">
      <button class="btn-request">Leave a Request</button>
      <span class="sections-label">Sections</span>
      <div class="burger" aria-label="Menu">
        <span></span><span></span><span></span>
      </div>
    </div>
  </header>

  <nav class="nav-drawer" aria-label="Main navigation">
    <a href="${base}index.html"><span class="nav-num">01</span>Home</a>
    <a href="${base}ios/index.html"><span class="nav-num">02</span>iOS Development</a>
    <a href="${base}android/index.html"><span class="nav-num">03</span>Android Development</a>
    <a href="${base}publishing/index.html"><span class="nav-num">04</span>App Publishing</a>
    <a href="${base}about/index.html"><span class="nav-num">05</span>About Us</a>
    <a href="${base}team/index.html"><span class="nav-num">06</span>Our Team</a>
    <a href="${base}contacts/index.html"><span class="nav-num">07</span>Contacts</a>
    <a href="${base}policy/index.html"><span class="nav-num">08</span>Privacy Policy</a>
  </nav>

  <!-- Modal -->
  <div class="modal-overlay">
    <div class="modal">
      <button class="modal-close" aria-label="Close">✕</button>
      <h2>Leave a Request</h2>
      <form class="modal-form">
        <div class="form-field"><input type="text" placeholder="Name" required></div>
        <div class="form-field"><input type="text" placeholder="Company"></div>
        <div class="form-field"><input type="email" placeholder="Email" required></div>
        <div class="form-field"><textarea placeholder="Comment"></textarea></div>
        <button type="submit" class="btn-submit">Send Request</button>
        <p class="modal-legal">
          By clicking "Send Request", you agree to the processing of personal data
          in accordance with the <a href="${base}policy/index.html">Privacy Policy</a>.
        </p>
      </form>
    </div>
  </div>`;
  document.body.insertAdjacentHTML('afterbegin', html);
}

function injectFooter() {
  const base = getBasePath();
  const html = `
  <footer>
    <div class="footer-grid">
      <div class="footer-col">
        <h4>Services</h4>
        <a href="${base}ios/index.html">iOS Development</a>
        <a href="${base}android/index.html">Android Development</a>
        <a href="${base}publishing/index.html">App Publishing</a>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <a href="${base}index.html">Home</a>
        <a href="${base}about/index.html">About Us</a>
        <a href="${base}team/index.html">Our Team</a>
        <a href="${base}contacts/index.html">Contacts</a>
        <a href="${base}policy/index.html">Privacy Policy</a>
      </div>
      <div class="footer-col">
        <h4>Legal Information</h4>
        <p class="footer-legal-text">
          <strong>ZEPHON ENTERPRISES LIMITED</strong><br><br>
          Address: Dunharrow<br>
          44 High Street, Earith<br>
          HUNTINGDON<br>
          PE28 3PP, United Kingdom<br><br>
          Company number: <strong>16943883</strong>
        </p>
      </div>
    </div>
    <div class="footer-bottom">
      <p>ZEPHON ENTERPRISES LIMITED</p>
      <p>© 2026 ZEPHON ENTERPRISES LIMITED. All rights reserved.</p>
    </div>
  </footer>`;
  document.body.insertAdjacentHTML('beforeend', html);
}

// Auto-inject on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  injectHeader();
  injectFooter();
  // load main.js logic after injection
  const s = document.createElement('script');
  s.src = getBasePath() + 'main.js';
  document.body.appendChild(s);
});
