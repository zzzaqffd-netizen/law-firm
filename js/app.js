const App = {
    routes: {
        '/': Pages.home,
        '/about': Pages.about,
        '/practices': Pages.practices,
        '/practices/corporate': Pages.practiceCorporate,
        '/practices/family': Pages.practiceFamily,
        '/practices/real-estate': Pages.practiceRealEstate,
        '/practices/criminal': Pages.practiceCriminal,
        '/attorneys': Pages.attorneys,
        '/attorneys/sterling': Pages.attorneySterling,
        '/attorneys/vance': Pages.attorneyVance,
        '/results': Pages.results,
        '/testimonials': Pages.testimonials,
        '/insights': Pages.insights,
        '/faq': Pages.faq,
        '/fees': Pages.fees,
        '/contact': Pages.contact,
    },

    currentPath: '/',

    getPath() {
        return window.location.hash.replace('#', '') || '/';
    },

    render() {
        const path = this.getPath();
        this.currentPath = path;

        const pageRenderer = this.routes[path];
        const app = document.getElementById('app');

        if (!pageRenderer) {
            app.innerHTML = `
                ${Components.header(path)}
                <div style="min-height: 80vh; display: flex; align-items: center; justify-content: center; text-align: center; padding-top: 100px;">
                    <div>
                        <h1 style="font-size: 8rem; line-height: 1; font-weight: 700; color: var(--primary); font-family: var(--font-serif);">404</h1>
                        <p style="font-size: 1.5rem; color: var(--text-secondary); margin-bottom: 2rem;">Page not found</p>
                        <a href="#/" class="btn btn-primary">Back to Home</a>
                    </div>
                </div>
                ${Components.footer()}
            `;
        } else {
            app.innerHTML = `
                ${Components.header(path)}
                ${pageRenderer()}
                ${Components.footer()}
            `;
        }

        window.scrollTo({ top: 0, behavior: 'instant' });
        document.body.style.overflow = '';
        
        Animations.reinit();
        this.initHeaderScroll();
    },

    initHeaderScroll() {
        const header = document.getElementById('main-header');
        if (!header) return;

        const onScroll = () => {
            if (window.scrollY > 50) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        };

        window.removeEventListener('scroll', this._scrollHandler);
        this._scrollHandler = onScroll;
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    },

    init() {
        window.addEventListener('hashchange', () => this.render());
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href^="#"]');
            if (link) {
                const targetPath = link.getAttribute('href').replace('#', '');
                if (targetPath === this.currentPath) {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            }
        });
        
        this.render();
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());
