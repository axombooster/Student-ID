        // Add interactive hover effects
        document.querySelector('.id-card').addEventListener('mouseenter', function() {
            this.style.transform = 'rotateY(180deg)';
        });
        
        document.querySelector('.id-card').addEventListener('mouseleave', function() {
            this.style.transform = 'rotateY(0deg)';
        });
        
        // Add click functionality for mobile devices
        document.querySelector('.id-card').addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                this.style.transform = this.style.transform === 'rotateY(180deg)' ? 'rotateY(0deg)' : 'rotateY(180deg)';
            }
        });