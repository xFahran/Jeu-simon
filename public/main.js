// Redirection auto si non connecté (pour index.html)
async function checkAuth() {
  const res = await fetch('/api/auth/me');
  const data = await res.json();
  if (!data.user) {
    if (window.location.pathname === "/index.html" || window.location.pathname === "/") {
      window.location.href = "login.html";
    }
  } else {
    // Affiche pseudo si page jeu
    if (document.getElementById("user-info")) {
      document.getElementById("user-info").innerText = `Connecté en tant que ${data.user.username}`;
    }
  }
}

if (document.getElementById('login-form')) {
  // Connexion
  document.getElementById('login-form').addEventListener('submit', async e => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({username, password}),
    });
    const data = await res.json();
    if (data.success) {
      window.location.href = "index.html";
    } else {
      document.getElementById('login-error').innerText = data.error || "Erreur inconnue";
    }
  });
}

if (document.getElementById('register-form')) {
  // Inscription
  document.getElementById('register-form').addEventListener('submit', async e => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({username, password, confirmPassword}),
    });
    const data = await res.json();
    if (data.success) {
      window.location.href = "index.html";
    } else {
      document.getElementById('register-error').innerText = data.error || "Erreur inconnue";
    }
  });
}

// Déconnexion
if (document.getElementById('logout-btn')) {
  document.getElementById('logout-btn').onclick = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = "login.html";
  }
}

// Met à jour le best score (pour index.html)
async function updateBestScore() {
  const res = await fetch('/api/score/best');
  const data = await res.json();
  if (document.getElementById('best-score')) {
    document.getElementById('best-score').innerText = data.bestScore ?? 0;
  }
}

// Auto check login pour index.html uniquement
if (window.location.pathname === "/index.html" || window.location.pathname === "/") {
  checkAuth();
  updateBestScore();
}
