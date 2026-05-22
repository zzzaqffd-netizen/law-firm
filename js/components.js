const Components = {
    header(currentPath) {
        const isPractices = currentPath.startsWith('/practices');
        const isAttorneys = currentPath.startsWith('/attorneys');
        const navLinks = [
            { href: '#/', label: 'Home', active: currentPath === '/' || currentPath === '' },
            { href: '#/about', label: 'Firm Overview', active: currentPath === '/about' },
            { 
                href: '#/practices', label: 'Practice Areas', active: isPractices,
                dropdown: [
                    { href: '#/practices/corporate', label: 'Corporate & Business' },
                    { href: '#/practices/family', label: 'Family Law' },
                    { href: '#/practices/real-estate', label: 'Real Estate' },
                    { href: '#/practices/criminal', label: 'Criminal Defense' }
                ]
            },
            { 
                href: '#/attorneys', label: 'Attorneys', active: isAttorneys,
                dropdown: [
                    { href: '#/attorneys', label: 'All Attorneys' },
                    { href: '#/attorneys/sterling', label: 'Robert Sterling (Partner)' },
                    { href: '#/attorneys/vance', label: 'Elena Vance (Partner)' }
                ]
            },
            { href: '#/results', label: 'Case Results', active: currentPath === '/results' },
            { href: '#/testimonials', label: 'Testimonials', active: currentPath === '/testimonials' },
            { href: '#/insights', label: 'News & Insights', active: currentPath === '/insights' },
            { href: '#/contact', label: 'Contact', active: currentPath === '/contact' },
        ];

        return `
            <header class="header" id="main-header">
                <div class="header-inner">
                    <a href="#/" class="header-logo">
                        <div class="header-logo-title">STERLING & VANCE</div>
                        <div class="header-logo-subtitle">Attorneys at Law</div>
                    </a>
                    <nav class="nav-menu" id="nav-menu">
                        ${navLinks.map(link => {
                            if (link.dropdown) {
                                return `
                                    <div class="nav-dropdown">
                                        <a href="${link.href}" class="nav-link ${link.active ? 'active' : ''}">${link.label} <i class="fas fa-chevron-down" style="font-size: 0.7em; margin-left: 4px;"></i></a>
                                        <div class="nav-dropdown-menu">
                                            ${link.dropdown.map(item => `<a href="${item.href}" class="nav-dropdown-item">${item.label}</a>`).join('')}
                                        </div>
                                    </div>
                                `;
                            }
                            return `<a href="${link.href}" class="nav-link ${link.active ? 'active' : ''}">${link.label}</a>`;
                        }).join('')}
                    </nav>
                    <div class="header-cta" id="header-cta">
                        <a href="tel:+18005550199" style="font-weight: 700; color: var(--primary); margin-right: 16px;"><i class="fas fa-phone" style="color: var(--secondary);"></i> (800) 555-0199</a>
                        <a href="#/contact" class="btn btn-primary btn-sm">Free Consultation</a>
                    </div>
                    <div class="mobile-toggle" id="mobile-toggle" onclick="Components.toggleMobile()">
                        <span></span><span></span><span></span>
                    </div>
                </div>
            </header>
        `;
    },

    toggleMobile() {
        document.getElementById('nav-menu').classList.toggle('mobile-open');
        document.getElementById('mobile-toggle').classList.toggle('active');
        document.body.style.overflow = document.getElementById('nav-menu').classList.contains('mobile-open') ? 'hidden' : '';
    },

    footer() {
        return `
            <footer class="footer">
                <div class="container">
                    <div class="footer-grid">
                        <div class="footer-brand">
                            <a href="#/" class="header-logo">
                                <div class="header-logo-title" style="color: white;">STERLING & VANCE</div>
                                <div class="header-logo-subtitle">Attorneys at Law</div>
                            </a>
                            <p>Providing exceptional legal representation with integrity, dedication, and a commitment to achieving the best possible outcomes for our clients.</p>
                            <div style="margin-top: var(--space-6);">
                                <h4 style="font-size: 1rem; margin-bottom: 8px;">New York Office</h4>
                                <p style="color: rgba(255,255,255,0.6); font-size: 0.9rem;">120 Broadway, Suite 3400<br>New York, NY 10271</p>
                            </div>
                        </div>
                        <div class="footer-column">
                            <h4>Practice Areas</h4>
                            <div class="footer-links">
                                <a href="#/practices/corporate" class="footer-link">Corporate Law</a>
                                <a href="#/practices/family" class="footer-link">Family Law</a>
                                <a href="#/practices/real-estate" class="footer-link">Real Estate</a>
                                <a href="#/practices/criminal" class="footer-link">Criminal Defense</a>
                            </div>
                        </div>
                        <div class="footer-column">
                            <h4>Quick Links</h4>
                            <div class="footer-links">
                                <a href="#/about" class="footer-link">Firm Overview</a>
                                <a href="#/attorneys" class="footer-link">Our Attorneys</a>
                                <a href="#/results" class="footer-link">Case Results</a>
                                <a href="#/fees" class="footer-link">Fees & Pricing</a>
                            </div>
                        </div>
                        <div class="footer-column">
                            <h4>Contact Us</h4>
                            <div class="footer-links">
                                <span class="footer-link" style="color: white;"><i class="fas fa-phone" style="color: var(--secondary);"></i> (800) 555-0199</span>
                                <span class="footer-link" style="color: white;"><i class="fas fa-envelope" style="color: var(--secondary);"></i> info@sterlingvance.com</span>
                                <a href="#/contact" class="btn btn-outline btn-sm" style="margin-top: 16px; border-color: rgba(255,255,255,0.3);">Contact Form</a>
                            </div>
                        </div>
                    </div>
                    <div class="footer-bottom">
                        <p>© 2026 Sterling & Vance LLP. All rights reserved. Attorney Advertising.</p>
                        <div style="display: flex; gap: var(--space-4);">
                            <a href="#" class="footer-link">Privacy Policy</a>
                            <a href="#" class="footer-link">Disclaimer</a>
                        </div>
                    </div>
                </div>
            </footer>
        `;
    },

    pageHero(title, subtitle) {
        return `
            <section class="page-hero">
                <div class="container container-narrow">
                    <h1 class="section-title animate-in">${title}</h1>
                    ${subtitle ? `<p class="section-subtitle animate-in delay-1">${subtitle}</p>` : ''}
                </div>
            </section>
        `;
    },
    
    ctaBanner() {
        return `
            <section class="section section-dark text-center">
                <div class="container container-narrow">
                    <div class="animate-in">
                        <h2 class="section-title" style="margin-bottom: var(--space-4);">Schedule a Free Consultation</h2>
                        <p class="section-subtitle mb-8" style="color: rgba(255,255,255,0.8);">Discuss your legal matter confidentially with our experienced attorneys. We are here to help you navigate complex legal challenges.</p>
                        <div style="display: flex; gap: var(--space-4); justify-content: center;">
                            <a href="#/contact" class="btn btn-primary btn-lg">Request Consultation</a>
                            <a href="tel:+18005550199" class="btn btn-outline btn-lg"><i class="fas fa-phone"></i> Call (800) 555-0199</a>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },

    sidebarLayout(contentHtml, currentActive) {
        const links = [
            { href: '#/practices/corporate', label: 'Corporate & Business Law', id: 'corporate' },
            { href: '#/practices/family', label: 'Family Law', id: 'family' },
            { href: '#/practices/real-estate', label: 'Real Estate Law', id: 'real-estate' },
            { href: '#/practices/criminal', label: 'Criminal Defense', id: 'criminal' },
        ];
        
        return `
            <section class="section">
                <div class="container">
                    <div class="page-with-sidebar">
                        <div class="page-main-content">
                            ${contentHtml}
                        </div>
                        <aside>
                            <div class="sidebar-menu animate-in">
                                <div class="sidebar-menu-title">Practice Areas</div>
                                ${links.map(l => `<a href="${l.href}" class="sidebar-link ${l.id === currentActive ? 'active' : ''}">${l.label}</a>`).join('')}
                            </div>
                            
                            <div class="sidebar-menu animate-in delay-1 mt-6" style="background: var(--primary-dark); color: white; border-color: var(--primary-dark); padding: var(--space-6);">
                                <h4 style="color: white; margin-bottom: var(--space-2); font-family: var(--font-serif); font-size: var(--font-size-xl);">Need Legal Help?</h4>
                                <p style="color: rgba(255,255,255,0.8); font-size: var(--font-size-sm); margin-bottom: var(--space-4);">Contact us today for a confidential case evaluation.</p>
                                <a href="tel:+18005550199" style="display: block; font-size: var(--font-size-lg); font-weight: 700; color: var(--secondary); margin-bottom: var(--space-4);"><i class="fas fa-phone"></i> (800) 555-0199</a>
                                <a href="#/contact" class="btn btn-primary" style="width: 100%;">Contact Us</a>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>
        `;
    }
};
