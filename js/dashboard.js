function updateGreeting() {
    const hour = new Date().getHours();
    const greetingElement = document.getElementById('greeting');
    let greetingText = '';

    if (hour >= 5 && hour < 11) {
        greetingText = 'Selamat pagi';
    } else if (hour >= 11 && hour < 15) {
        greetingText = 'Selamat siang';
    } else if (hour >= 15 && hour < 18) {
        greetingText = 'Selamat sore';
    } else {
        greetingText = 'Selamat malam';
    }

    greetingElement.textContent = greetingText + ', Admin';
}

updateGreeting();

function navigateTo(page) {
    window.location.href = page + '.html';
}

function logout() {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
        window.location.href = 'index.html';
    }
}
