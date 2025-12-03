const form = document.getElementById('signupForm');
const msg = document.getElementById('formMessage');
const showError = (input, text) => {
  const group = input.closest('.field');
  const small = group.querySelector('small.error');
  small.textContent = text || '';
  input.classList.toggle('invalid', Boolean(text));
};
const clearMsg = () => {
  msg.hidden = true;
  msg.textContent = '';
  msg.className = 'form-message';
};
function validateName() {
  const el = document.getElementById('fullName');
  const val = el.value.trim();
  if (!val) return showError(el, 'Name is required.');
  if (val.length < 3) return showError(el, 'Use at least 3 characters.');
  showError(el, '');
}
function validateEmail() {
  const el = document.getElementById('email');
  const val = el.value.trim();
  const ok = /^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/i.test(val);
  if (!val) return showError(el, 'Email is required.');
  if (!ok) return showError(el, 'Enter a valid email.');
  showError(el, '');
}
function validatePhone() {
  const el = document.getElementById('phone');
  const val = el.value.trim();
  if (!val) return showError(el, 'Phone is required.');
  if (!/^[0-9]{10}$/.test(val)) return showError(el, 'Enter 10 digits only.');
  showError(el, '');
}
function validatePassword() {
  const el = document.getElementById('password');
  const val = el.value;
  if (!val) return showError(el, 'Password is required.');
  if (val.length < 8) return showError(el, 'Min 8 characters.');
  if (!/[0-9]/.test(val)) return showError(el, 'Include at least 1 number.');
  showError(el, '');
}
function validateConfirm() {
  const pass = document.getElementById('password').value;
  const el = document.getElementById('confirmPassword');
  if (!el.value) return showError(el, 'Please confirm the password.');
  if (el.value !== pass) return showError(el, 'Passwords do not match.');
  showError(el, '');
}
function validateAge() {
  const el = document.getElementById('age');
  const n = Number(el.value);
  if (!el.value) return showError(el, 'Age is required.');
  if (Number.isNaN(n) || n < 18 || n > 120) return showError(el, 'Age must be between 18 and 120.');
  showError(el, '');
}
function validateTerms() {
  const el = document.getElementById('terms');
  if (!el.checked) return showError(el, 'You must accept the terms.');
  showError(el, '');
}

['fullName','email','phone','password','confirmPassword','age'].forEach(id => {
  document.getElementById(id).addEventListener('input', () => {
    clearMsg();
    switch(id){
      case 'fullName': return validateName();
      case 'email': return validateEmail();
      case 'phone': return validatePhone();
      case 'password': validatePassword(); return validateConfirm();
      case 'confirmPassword': return validateConfirm();
      case 'age': return validateAge();
    }
  });
});
document.getElementById('terms').addEventListener('change', () => { clearMsg(); validateTerms(); });

form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearMsg();
  validateName(); validateEmail(); validatePhone();
  validatePassword(); validateConfirm(); validateAge(); validateTerms();

  const anyErrors = [...form.querySelectorAll('input')].some(inp => inp.classList.contains('invalid'));
  if (anyErrors) {
    msg.textContent = 'Fix the highlighted fields and try again.';
    msg.classList.add('bad');
    msg.hidden = false;
    return;
  }

  msg.textContent = 'Form looks great! Submitting...';
  msg.classList.add('ok');
  msg.hidden = false;
  setTimeout(() => {
    alert('Submitted! (client-side demo)');
    form.reset();
  }, 500);
});