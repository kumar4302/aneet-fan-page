document.addEventListener('DOMContentLoaded', () => {
    // ------------------------------------------
    // 1. Mobile Menu Toggle
    // ------------------------------------------
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    // Toggle menu visibility when the hamburger button is clicked
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        // Optional: you could add an 'open' class to the button here for animation
    });

    // Close menu when a link is clicked (especially important for mobile navigation)
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            // Check if the menu is currently active (on mobile view)
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    });

    // ------------------------------------------
    // 2. Image Modal/Enlargement (For Gallery)
    // ------------------------------------------
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const closeModal = document.querySelector('.close-btn');

    // Open the modal when an image is clicked
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            modal.style.display = "block";
            modalImage.src = item.src;
            // You can optionally set the caption using the image's alt text
            document.getElementById('caption').innerHTML = item.alt; 
        });
    });

    // Close the modal when the user clicks on (x)
    closeModal.addEventListener('click', () => {
        modal.style.display = "none";
    });

    // Close the modal when the user clicks anywhere outside of the image/modal content
    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    });


    // ------------------------------------------
    // 3. Quotes/Caption Copy Function
    // ------------------------------------------
    document.querySelectorAll('.copy-button').forEach(button => {
        button.addEventListener('click', (e) => {
            // Find the paragraph element inside the same quote-card
            const quoteText = e.target.closest('.quote-card').querySelector('p').textContent;
            
            // Use modern Clipboard API to copy text
            navigator.clipboard.writeText(quoteText).then(() => {
                const originalText = button.textContent;
                button.textContent = 'Copied!';
                
                // Reset button text after 1.5 seconds
                setTimeout(() => {
                    button.textContent = originalText;
                }, 1500);
            }).catch(err => {
                // Fallback or error handling for browsers that don't support clipboard API
                console.error('Could not copy text: ', err);
            });
        });
    });


    // ------------------------------------------
    // 4. Featured Slider Logic (Simple Auto-Cycling)
    // ------------------------------------------
    let slideIndex = 0;
    const slides = document.querySelectorAll('.featured-slide');
    
    function showSlides() {
        if (slides.length === 0) return;

        // Hide all slides
        slides.forEach(slide => {
            slide.style.display = "none";
        });
        
        // Increment index, reset to 0 if out of bounds
        slideIndex++;
        if (slideIndex > slides.length) {slideIndex = 1} 
        
        // Display the current slide
        slides[slideIndex-1].style.display = "block"; 
        
        // Auto-cycle every 4 seconds
        setTimeout(showSlides, 4000); 
    }
    
    // Start the slider on page load
    showSlides(); 

    // ------------------------------------------
    // 5. Gallery Filtering by Category
    // ------------------------------------------
    const filterButtons = document.querySelectorAll('.gallery-categories button');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filterCategory = button.getAttribute('data-category');

            // 1. Update active state on buttons
            filterButtons.forEach(btn => btn.style.backgroundColor = 'var(--tertiary-color)');
            button.style.backgroundColor = 'var(--primary-color)';

            // 2. Filter images
            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterCategory === 'all' || itemCategory === filterCategory) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Since the Fan Wall requires a backend (like Firebase) to actually save messages, 
    // the submit button is a placeholder. You would add a Firebase function here:
    // const fanWallButton = document.querySelector('.message-form button');
    // fanWallButton.addEventListener('click', () => {
    //     // TODO: Implement Firebase code to save message to Firestore
    //     console.log('Message submission triggered. Backend connection needed!');
    // });
});