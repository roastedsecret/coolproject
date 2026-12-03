/* joinkova.eu/signin: web sign-in.
   The sign-in service isn't connected yet, so every attempt ends with the
   "couldn't connect" message. Nothing typed here is sent anywhere: this script
   makes no network requests. */
(function () {
  var form = document.querySelector('[data-signin]');
  if (!form) return;

  var email = document.getElementById('signin-email');
  var emailError = form.querySelector('[data-signin-email-error]');
  var submit = form.querySelector('[data-signin-submit]');
  var sso = form.querySelector('[data-signin-sso]');
  var alertBox = form.querySelector('[data-signin-alert]');
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showEmailError(message) {
    emailError.textContent = message;
    emailError.hidden = !message;
    if (message) {
      email.setAttribute('aria-invalid', 'true');
      email.setAttribute('aria-describedby', 'signin-email-error');
    } else {
      email.removeAttribute('aria-invalid');
      email.setAttribute('aria-describedby', 'signin-hint');
    }
  }

  // Looks like a real attempt (short wait), then reports the connection problem.
  function tryToConnect(button, busyLabel) {
    var label = button.textContent;
    alertBox.hidden = true;
    button.disabled = true;
    button.textContent = busyLabel;
    setTimeout(function () {
      button.disabled = false;
      button.textContent = label;
      alertBox.hidden = false;
    }, 900);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var value = email.value.trim();
    if (!EMAIL_RE.test(value)) {
      showEmailError('Enter your work email, like name@company.com.');
      email.focus();
      return;
    }
    showEmailError('');
    tryToConnect(submit, 'Sending code…');
  });

  email.addEventListener('input', function () {
    if (!emailError.hidden && EMAIL_RE.test(email.value.trim())) showEmailError('');
  });

  sso.addEventListener('click', function () {
    showEmailError('');
    tryToConnect(sso, 'Connecting…');
  });
})();
