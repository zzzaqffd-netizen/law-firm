const Animations = {
    init() {
        this.observeElements();
        this.initCounters();
    },

    reinit() {
        setTimeout(() => {
            this.init();
        }, 100);
    },

    observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        document.querySelectorAll('.animate-in').forEach(el => {
            el.classList.remove('visible');
            observer.observe(el);
        });
    },

    initCounters() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('[data-counter]').forEach(el => {
            observer.observe(el);
        });
    },

    animateCounter(el) {
        const target = parseInt(el.getAttribute('data-target'));
        const suffix = el.getAttribute('data-suffix') || '';
        const prefix = el.getAttribute('data-prefix') || '';
        const duration = 2000;
        const steps = 60;
        const stepTime = duration / steps;
        
        let current = 0;
        const increment = target / steps;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                el.innerText = prefix + target + suffix;
                clearInterval(timer);
            } else {
                el.innerText = prefix + Math.floor(current) + suffix;
            }
        }, stepTime);
    }
};
