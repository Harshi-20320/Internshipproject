(() => {
  'use strict';
  const form = document.getElementById('signupForm');
  const pass = document.getElementById('password');
  const confirm = document.getElementById('confirmPassword');
  const msg = document.getElementById('formMessage');
  const hints = document.getElementById('passHints');
  function strength(p) {
    let s = 0;
    if (p.length >= 8) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[\W_]/.test(p)) s++;
    return ['—','Weak','Okay','Good','Strong'][s];
  }
  pass.addEventListener('input', () => {
    hints.innerHTML = 'Strength: <b>' + strength(pass.value) + '</b>';
    if (pass.value.length < 8 || !/[0-9]/.test(pass.value)) pass.setCustomValidity('Bad');
    else pass.setCustomValidity('');
  });
  confirm.addEventListener('input', () => {
    confirm.setCustomValidity(confirm.value !== pass.value ? 'Mismatch' : '');
  });
  document.getElementById('togglePass').addEventListener('click', () => {
    const isPwd = pass.type === 'password';
    pass.type = isPwd ? 'text' : 'password';
    document.getElementById('togglePass').innerHTML = isPwd ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      e.stopPropagation();
      form.classList.add('was-validated');
      msg.classList.add('d-none');
      return;
    }
    msg.classList.remove('d-none');          
    form.classList.remove('was-validated');
    setTimeout(() => {
      alert('Submitted! (client-only demo)');
      form.reset();
      msg.classList.add('d-none');
      hints.innerHTML = 'Strength: <b>—</b>';
    }, 400);
  });
})();