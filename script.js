
// ========================================
// MOBILE NAVIGATION
// ========================================

// Select the menu button and navigation links
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav-links');

// Toggle the mobile navigation menu
menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');

    menuButton.setAttribute(
        'aria-expanded',
        String(open)
    );
});

// Close the mobile menu when a link is clicked
nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');

        menuButton.setAttribute(
            'aria-expanded',
            'false'
        );
    });
});


// ========================================
// AUTOMATIC COPYRIGHT YEAR
// ========================================

// Update the footer with the current year
document.querySelector('#year').textContent =
    new Date().getFullYear();


// ========================================
// IMAGE LIGHTBOX
// ========================================

const lightbox = document.querySelector('#lightbox');

if (lightbox) {

    const lightboxImage = lightbox.querySelector('img');

    document.querySelectorAll('[data-full]').forEach(button => {
        button.addEventListener('click', () => {

            lightboxImage.src = button.dataset.full;
            lightboxImage.alt = button.querySelector('img').alt;

            lightbox.showModal();
        });
    });

    lightbox.querySelector('.close-lightbox')
        .addEventListener('click', () => {
            lightbox.close();
        });

    lightbox.addEventListener('click', event => {
        if (event.target === lightbox) {
            lightbox.close();
        }
    });
}


// ========================================
// CLOSE LIGHTBOX
// ========================================

// Close the lightbox using the X button
lightbox.querySelector('.close-lightbox')
    .addEventListener('click', () => {
        lightbox.close();
    });

// Close the lightbox when clicking outside the image
lightbox.addEventListener('click', event => {
    if (event.target === lightbox) {
        lightbox.close();
    }
});
