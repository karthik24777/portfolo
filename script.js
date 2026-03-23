// Basic Typing Effect
const textElement = document.querySelector('.typing-text');
const originalText = textElement.textContent;
textElement.textContent = '';
 
let i = 0;
function type() {
    if (i < originalText.length) {
        textElement.textContent += originalText.charAt(i);
        i++;
        setTimeout(type, 100);
    }
}
 
// Start typing after a short delay
setTimeout(type, 1000);
 
function openModal(id) {
    const modal = document.getElementById('modal-overlay');
    const modalBody = document.getElementById('modal-body');
    const data = document.getElementById(id + '-data');
 
    if (data) {
        modalBody.innerHTML = data.innerHTML;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}
 
function closeModal() {
    const modal = document.getElementById('modal-overlay');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scrolling
}
 
// Close modal when pressing Escape key
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

 