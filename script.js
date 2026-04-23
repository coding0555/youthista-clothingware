// Simple Cart Feedback
document.querySelectorAll('.btn-dark').forEach(button => {
    button.addEventListener('click', function () {
        const product = this.closest('.card').querySelector('.card-title').innerText;
        alert(product + " has been added to your cart!");
    });
});

// Smooth Scroll for Nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});