// js/auth.js

// Handle registration
const regForm = document.getElementById('registerForm');
if (regForm) {
  regForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const role = document.getElementById('regRole').value;

    const users = JSON.parse(localStorage.getItem('users')) || [];

    const emailExists = users.find(user => user.email === email);
    if (emailExists) {
      alert('Email already registered!');
      return;
    }

    users.push({ name, email, password, role });
    localStorage.setItem('users', JSON.stringify(users));

    alert('Registration successful! Please login.');
    window.location.href = 'login.html';
  });
}

// Handle login
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const validUser = users.find(user => user.email === email && user.password === password);

    if (!validUser) {
      alert('Invalid email or password!');
      return;
    }

    localStorage.setItem('loggedInUser', JSON.stringify(validUser));
    alert('Login successful!');

    if (validUser.role === 'employer') {
      window.location.href = 'employer-dashboard.html';
    } else {
      window.location.href = 'candidate-dashboard.html';
    }
  });
}
