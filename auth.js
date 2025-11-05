// auth.js - logs out AND deletes the logged-in user's account from storage
document.addEventListener('DOMContentLoaded', () => {
  // ---------- Helpers ----------
  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem('sfp_users') || '[]');
    } catch (e) {
      console.error('parse error sfp_users:', e);
      return [];
    }
  }
  function saveUsers(users) {
    localStorage.setItem('sfp_users', JSON.stringify(users));
  }
  function clearAllInputFields() {
    document.querySelectorAll('input, textarea').forEach(el => {
      try { el.value = ''; } catch (e) {}
    });
  }

  // ---------- SIGNUP ----------
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('name') || {}).value?.trim() || '';
      const email = (document.getElementById('email') || {}).value?.trim() || '';
      const password = (document.getElementById('password') || {}).value || '';
      const confirm = (document.getElementById('confirmPassword') || {}).value || '';

      if (!name || !email || !password) {
        alert('Please fill required fields.');
        return;
      }
      if (password !== confirm) {
        alert('Passwords do not match.');
        return;
      }
      const users = getUsers();
      if (users.find(u => u.email === email)) {
        alert('Email already registered. Login instead.');
        return;
      }
      users.push({ name, email, password });
      saveUsers(users);
      alert('Signup success — go to Login.');
      clearAllInputFields();
      window.location.href = 'login.html';
    });
  }

  // ---------- LOGIN ----------
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = (document.getElementById('loginEmail') || {}).value?.trim() || '';
      const password = (document.getElementById('loginPassword') || {}).value || '';
      const users = getUsers();
      const user = users.find(u => u.email === email && u.password === password);
      if (!user) {
        alert('Invalid email or password.');
        return;
      }
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      clearAllInputFields();
      window.location.href = 'index.html';
    });
  }

  // ---------- ACCESS CONTROL (index/root) ----------
  const pathname = window.location.pathname;
  const isIndexOrRoot = pathname === '/' || pathname.endsWith('/index.html') || pathname === '/index.html';
  if (isIndexOrRoot) {
    const logged = JSON.parse(localStorage.getItem('loggedInUser') || 'null');
    if (!logged) {
      console.info('No session: redirect to login');
      window.location.href = 'login.html';
      return;
    } else {
      console.log('Logged in as', logged.email || logged.name);
      // optional: show welcome name in navbar
      const navRight = document.getElementById('navRight');
      if (navRight && logged.name && !document.getElementById('welcomeSpan')) {
        const span = document.createElement('span');
        span.id = 'welcomeSpan';
        span.textContent = `Welcome, ${logged.name}`;
        span.style.marginRight = '10px';
        span.style.fontWeight = '600';
        navRight.insertBefore(span, navRight.firstChild);
      }
    }
  }

  // ---------- LOGOUT (and delete account) ----------
  function logoutAndDeleteAccount(redirectToSignup = true) {
    const loggedRaw = localStorage.getItem('loggedInUser');
    if (!loggedRaw) {
      // nothing to delete; just redirect
      localStorage.removeItem('loggedInUser');
      clearAllInputFields();
      window.location.href = redirectToSignup ? 'signup.html' : 'login.html';
      return;
    }

    try {
      const loggedUser = JSON.parse(loggedRaw);
      // Remove session
      localStorage.removeItem('loggedInUser');

      // Remove user account from sfp_users
      let users = getUsers();
      const beforeCount = users.length;
      users = users.filter(u => u.email !== loggedUser.email);
      saveUsers(users);
      const afterCount = users.length;

      console.info(`Deleted user ${loggedUser.email} from storage. before=${beforeCount}, after=${afterCount}`);
    } catch (e) {
      console.error('Error during logout/delete:', e);
      // still ensure session removed
      localStorage.removeItem('loggedInUser');
    }

    clearAllInputFields();
    // small timeout to ensure storage writes complete
    setTimeout(() => {
      window.location.href = redirectToSignup ? 'signup.html' : 'login.html';
    }, 60);
  }

  // Attach logout handler to elements with id="logout" or class ".logout-btn"
  const logoutEls = [];
  const byId = document.getElementById('logout');
  if (byId) logoutEls.push(byId);
  document.querySelectorAll('.logout-btn, a.logout, button.logout').forEach(e => logoutEls.push(e));

  logoutEls.forEach(el => {
    el.addEventListener('click', (ev) => {
      ev.preventDefault?.();
      // optional confirmation:
      const ok = confirm('Are you sure you want to logout and permanently remove this account?');
      if (!ok) return;
      // Redirect to signup page after deletion; set false to go to login instead
      logoutAndDeleteAccount(true);
    });
  });

  // ---------- Clear inputs on load for login/signup pages ----------
  if (window.location.pathname.endsWith('login.html') || window.location.pathname.endsWith('signup.html')) {
    // clear any preserved values (prevents browser autofill being visible)
    clearAllInputFields();
    // also remove temp session keys if any exist
    try {
      sessionStorage.removeItem('temp-login-email');
      sessionStorage.removeItem('temp-signup-data');
    } catch (e) {}
  }

  console.log('auth.js loaded. Path:', window.location.pathname);
});
