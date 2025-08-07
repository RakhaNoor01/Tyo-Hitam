// This function runs when the entire window is loaded
window.onload = function() {

    // Activate Feather Icons
    // This function finds all elements with a `data-feather` attribute and replaces them with SVG icons.
    feather.replace();

    // --- Mobile Menu Functionality ---
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinksMobile = mobileMenu.querySelectorAll('a');

    // Event listener for the menu button click
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            const isExpanded = mobileMenuButton.getAttribute('aria-expanded') === 'true';
            mobileMenuButton.setAttribute('aria-expanded', !isExpanded);
            mobileMenu.classList.toggle('hidden');
        });

        // Add event listeners to each mobile navigation link to close the menu upon click
        navLinksMobile.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuButton.setAttribute('aria-expanded', 'false');
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // --- Active Navigation Link Highlighting on Scroll ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    // Options for the Intersection Observer
    const observerOptions = {
        root: null, // observes intersections relative to the viewport
        rootMargin: "-30% 0px -70% 0px", // a margin around the root
        threshold: 0 // callback is run when the element is even 1px in view
    };

    // Create a new Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // If a section is intersecting with the viewport
            if (entry.isIntersecting) {
                // Add fade-in animation class
                entry.target.classList.add('section-fade-in');
                
                // Get the ID of the current section
                const id = entry.target.getAttribute('id');
                
                // Update the active state of navigation links
                navLinks.forEach(link => {
                    link.classList.remove('nav-link-active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('nav-link-active');
                    }
                });
            }
        });
    }, observerOptions);

    // Observe each section
    if (sections.length > 0) {
        sections.forEach(section => {
            observer.observe(section);
        });
    }
};
