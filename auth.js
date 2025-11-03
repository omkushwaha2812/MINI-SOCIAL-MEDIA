// auth.js — simple client-side demo authentication
// Demo credentials: demo@example.com / Password123

const DEMO = { email: 'demo@example.com', password: 'Password123' };

function showError(msg){
  const el = document.getElementById('error');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('visible');
}
function clearError(){
  const el = document.getElementById('error');
  if (!el) return;
  el.textContent = '';
  el.classList.remove('visible');
}
function validateEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('login-form');
  if (!form) return; // nothing to do on other pages

  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const submitBtn = form.querySelector('.btn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearError();

    const email = (emailInput.value || '').trim();
    const password = passwordInput.value || '';

    if (!email || !password) {
      showError('Please fill in both email and password.');
      return;
    }
    if (!validateEmail(email)){
      showError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6){
      showError('Password must be at least 6 characters.');
      return;
    }

    submitBtn.disabled = true;
    const prevText = submitBtn.textContent;
    submitBtn.textContent = 'Signing in...';

    // simulate network latency
    await new Promise(r => setTimeout(r, 600));

    if (email.toLowerCase() === DEMO.email && password === DEMO.password){
      const token = btoa(`${email}:${Date.now()}`);
      localStorage.setItem('authToken', token);
      localStorage.setItem('userEmail', email);
      window.location.href = 'feed.html';
      return;
    }

    showError('Incorrect email or password. Use demo@example.com / Password123');
    submitBtn.disabled = false;
    submitBtn.textContent = prevText;
  });
});
