// Simple JavaScript for Portfolio

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Update footer year
    document.getElementById('currentYear').textContent = new Date().getFullYear();

    // 2. Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                const navCollapse = document.querySelector('.navbar-collapse');
                if (navCollapse.classList.contains('show')) {
                    navCollapse.classList.remove('show');
                }
            }
        });
    });

    // 3. Active navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Call on load

    // 4. Calculate GPA for each year
    function calculateGPA(year) {
        const gradePoints = {
            'A': 4.0,
            'B+': 3.3,
            'B': 3.0,
            'C+': 2.3,
            'C': 2.0
        };

        const accordionBody = document.querySelector(`#year${year} .accordion-body`);
        const badges = accordionBody.querySelectorAll('.badge');
        
        let total = 0;
        let count = 0;

        badges.forEach(badge => {
            const grade = badge.textContent.trim();
            if (gradePoints[grade]) {
                total += gradePoints[grade];
                count++;
            }
        });

        if (count > 0) {
            const gpa = (total / count).toFixed(2);
            const gpaDiv = document.createElement('div');
            gpaDiv.className = 'alert alert-info mt-3 text-center';
            gpaDiv.innerHTML = `<strong>Year GPA:</strong> ${gpa} / 4.0`;
            accordionBody.appendChild(gpaDiv);
        }
    }

    // Calculate GPA for years 1-3 (not 4th year as it's in progress)
    calculateGPA(1);
    calculateGPA(2);
    calculateGPA(3);

    // 5. Log welcome message
    console.log('Portfolio loaded successfully!');
});