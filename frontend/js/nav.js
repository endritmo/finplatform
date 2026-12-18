/**
 * nav.js — Injects the shared navbar and AI chat widget into every page.
 * Import this at the bottom of every HTML page's <script type=module> block.
 */
import { Auth, logout } from './api.js';

export function renderNav() {
    const username   = Auth.getUsername();
    const isLoggedIn = Auth.isLoggedIn();

    const authLinks = isLoggedIn
        ? `<span class="nav-user">👤 ${username}</span>
           <button class="nav-logout-btn" type="button">Logout</button>`
        : `<a href="/auth/login.html" class="nav-login">Login</a>
           <a href="/auth/signup.html" class="btn-primary">Sign Up</a>`;

    document.body.insertAdjacentHTML('afterbegin', `
    <nav class="navbar">
      <div class="nav-container">
        <div class="logo-group">
          <a href="/index.html" class="logo">FinPlatform.</a>
          <span class="dev-badge">(in development)</span>
        </div>

        <button id="nav-toggle" class="nav-toggle" type="button"
                aria-label="Toggle menu" aria-controls="nav-links" aria-expanded="false">
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
        </button>

        <div id="nav-links" class="nav-links">
          <a href="/charts.html">Charts</a>
          <a href="/calendar.html">Calendar</a>
          <a href="/forum/list.html">Forum</a>
          ${authLinks}
        </div>
      </div>
    </nav>`);

    // Hamburger toggle (mobile)
    const toggle = document.getElementById('nav-toggle');
    const links  = document.getElementById('nav-links');
    toggle.addEventListener('click', () => {
        const isOpen = links.classList.toggle('open');
        toggle.classList.toggle('open', isOpen);
        toggle.setAttribute('aria-expanded', isOpen);
    });

    document.querySelector('.nav-logout-btn')?.addEventListener('click', async () => {
        try { await logout({ refresh: Auth.getRefresh() }); } catch (_) {}
        Auth.clear();
        window.location.href = '/index.html';
    });
}

export function renderAIChat() {
    document.body.insertAdjacentHTML('beforeend', `
    <button id="ai-toggle-btn" class="ai-float-btn">🤖 Ask AI</button>
    <div id="ai-chat-modal" class="chat-modal hidden">
      <div class="chat-header">
        <h4>Market AI Assistant</h4>
        <button id="close-chat">✕</button>
      </div>
      <div class="chat-body" id="chat-body">
        <div class="message bot">Hello! I can explain recent market movements based on live news data. What asset are you looking at? (Note: I do not predict prices).</div>
      </div>
      <div class="chat-footer">
        <input type="text" id="chat-input" placeholder="Why did market prices move this week?" />
        <button id="send-btn">Send</button>
      </div>
    </div>
    <script src="/js/chat.js"></script>`);
}
