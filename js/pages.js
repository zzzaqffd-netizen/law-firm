const Pages = {
    // 1. HOME
    home() {
        return `
            <section class="hero-home">
                <div class="container">
                    <div class="hero-home-content animate-in">
                        <div class="section-label" style="color: var(--secondary);">Established 1995</div>
                        <h1 class="hero-home-title">Relentless Advocacy.<br>Proven Results.</h1>
                        <p class="hero-home-subtitle">Sterling & Vance LLP is a premier New York law firm dedicated to providing exceptional legal representation across corporate, family, real estate, and criminal defense matters.</p>
                        <div class="hero-actions">
                            <a href="#/contact" class="btn btn-primary btn-lg">Request Consultation</a>
                            <a href="#/practices" class="btn btn-outline btn-lg" style="color: white; border-color: white;">Our Practice Areas</a>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section">
                <div class="container">
                    <div class="text-center mb-12">
                        <span class="section-label">Expertise</span>
                        <h2 class="section-title">Practice Areas</h2>
                    </div>
                    <div class="practice-grid">
                        <div class="practice-card animate-in delay-1">
                            <div class="practice-icon"><i class="fas fa-briefcase"></i></div>
                            <h3>Corporate & Business</h3>
                            <p>Comprehensive legal strategies for startups, SMEs, and large corporations. M&A, contracts, and compliance.</p>
                            <a href="#/practices/corporate" class="practice-link">Learn More <i class="fas fa-arrow-right"></i></a>
                        </div>
                        <div class="practice-card animate-in delay-2">
                            <div class="practice-icon"><i class="fas fa-home"></i></div>
                            <h3>Family Law</h3>
                            <p>Compassionate representation in divorce, child custody, alimony, and prenuptial agreements.</p>
                            <a href="#/practices/family" class="practice-link">Learn More <i class="fas fa-arrow-right"></i></a>
                        </div>
                        <div class="practice-card animate-in delay-3">
                            <div class="practice-icon"><i class="fas fa-building"></i></div>
                            <h3>Real Estate</h3>
                            <p>Expert guidance through commercial and residential real estate transactions and litigation.</p>
                            <a href="#/practices/real-estate" class="practice-link">Learn More <i class="fas fa-arrow-right"></i></a>
                        </div>
                        <div class="practice-card animate-in delay-4">
                            <div class="practice-icon"><i class="fas fa-balance-scale"></i></div>
                            <h3>Criminal Defense</h3>
                            <p>Aggressive defense for white-collar crimes, DUIs, and federal offenses protecting your rights.</p>
                            <a href="#/practices/criminal" class="practice-link">Learn More <i class="fas fa-arrow-right"></i></a>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section section-dark">
                <div class="container">
                    <div class="stats-grid">
                        <div>
                            <div class="stat-val" data-counter data-target="25" data-suffix="+">0+</div>
                            <div class="stat-label">Years Experience</div>
                        </div>
                        <div>
                            <div class="stat-val" data-counter data-target="50" data-prefix="$" data-suffix="M+">0</div>
                            <div class="stat-label">Recovered for Clients</div>
                        </div>
                        <div>
                            <div class="stat-val" data-counter data-target="98" data-suffix="%">0%</div>
                            <div class="stat-label">Success Rate</div>
                        </div>
                        <div>
                            <div class="stat-val" data-counter data-target="1500" data-suffix="+">0+</div>
                            <div class="stat-label">Cases Handled</div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section">
                <div class="container">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-12); align-items: center;">
                        <div class="animate-in">
                            <span class="section-label">Our Attorneys</span>
                            <h2 class="section-title">Legal Excellence</h2>
                            <p class="mb-6 text-secondary">Our partners bring decades of combined experience from top-tier law schools and rigorous courtroom battles. We approach every case with meticulous preparation and unwavering dedication.</p>
                            <a href="#/attorneys" class="btn btn-outline">Meet the Team</a>
                        </div>
                        <div class="attorney-grid animate-in delay-1">
                            <a href="#/attorneys/sterling" class="attorney-card">
                                <div class="attorney-photo">👨🏼‍⚖️</div>
                                <div class="attorney-name">Robert Sterling</div>
                                <div class="attorney-role">Managing Partner</div>
                            </a>
                            <a href="#/attorneys/vance" class="attorney-card">
                                <div class="attorney-photo">👩🏻‍⚖️</div>
                                <div class="attorney-name">Elena Vance</div>
                                <div class="attorney-role">Senior Partner</div>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
            
            ${Components.ctaBanner()}
        `;
    },

    // 2. ABOUT US
    about() {
        return `
            ${Components.pageHero('Firm Overview', 'A legacy of legal excellence since 1995.')}
            
            <section class="section">
                <div class="container">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-12); align-items: center;">
                        <div class="animate-in">
                            <h2 class="section-title">Built on integrity, driven by results.</h2>
                            <p class="mb-4 text-secondary">Sterling & Vance LLP was founded on a simple principle: to provide the highest caliber of legal representation while maintaining a deep commitment to our clients' best interests.</p>
                            <p class="mb-6 text-secondary">Over the past three decades, we have grown from a small boutique practice into one of New York's most respected full-service law firms. Our attorneys have been recognized by Super Lawyers, Martindale-Hubbell, and Best Lawyers in America.</p>
                        </div>
                        <div class="animate-in delay-1">
                            <div style="width: 100%; aspect-ratio: 4/3; background: var(--bg-card); border: 1px solid var(--border-color); display: flex; align-items: center; justify-content: center; font-size: 5rem;">🏛️</div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section section-dark">
                <div class="container">
                    <div class="text-center mb-12">
                        <h2 class="section-title">Our Core Values</h2>
                    </div>
                    <div class="practice-grid">
                        <div class="practice-card animate-in" style="background: transparent; border-color: rgba(255,255,255,0.2);">
                            <h3 style="color: white;">Fierce Advocacy</h3>
                            <p style="color: rgba(255,255,255,0.7);">We fight tirelessly for our clients in and out of the courtroom.</p>
                        </div>
                        <div class="practice-card animate-in delay-1" style="background: transparent; border-color: rgba(255,255,255,0.2);">
                            <h3 style="color: white;">Absolute Integrity</h3>
                            <p style="color: rgba(255,255,255,0.7);">Honesty and ethical practice form the foundation of our firm.</p>
                        </div>
                        <div class="practice-card animate-in delay-2" style="background: transparent; border-color: rgba(255,255,255,0.2);">
                            <h3 style="color: white;">Client-Centric</h3>
                            <p style="color: rgba(255,255,255,0.7);">We prioritize clear communication and personalized attention.</p>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },

    // 3. PRACTICES OVERVIEW
    practices() {
        return `
            ${Components.pageHero('Practice Areas', 'Comprehensive legal solutions tailored to your needs.')}
            
            <section class="section">
                <div class="container">
                    <div class="practice-grid">
                        <div class="practice-card animate-in">
                            <div class="practice-icon"><i class="fas fa-briefcase"></i></div>
                            <h3>Corporate & Business</h3>
                            <p>Mergers & acquisitions, contract disputes, business formation, and corporate governance.</p>
                            <a href="#/practices/corporate" class="practice-link">Learn More <i class="fas fa-arrow-right"></i></a>
                        </div>
                        <div class="practice-card animate-in delay-1">
                            <div class="practice-icon"><i class="fas fa-home"></i></div>
                            <h3>Family Law</h3>
                            <p>Divorce, child custody, alimony, prenuptial agreements, and domestic disputes.</p>
                            <a href="#/practices/family" class="practice-link">Learn More <i class="fas fa-arrow-right"></i></a>
                        </div>
                        <div class="practice-card animate-in delay-2">
                            <div class="practice-icon"><i class="fas fa-building"></i></div>
                            <h3>Real Estate</h3>
                            <p>Commercial leasing, property disputes, zoning laws, and residential transactions.</p>
                            <a href="#/practices/real-estate" class="practice-link">Learn More <i class="fas fa-arrow-right"></i></a>
                        </div>
                        <div class="practice-card animate-in delay-3">
                            <div class="practice-icon"><i class="fas fa-balance-scale"></i></div>
                            <h3>Criminal Defense</h3>
                            <p>White-collar crimes, federal offenses, DUIs, and major felonies.</p>
                            <a href="#/practices/criminal" class="practice-link">Learn More <i class="fas fa-arrow-right"></i></a>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },

    // 4. CORPORATE
    practiceCorporate() {
        const content = `
            <div class="animate-in">
                <h2 class="section-title">Corporate & Business Law</h2>
                <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'><rect width='100%' height='100%' fill='%23f1f5f9'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='50'>💼</text></svg>" style="width: 100%; height: 300px; object-fit: cover; margin-bottom: var(--space-6); border-radius: var(--radius-sm);" alt="Corporate Law">
                <p class="mb-4">In today's fast-paced business environment, you need legal counsel that understands both the law and your bottom line. Sterling & Vance LLP provides strategic legal advice to businesses of all sizes, from tech startups to established Fortune 500 companies.</p>
                
                <h3 class="mt-8 mb-4">Our Corporate Services</h3>
                <ul style="list-style: disc; margin-left: var(--space-4); margin-bottom: var(--space-6); color: var(--text-secondary);">
                    <li class="mb-2"><strong>Business Formation:</strong> LLCs, C-Corps, S-Corps, and Partnerships.</li>
                    <li class="mb-2"><strong>Mergers & Acquisitions:</strong> Due diligence, negotiation, and closing.</li>
                    <li class="mb-2"><strong>Contract Drafting & Negotiation:</strong> Vendor agreements, employment contracts, and NDAs.</li>
                    <li class="mb-2"><strong>Commercial Litigation:</strong> Breach of contract, shareholder disputes, and fraud.</li>
                </ul>
                
                <p>We focus on mitigating risk so you can focus on growing your business. Contact us today to discuss how we can serve as your outside general counsel.</p>
            </div>
        `;
        return Components.pageHero('Corporate & Business Law', '') + Components.sidebarLayout(content, 'corporate');
    },

    // 5. FAMILY
    practiceFamily() {
        const content = `
            <div class="animate-in">
                <h2 class="section-title">Family Law</h2>
                <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'><rect width='100%' height='100%' fill='%23f1f5f9'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='50'>👨‍👩‍👧‍👦</text></svg>" style="width: 100%; height: 300px; object-fit: cover; margin-bottom: var(--space-6); border-radius: var(--radius-sm);" alt="Family Law">
                <p class="mb-4">Family law matters are deeply personal and emotionally taxing. We provide compassionate yet fierce representation to protect your interests, your assets, and your children during life's most difficult transitions.</p>
                
                <h3 class="mt-8 mb-4">Our Family Law Services</h3>
                <ul style="list-style: disc; margin-left: var(--space-4); margin-bottom: var(--space-6); color: var(--text-secondary);">
                    <li class="mb-2"><strong>Divorce & Separation:</strong> High-net-worth divorces and contested separations.</li>
                    <li class="mb-2"><strong>Child Custody & Support:</strong> Prioritizing the well-being of the children.</li>
                    <li class="mb-2"><strong>Alimony / Spousal Support:</strong> Ensuring fair financial arrangements.</li>
                    <li class="mb-2"><strong>Prenuptial & Postnuptial Agreements:</strong> Protecting your future assets.</li>
                </ul>
                
                <p>We strive for amicable resolutions through mediation when possible, but are fully prepared to aggressively litigate in court when necessary.</p>
            </div>
        `;
        return Components.pageHero('Family Law', '') + Components.sidebarLayout(content, 'family');
    },

    // 6. REAL ESTATE
    practiceRealEstate() {
        const content = `
            <div class="animate-in">
                <h2 class="section-title">Real Estate Law</h2>
                <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'><rect width='100%' height='100%' fill='%23f1f5f9'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='50'>🏢</text></svg>" style="width: 100%; height: 300px; object-fit: cover; margin-bottom: var(--space-6); border-radius: var(--radius-sm);" alt="Real Estate Law">
                <p class="mb-4">The real estate market is complex and highly regulated. Whether you are a developer, investor, landlord, or first-time homebuyer, our experienced real estate attorneys ensure your transactions are smooth and your investments are protected.</p>
                
                <h3 class="mt-8 mb-4">Our Real Estate Services</h3>
                <ul style="list-style: disc; margin-left: var(--space-4); margin-bottom: var(--space-6); color: var(--text-secondary);">
                    <li class="mb-2"><strong>Commercial Real Estate:</strong> Acquisitions, dispositions, and financing.</li>
                    <li class="mb-2"><strong>Commercial Leasing:</strong> Drafting and negotiating leases for landlords and tenants.</li>
                    <li class="mb-2"><strong>Zoning & Land Use:</strong> Navigating municipal boards and regulations.</li>
                    <li class="mb-2"><strong>Real Estate Litigation:</strong> Boundary disputes, title defects, and breach of contract.</li>
                </ul>
                
                <p>Don't let legal hurdles stall your project. Let our experts guide you from contract to closing.</p>
            </div>
        `;
        return Components.pageHero('Real Estate Law', '') + Components.sidebarLayout(content, 'real-estate');
    },

    // 7. CRIMINAL DEFENSE
    practiceCriminal() {
        const content = `
            <div class="animate-in">
                <h2 class="section-title">Criminal Defense</h2>
                <img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'><rect width='100%' height='100%' fill='%23f1f5f9'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='50'>⚖️</text></svg>" style="width: 100%; height: 300px; object-fit: cover; margin-bottom: var(--space-6); border-radius: var(--radius-sm);" alt="Criminal Defense">
                <p class="mb-4">When your freedom, reputation, and livelihood are on the line, you need a defense team that is unafraid to challenge the prosecution. We provide aggressive, strategic defense for individuals facing serious state and federal charges.</p>
                
                <h3 class="mt-8 mb-4">Our Defense Services</h3>
                <ul style="list-style: disc; margin-left: var(--space-4); margin-bottom: var(--space-6); color: var(--text-secondary);">
                    <li class="mb-2"><strong>White-Collar Crime:</strong> Fraud, embezzlement, insider trading.</li>
                    <li class="mb-2"><strong>Federal Offenses:</strong> Conspiracy, RICO, and cybercrimes.</li>
                    <li class="mb-2"><strong>Drug Offenses:</strong> Trafficking, possession, and distribution.</li>
                    <li class="mb-2"><strong>DUI / DWI:</strong> Protecting your driving privileges and avoiding jail time.</li>
                </ul>
                
                <p>We thoroughly investigate every detail of your case to build the strongest possible defense. Time is critical—contact us immediately if you are under investigation.</p>
            </div>
        `;
        return Components.pageHero('Criminal Defense', '') + Components.sidebarLayout(content, 'criminal');
    },

    // 8. ATTORNEYS
    attorneys() {
        return `
            ${Components.pageHero('Our Attorneys', 'Dedicated advocates with a proven track record.')}
            <section class="section">
                <div class="container">
                    <div class="attorney-grid">
                        <a href="#/attorneys/sterling" class="attorney-card animate-in">
                            <div class="attorney-photo">👨🏼‍⚖️</div>
                            <div class="attorney-name">Robert Sterling</div>
                            <div class="attorney-role">Managing Partner</div>
                        </a>
                        <a href="#/attorneys/vance" class="attorney-card animate-in delay-1">
                            <div class="attorney-photo">👩🏻‍⚖️</div>
                            <div class="attorney-name">Elena Vance</div>
                            <div class="attorney-role">Senior Partner</div>
                        </a>
                        <a href="#/" class="attorney-card animate-in delay-2">
                            <div class="attorney-photo">👨🏽‍💼</div>
                            <div class="attorney-name">Michael Chang</div>
                            <div class="attorney-role">Partner (Real Estate)</div>
                        </a>
                        <a href="#/" class="attorney-card animate-in delay-3">
                            <div class="attorney-photo">👩🏽‍💼</div>
                            <div class="attorney-name">Sarah Jenkins</div>
                            <div class="attorney-role">Associate (Family Law)</div>
                        </a>
                    </div>
                </div>
            </section>
        `;
    },

    // 9. ATTORNEY STERLING
    attorneySterling() {
        return `
            ${Components.pageHero('Robert Sterling', 'Managing Partner')}
            <section class="section">
                <div class="container container-narrow">
                    <div style="display: flex; gap: var(--space-8); margin-bottom: var(--space-8); align-items: flex-start;">
                        <div style="width: 250px; flex-shrink: 0; aspect-ratio: 3/4; background: var(--bg-card); display: flex; align-items: center; justify-content: center; font-size: 80px; border: 1px solid var(--border-color);">👨🏼‍⚖️</div>
                        <div>
                            <h2 class="section-title" style="margin-bottom: var(--space-2);">Robert Sterling, Esq.</h2>
                            <div class="text-gold" style="font-weight: 600; text-transform: uppercase; letter-spacing: 1px; margin-bottom: var(--space-4);">Corporate Litigation</div>
                            <p class="mb-4">Robert Sterling is the founding partner of Sterling & Vance LLP. With over 30 years of experience in complex corporate litigation, he has successfully represented Fortune 500 companies in high-stakes boardroom disputes, antitrust cases, and securities fraud litigation.</p>
                            <div style="display: flex; gap: var(--space-4);">
                                <a href="mailto:rsterling@sterlingvance.com" class="btn btn-outline btn-sm"><i class="fas fa-envelope"></i> Email</a>
                                <a href="https://linkedin.com" target="_blank" class="btn btn-outline btn-sm"><i class="fab fa-linkedin"></i> LinkedIn</a>
                            </div>
                        </div>
                    </div>
                    
                    <h3 class="mb-4">Education</h3>
                    <ul style="list-style: disc; margin-left: var(--space-4); margin-bottom: var(--space-6); color: var(--text-secondary);">
                        <li>J.D., Harvard Law School (Magna Cum Laude)</li>
                        <li>B.A. in Economics, Yale University</li>
                    </ul>

                    <h3 class="mb-4">Bar Admissions</h3>
                    <ul style="list-style: disc; margin-left: var(--space-4); margin-bottom: var(--space-6); color: var(--text-secondary);">
                        <li>New York State Bar</li>
                        <li>U.S. District Court, Southern District of New York</li>
                        <li>U.S. Supreme Court</li>
                    </ul>
                </div>
            </section>
        `;
    },

    // 10. ATTORNEY VANCE
    attorneyVance() {
        return `
            ${Components.pageHero('Elena Vance', 'Senior Partner')}
            <section class="section">
                <div class="container container-narrow">
                    <div style="display: flex; gap: var(--space-8); margin-bottom: var(--space-8); align-items: flex-start;">
                        <div style="width: 250px; flex-shrink: 0; aspect-ratio: 3/4; background: var(--bg-card); display: flex; align-items: center; justify-content: center; font-size: 80px; border: 1px solid var(--border-color);">👩🏻‍⚖️</div>
                        <div>
                            <h2 class="section-title" style="margin-bottom: var(--space-2);">Elena Vance, Esq.</h2>
                            <div class="text-gold" style="font-weight: 600; text-transform: uppercase; letter-spacing: 1px; margin-bottom: var(--space-4);">Criminal Defense & Family Law</div>
                            <p class="mb-4">A former federal prosecutor, Elena Vance brings a unique perspective to criminal defense and high-net-worth divorce cases. Known for her aggressive cross-examination skills and strategic brilliance, she has secured dismissals and favorable settlements in incredibly complex cases.</p>
                            <div style="display: flex; gap: var(--space-4);">
                                <a href="mailto:evance@sterlingvance.com" class="btn btn-outline btn-sm"><i class="fas fa-envelope"></i> Email</a>
                                <a href="https://linkedin.com" target="_blank" class="btn btn-outline btn-sm"><i class="fab fa-linkedin"></i> LinkedIn</a>
                            </div>
                        </div>
                    </div>
                    
                    <h3 class="mb-4">Education</h3>
                    <ul style="list-style: disc; margin-left: var(--space-4); margin-bottom: var(--space-6); color: var(--text-secondary);">
                        <li>J.D., Columbia Law School (Harlan Fiske Stone Scholar)</li>
                        <li>B.A. in Political Science, NYU</li>
                    </ul>

                    <h3 class="mb-4">Awards & Honors</h3>
                    <ul style="list-style: disc; margin-left: var(--space-4); margin-bottom: var(--space-6); color: var(--text-secondary);">
                        <li>Super Lawyers - Top 50 Women in Law (2022-2025)</li>
                        <li>National Trial Lawyers: Top 100</li>
                    </ul>
                </div>
            </section>
        `;
    },

    // 11. RESULTS
    results() {
        return `
            ${Components.pageHero('Case Results', 'A history of maximizing client outcomes.')}
            <section class="section">
                <div class="container container-narrow">
                    <p class="mb-8 text-center text-secondary">Please note that prior results do not guarantee a similar outcome. Each case is unique.</p>
                    
                    <div class="result-row animate-in">
                        <div class="result-amount">$12.5M</div>
                        <div class="result-desc">
                            <div class="result-category">Corporate Litigation</div>
                            <p>Settlement secured for a tech startup in a breach of fiduciary duty and trade secret misappropriation case.</p>
                        </div>
                    </div>
                    
                    <div class="result-row animate-in delay-1">
                        <div class="result-amount">Not Guilty</div>
                        <div class="result-desc">
                            <div class="result-category">Criminal Defense</div>
                            <p>Full acquittal at trial for a CEO falsely accused of federal wire fraud and embezzlement.</p>
                        </div>
                    </div>
                    
                    <div class="result-row animate-in delay-2">
                        <div class="result-amount">$4.2M</div>
                        <div class="result-desc">
                            <div class="result-category">Real Estate Litigation</div>
                            <p>Jury verdict in favor of a commercial landlord in a complex lease dispute and property damage claim.</p>
                        </div>
                    </div>
                    
                    <div class="result-row animate-in delay-3">
                        <div class="result-amount">Favorable Settlement</div>
                        <div class="result-desc">
                            <div class="result-category">Family Law</div>
                            <p>Secured full primary custody and a highly favorable alimony structure in a contested high-net-worth divorce.</p>
                        </div>
                    </div>
                </div>
            </section>
            ${Components.ctaBanner()}
        `;
    },

    // 12. TESTIMONIALS
    testimonials() {
        return `
            ${Components.pageHero('Client Testimonials', 'Read what our past clients have to say.')}
            <section class="section">
                <div class="container">
                    <div class="testimonial-grid">
                        <div class="testimonial-card animate-in">
                            <p class="testimonial-quote">"Robert Sterling is a legal mastermind. He navigated our company through a seemingly impossible shareholder dispute and saved our business. We will never use another law firm."</p>
                            <div class="testimonial-author">- Tech CEO, New York</div>
                        </div>
                        <div class="testimonial-card animate-in delay-1">
                            <p class="testimonial-quote">"Elena Vance was my rock during the most difficult time of my life. Her courtroom presence is commanding, and she fought for my children as if they were her own."</p>
                            <div class="testimonial-author">- J.M., Family Law Client</div>
                        </div>
                        <div class="testimonial-card animate-in delay-2">
                            <p class="testimonial-quote">"I was facing federal charges and thought my life was over. The team at Sterling & Vance proved my innocence and gave me my life back. I am forever grateful."</p>
                            <div class="testimonial-author">- D.T., Criminal Defense Client</div>
                        </div>
                        <div class="testimonial-card animate-in delay-3">
                            <p class="testimonial-quote">"The real estate group here is top-notch. They closed a highly complex commercial acquisition for us in record time, spotting issues other lawyers missed."</p>
                            <div class="testimonial-author">- Commercial Developer</div>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },

    // 13. INSIGHTS
    insights() {
        return `
            ${Components.pageHero('News & Insights', 'Legal updates, firm news, and legal analysis.')}
            <section class="section">
                <div class="container container-narrow">
                    <div style="display: flex; flex-direction: column; gap: var(--space-8);">
                        <div class="animate-in" style="border-bottom: 1px solid var(--border-color); padding-bottom: var(--space-6);">
                            <div style="color: var(--secondary); font-size: var(--font-size-sm); font-weight: 600; text-transform: uppercase; margin-bottom: var(--space-2);">Corporate Law • Oct 12, 2026</div>
                            <h3 style="font-size: var(--font-size-2xl); margin-bottom: var(--space-2);">New Regulations Impacting Tech M&A in 2027</h3>
                            <p style="color: var(--text-secondary); margin-bottom: var(--space-4);">An analysis of the FTC's recent guidelines and how they will affect mergers and acquisitions in the technology sector next year.</p>
                            <a href="#/" class="btn btn-outline btn-sm">Read Article</a>
                        </div>
                        <div class="animate-in delay-1" style="border-bottom: 1px solid var(--border-color); padding-bottom: var(--space-6);">
                            <div style="color: var(--secondary); font-size: var(--font-size-sm); font-weight: 600; text-transform: uppercase; margin-bottom: var(--space-2);">Firm News • Sep 28, 2026</div>
                            <h3 style="font-size: var(--font-size-2xl); margin-bottom: var(--space-2);">Elena Vance Named to "Top 50 Women in Law"</h3>
                            <p style="color: var(--text-secondary); margin-bottom: var(--space-4);">We are proud to announce that Senior Partner Elena Vance has been recognized for the fifth consecutive year.</p>
                            <a href="#/" class="btn btn-outline btn-sm">Read Article</a>
                        </div>
                        <div class="animate-in delay-2" style="border-bottom: 1px solid var(--border-color); padding-bottom: var(--space-6);">
                            <div style="color: var(--secondary); font-size: var(--font-size-sm); font-weight: 600; text-transform: uppercase; margin-bottom: var(--space-2);">Family Law • Sep 05, 2026</div>
                            <h3 style="font-size: var(--font-size-2xl); margin-bottom: var(--space-2);">Protecting Digital Assets in a High-Net-Worth Divorce</h3>
                            <p style="color: var(--text-secondary); margin-bottom: var(--space-4);">From cryptocurrency to digital businesses, how modern assets are evaluated and divided during divorce proceedings.</p>
                            <a href="#/" class="btn btn-outline btn-sm">Read Article</a>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },

    // 14. FAQ
    faq() {
        return `
            ${Components.pageHero('Frequently Asked Questions', 'Answers to common legal inquiries.')}
            <section class="section">
                <div class="container container-narrow">
                    <div style="display: flex; flex-direction: column; gap: var(--space-6);">
                        <div class="animate-in" style="background: var(--bg-card); padding: var(--space-6); border: 1px solid var(--border-color);">
                            <h3 style="margin-bottom: var(--space-2);">Do you offer free initial consultations?</h3>
                            <p style="color: var(--text-secondary);">Yes, we offer a complimentary 30-minute consultation for most matters to discuss your case and determine how we can assist you.</p>
                        </div>
                        <div class="animate-in delay-1" style="background: var(--bg-card); padding: var(--space-6); border: 1px solid var(--border-color);">
                            <h3 style="margin-bottom: var(--space-2);">What should I bring to my consultation?</h3>
                            <p style="color: var(--text-secondary);">Please bring any relevant documents, including contracts, court summons, police reports, or financial records related to your case.</p>
                        </div>
                        <div class="animate-in delay-2" style="background: var(--bg-card); padding: var(--space-6); border: 1px solid var(--border-color);">
                            <h3 style="margin-bottom: var(--space-2);">How do you charge for your services?</h3>
                            <p style="color: var(--text-secondary);">Our billing structure depends on the case. We work on hourly rates for corporate and family law, and occasionally on a contingency fee basis for specific civil litigation matters.</p>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },

    // 15. FEES
    fees() {
        return `
            ${Components.pageHero('Fees & Pricing', 'Transparent billing for premium legal services.')}
            <section class="section">
                <div class="container container-narrow">
                    <h2 class="mb-4">Our Commitment to Transparency</h2>
                    <p class="mb-8 text-secondary">At Sterling & Vance, we believe in complete transparency regarding legal fees. We provide detailed estimates and engagement letters before any work begins.</p>
                    
                    <div class="practice-grid">
                        <div class="practice-card animate-in">
                            <h3 class="mb-4 text-center">Hourly Retainer</h3>
                            <p class="text-secondary mb-4">Most corporate, real estate, and family law matters are billed at an hourly rate against an initial retainer.</p>
                            <ul style="list-style: none; color: var(--text-secondary);">
                                <li class="mb-2"><i class="fas fa-check text-gold"></i> Partners: $650 - $900/hr</li>
                                <li class="mb-2"><i class="fas fa-check text-gold"></i> Associates: $350 - $550/hr</li>
                                <li class="mb-2"><i class="fas fa-check text-gold"></i> Paralegals: $150 - $250/hr</li>
                            </ul>
                        </div>
                        <div class="practice-card animate-in delay-1">
                            <h3 class="mb-4 text-center">Flat Fee Services</h3>
                            <p class="text-secondary mb-4">Certain predictable matters can be handled for a flat fee to provide budget certainty.</p>
                            <ul style="list-style: none; color: var(--text-secondary);">
                                <li class="mb-2"><i class="fas fa-check text-gold"></i> Simple Incorporations</li>
                                <li class="mb-2"><i class="fas fa-check text-gold"></i> Standard Prenuptials</li>
                                <li class="mb-2"><i class="fas fa-check text-gold"></i> Real Estate Closings</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        `;
    },

    // 16. CONTACT
    contact() {
        return `
            ${Components.pageHero('Contact Us', 'Schedule your confidential consultation.')}
            <section class="section">
                <div class="container">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-12);">
                        <div class="animate-in">
                            <h3 class="mb-6" style="font-size: var(--font-size-2xl);">Office Location</h3>
                            <div style="margin-bottom: var(--space-6);">
                                <h4 style="color: var(--secondary); font-size: var(--font-size-sm); text-transform: uppercase;">Address</h4>
                                <p style="font-size: var(--font-size-lg);">120 Broadway, Suite 3400<br>New York, NY 10271</p>
                            </div>
                            <div style="margin-bottom: var(--space-6);">
                                <h4 style="color: var(--secondary); font-size: var(--font-size-sm); text-transform: uppercase;">Contact info</h4>
                                <p style="font-size: var(--font-size-lg);"><a href="tel:+18005550199">(800) 555-0199</a></p>
                                <p style="font-size: var(--font-size-lg);"><a href="mailto:info@sterlingvance.com">info@sterlingvance.com</a></p>
                            </div>
                            <div>
                                <h4 style="color: var(--secondary); font-size: var(--font-size-sm); text-transform: uppercase;">Hours</h4>
                                <p style="font-size: var(--font-size-lg);">Mon - Fri: 8:00 AM - 6:00 PM<br>Sat - Sun: Closed</p>
                            </div>
                        </div>
                        <div class="animate-in delay-1">
                            <form style="background: white; padding: var(--space-8); border: 1px solid var(--border-color);" onsubmit="event.preventDefault(); alert('Request sent. We will contact you within 24 hours.');">
                                <h3 class="mb-6 text-center">Request a Consultation</h3>
                                <div class="form-group">
                                    <label class="form-label">Full Name</label>
                                    <input type="text" class="form-input" required>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Phone Number</label>
                                    <input type="tel" class="form-input" required>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Email Address</label>
                                    <input type="email" class="form-input" required>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Practice Area</label>
                                    <select class="form-select">
                                        <option>Corporate Law</option>
                                        <option>Family Law</option>
                                        <option>Real Estate</option>
                                        <option>Criminal Defense</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Brief Description of Your Case</label>
                                    <textarea class="form-textarea" required></textarea>
                                </div>
                                <button type="submit" class="btn btn-primary btn-lg" style="width: 100%;">Submit Request</button>
                                <p style="font-size: var(--font-size-xs); color: var(--text-muted); margin-top: var(--space-4); text-align: center;">Please do not include sensitive information in this form. Submitting this form does not create an attorney-client relationship.</p>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        `;
    }
};
