
// Mobile Menu Script
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.className = mobileMenu.classList.contains('hidden') ? 'ri-menu-line ri-lg' : 'ri-close-line ri-lg';
            }
        });
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.className = 'ri-menu-line ri-lg';
                }
            });
        });
    }
});

function LiveDemo() {
    window.open('https://movies-watchlist-clone.netlify.app/', '_blank');
  }
// Smooth Scroll Script
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for all navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80; // Height of fixed header
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Back to Top Button Script
document.addEventListener('DOMContentLoaded', function() {
    const backToTopButton = document.getElementById('back-to-top');
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.remove('opacity-0', 'invisible');
            backToTopButton.classList.add('opacity-100', 'visible');
        } else {
            backToTopButton.classList.remove('opacity-100', 'visible');
            backToTopButton.classList.add('opacity-0', 'invisible');
        }
    });
    // Scroll to top when button is clicked
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// Project Filtering Script
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.project-filter');
    const projectCards = document.querySelectorAll('.project-card');
    const loadMoreButton = document.getElementById('load-more');
    if (filterButtons.length > 0 && projectCards.length > 0 && loadMoreButton) {
        let visibleProjects = 5;
        function updateVisibleProjects() {
            let count = 0;
            const activeFilter = document.querySelector('.project-filter.bg-primary');
            if (activeFilter) {
                const filterValue = activeFilter.getAttribute('data-filter');
                projectCards.forEach(card => {
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        count++;
                        if (count <= visibleProjects) {
                            card.classList.remove('hidden');
                        } else {
                            card.classList.add('hidden');
                        }
                    }
                });
                const totalProjects = filterValue === 'all'
                    ? projectCards.length
                    : document.querySelectorAll(`.project-card[data-category="${filterValue}"]`).length;
                loadMoreButton.classList.toggle('hidden', visibleProjects >= totalProjects);
            }
        }
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                filterButtons.forEach(btn => {
                    btn.classList.remove('bg-primary', 'text-white');
                    btn.classList.add('bg-white', 'text-gray-700', 'hover:bg-gray-100');
                });
                this.classList.remove('bg-white', 'text-gray-700', 'hover:bg-gray-100');
                this.classList.add('bg-primary', 'text-white');
                projectCards.forEach(card => {
                    card.style.display = (filter === 'all' || card.getAttribute('data-category') === filter) ? '' : 'none';
                });
                visibleProjects = 5;
                updateVisibleProjects();
            });
        });
        loadMoreButton.addEventListener('click', function() {
            visibleProjects += 3;
            updateVisibleProjects();
        });
        updateVisibleProjects();
    }
});

// Skill Animation Script
document.addEventListener('DOMContentLoaded', function() {
    const skillBars = document.querySelectorAll('.skill-progress');
    if (skillBars.length > 0) {
        function isInViewport(element) {
            const rect = element.getBoundingClientRect();
            return (
                rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.bottom >= 0 &&
                rect.left <= (window.innerWidth || document.documentElement.clientWidth) &&
                rect.right >= 0
            );
        }
        function animateSkills() {
            skillBars.forEach(bar => {
                if (isInViewport(bar) && (!bar.style.width || bar.style.width === '0px')) {
                    const width = bar.getAttribute('data-width');
                    if (width) {
                        bar.style.width = width;
                    }
                }
            });
        }
        skillBars.forEach(bar => {
            bar.style.width = '0px';
        });
        let scrollTimeout;
        window.addEventListener('scroll', function() {
            if (scrollTimeout) {
                window.cancelAnimationFrame(scrollTimeout);
            }
            scrollTimeout = window.requestAnimationFrame(function() {
                animateSkills();
            });
        });
        animateSkills();
    }

});