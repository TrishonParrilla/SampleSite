function contactForm() {
    const contactButton = document.getElementById('hiddenSection');
    if (contactButton.style.display === 'none') {
        contactButton.style.display = 'flex';
    } else {
        contactButton.style.display = 'none';
    }
}