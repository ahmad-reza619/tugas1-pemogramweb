document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');
    
    if (username === 'admin' && password === 'admin') {
        window.location.href = 'dashboard.html';
    } else {
        errorMessage.style.display = 'block';
    }
});

document.getElementById('forgotPassword').addEventListener('click', function() {
    openModal('forgotPasswordModal');
});


document.getElementById('forgotPasswordForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('forgotUsername').value;
    const message = document.getElementById('forgotPasswordMessage');
    
    message.textContent = 'Instruksi reset password telah dikirim ke email Anda.';
    message.className = 'modal-message success';
    
    setTimeout(() => {
        closeModal('forgotPasswordModal');
    }, 2000);
});

document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('registerUsername').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const message = document.getElementById('registerMessage');
    
    if (password !== confirmPassword) {
        message.textContent = 'Kata sandi tidak cocok.';
        message.className = 'modal-message error';
        return;
    }
    
    message.textContent = 'Pendaftaran berhasil! Silakan masuk.';
    message.className = 'modal-message success';
    
    setTimeout(() => {
        closeModal('registerModal');
    }, 2000);
});
