 // Handle email form submission
        function handleEmailSubmit(event) {
            event.preventDefault();
            const emailInput = document.getElementById('emailInput');
            const successMessage = document.getElementById('successMessage');

            if (emailInput.value) {
                successMessage.classList.add('show');
                emailInput.value = '';

                setTimeout(() => {
                    successMessage.classList.remove('show');
                }, 3000);
            }
        }

        // Smooth scroll for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Add fade-in animation to elements on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe project cards and sections
        document.querySelectorAll('.project-card, .featured-project, section').forEach(el => {
            observer.observe(el);
        });