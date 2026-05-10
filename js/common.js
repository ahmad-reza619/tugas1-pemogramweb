function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    const modal = document.getElementById(modalId);
    const form = modal.querySelector('form');
    const message = modal.querySelector('.modal-message');
    if (form) form.reset();
    if (message) {
        message.textContent = '';
        message.className = 'modal-message';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this.id);
            }
        });
    });
});
