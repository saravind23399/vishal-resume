// ===================================
// Content Data
// ===================================
const content = {
    caseStudies: [
        {
            id: 'spotify',
            title: 'Spotify: The Engagement Boost',
            subtitle: 'New Release',
            image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400&q=80',
            tags: ['Product Strategy', 'Growth'],
            match: 95,
            description: 'In a market of 200M potential listeners, why are only 12% engaged? Indian users struggle to discover relevant podcasts during commutes. The solution? A "Podcast Digest" (TikTok-style shorts for audio), Smart Continue-Listening reminders, and Topic Playlists.',
            metrics: [
                { value: '+20%', label: 'Daily Active Podcast Listeners' },
                { value: '+25%', label: 'Episode Completion Rate' }
            ]
        },
        {
            id: 'korrido',
            title: 'Korrido: The Captive Audience',
            subtitle: 'Startup',
            image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&q=80',
            tags: ['AdTech', 'Hardware', 'SaaS'],
            match: 92,
            description: '70% of rideshare passengers are bored. Korrido turns "dead time" into "prime time." Replacing passive billboards with interactive in-cab tablets. It offers gamified ads, real-time heatmaps for advertisers, and entertainment for riders.',
            metrics: [
                { value: '₹3,500 Cr', label: 'Total Addressable Market' },
                { value: '₹60-80 Cr', label: 'Target in 2 Years' }
            ]
        },
        {
            id: 'loot',
            title: 'LOOT: The Loyalty Paradox',
            subtitle: 'Fintech',
            image: 'https://images.unsplash.com/photo-1624996379697-f01d168b1a52?w=400&q=80',
            tags: ['Fintech', 'System Design', 'Loyalty'],
            match: 97,
            description: 'Points are everywhere, but value is nowhere. Solving the "fragmentation" issue where 71% of loyalty members never redeem rewards. LOOT introduces a Unified Liquid Currency—a super app where points from one merchant can be used across an entire ecosystem.',
            metrics: [
                { value: '71%', label: 'Users Never Redeem' },
                { value: 'Network Effect', label: 'Shared Cost ROI Boost' }
            ]
        }
    ],
    analysis: [
        {
            id: 'nykaa',
            title: 'Nykaa: The Omnichannel Fortress',
            subtitle: 'Business Strategy',
            image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80',
            tags: ['Business Strategy', 'Documentary'],
            match: 89,
            description: 'A deep dive into how Nykaa maintains profitability (EBIT positive) while competitors like Tira and Purplle burn cash. Analysis of their omnichannel strategy, brand partnerships, and customer acquisition approach.',
            metrics: [
                { value: 'EBIT+', label: 'Profitable Operations' },
                { value: 'Omnichannel', label: 'Strategy Focus' }
            ]
        },
        {
            id: 'tandem',
            title: 'Tandem: Love Meets Family',
            subtitle: 'Social Concept',
            image: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=400&q=80',
            tags: ['Social', 'Dating'],
            match: 86,
            description: '"Let\'s Swipe with Parents?" A unique take on the dating app market that integrates family dynamics into the matchmaking process. Modern Indian Arranged Dating concept for the digital age.',
            metrics: [
                { value: 'Gen Z', label: 'Target Audience' },
                { value: 'Family-First', label: 'Unique Positioning' }
            ]
        }
    ],
    experience: [
        {
            id: 'stripe',
            title: 'Stripe',
            subtitle: 'Product Associate - Fraud & Risk',
            image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&q=80',
            logo: 'https://cdn.brandfetch.io/idxAg10C0L/theme/dark/symbol.svg',
            tags: ['Fintech', 'Product'],
            match: 98,
            description: 'Managed key stakeholders to scale operations across 3 cities. Redesigned B2B Payouts workflow, halved manual reviews, and accelerated payout speed significantly. Piloted LLM automation to improve process flow.',
            metrics: [
                { value: '65%', label: 'Faster Payouts' },
                { value: '40%', label: 'Backlog Reduction' },
                { value: '35%', label: 'Process Flow Improvement' }
            ]
        },
        {
            id: 'amazon',
            title: 'Amazon',
            subtitle: 'Transaction Risk Investigator',
            image: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=400&q=80',
            logo: 'https://cdn.brandfetch.io/idawOgYwF4/theme/dark/logo.svg',
            tags: ['E-commerce', 'Risk'],
            match: 94,
            description: 'Improved investigation accuracy in transaction risk operations. Coordinated multi-team rollouts to improve transaction flow speed across regions.',
            metrics: [
                { value: '20%', label: 'Accuracy Improvement' },
                { value: 'Multi-Team', label: 'Cross-Functional Coordination' }
            ]
        },
        {
            id: 'pwc',
            title: 'PwC',
            subtitle: 'Fraud Analyst',
            image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80',
            logo: 'https://cdn.brandfetch.io/id5ho8dS3n/theme/dark/logo.svg',
            tags: ['Consulting', 'Analytics'],
            match: 91,
            description: 'Analyzed behavioral patterns across 200+ user cohorts to improve trust metrics. Reduced review cycle time significantly for fraud analysis operations.',
            metrics: [
                { value: '200+', label: 'User Cohorts Analyzed' },
                { value: '15%', label: 'Review Cycle Reduction' }
            ]
        },
        {
            id: 'masters-union',
            title: "Master's Union",
            subtitle: 'PGP in Technology & Business Management',
            image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&q=80',
            logo: 'https://media.licdn.com/dms/image/v2/C4D0BAQFJqQqZLzPrhQ/company-logo_200_200/company-logo_200_200/0/1630532403629/masters_union_logo?e=2147483647&v=beta&t=zCqv_logo',
            tags: ['Education', 'Leadership'],
            match: 99,
            description: 'VP of Product Management Club. Organized bootcamps that boosted engagement significantly. Building expertise in technology and business management.',
            metrics: [
                { value: '2x', label: 'Engagement Boost' },
                { value: 'VP', label: 'Product Management Club' }
            ]
        }
    ],
    education: [
        {
            id: 'masters-union-edu',
            title: "Master's Union",
            subtitle: 'PGP-TBM',
            year: '2025 - Present',
            tags: ['Business', 'Technology'],
            logo: 'https://media.licdn.com/dms/image/v2/C4D0BAQFJqQqZLzPrhQ/company-logo_200_200/company-logo_200_200/0/1630532403629/masters_union_logo?e=2147483647&v=beta&t=logo',
            description: 'Post Graduate Program in Technology and Business Management. Focusing on product management, strategy, and technological innovation.'
        },
        {
            id: 'psna',
            title: 'PSNA CET',
            subtitle: 'B.E. Mechanical Engineering',
            year: '2016 - 2020',
            tags: ['Engineering'],
            logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/8/8c/PSNACET_logo.png/220px-PSNACET_logo.png',
            description: 'Bachelor of Engineering in Mechanical Engineering. Foundation in analytical thinking and problem-solving.'
        },
        {
            id: 'certification',
            title: 'Industry 4.0 Certification',
            subtitle: 'IoT & Big Data',
            year: 'Certified',
            tags: ['IoT', 'Big Data'],
            logo: null,
            description: 'Specialized certification in Industry 4.0 technologies including Internet of Things and Big Data analytics.'
        }
    ]
};

// ===================================
// DOM Ready
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    renderAllCards();
    initNavbarScroll();
});

// ===================================
// Render Functions
// ===================================
function renderAllCards() {
    renderCards(content.caseStudies, 'case-studies-cards', 'caseStudies');
    renderCards(content.analysis, 'analysis-cards', 'analysis');
    renderCards(content.experience, 'experience-cards', 'experience');
    renderEducationCards(content.education, 'education-cards');
}

function renderCards(data, containerId, category) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = data.map(item => `
        <div class="card" onclick="openModal('${item.id}', '${category}')">
            <img src="${item.image}" alt="${item.title}" class="card-image" loading="lazy">
            <div class="card-gradient"></div>
            ${item.logo ? `<img src="${item.logo}" alt="${item.title} logo" class="card-logo" loading="lazy">` : ''}
            <div class="card-content">
                <div class="card-match">${item.match}% Match</div>
                <h3 class="card-title">${item.title}</h3>
                <p class="card-subtitle">${item.subtitle}</p>
                <div class="card-tags">
                    ${item.tags.map(tag => `<span class="card-tag">${tag}</span>`).join('')}
                </div>
                <div class="card-actions">
                    <button class="card-btn card-btn-play" onclick="event.stopPropagation(); openModal('${item.id}', '${category}')">
                        <i class="fas fa-play"></i>
                    </button>
                    <button class="card-btn card-btn-add" onclick="event.stopPropagation();">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderEducationCards(data, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const gradients = [
        'linear-gradient(135deg, #E50914 0%, #b20710 100%)',
        'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        'linear-gradient(135deg, #0f3460 0%, #16213e 100%)'
    ];

    container.innerHTML = data.map((item, index) => `
        <div class="card education-card" style="background: ${gradients[index % gradients.length]}" onclick="openEducationModal('${item.id}')">
            ${item.logo ? `<img src="${item.logo}" alt="${item.title} logo" class="card-logo education-logo" loading="lazy">` : ''}
            <div class="card-content">
                <p class="card-subtitle">${item.year}</p>
                <h3 class="card-title">${item.title}</h3>
                <p class="card-subtitle">${item.subtitle}</p>
                <div class="card-tags">
                    ${item.tags.map(tag => `<span class="card-tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// ===================================
// Modal Functions
// ===================================
function openModal(itemId, category) {
    const data = content[category];
    const item = data.find(i => i.id === itemId);
    if (!item) return;

    document.getElementById('modal-title').textContent = item.title;
    document.getElementById('modal-subtitle').textContent = item.subtitle;
    document.getElementById('modal-match').textContent = `${item.match}% Match`;
    document.getElementById('modal-tags').textContent = item.tags.join(' • ');
    document.getElementById('modal-description').textContent = item.description;

    // Render metrics
    const metricsContainer = document.getElementById('modal-metrics');
    if (item.metrics && item.metrics.length > 0) {
        metricsContainer.innerHTML = item.metrics.map(metric => `
            <div class="metric">
                <span class="metric-value">${metric.value}</span>
                <span class="metric-label">${metric.label}</span>
            </div>
        `).join('');
    } else {
        metricsContainer.innerHTML = '';
    }

    // Set header background
    const modalHeader = document.getElementById('modal-header');
    modalHeader.style.backgroundImage = `linear-gradient(to bottom, transparent 0%, #181818 100%), url('${item.image}')`;
    modalHeader.style.backgroundSize = 'cover';
    modalHeader.style.backgroundPosition = 'center';

    // Show modal
    document.getElementById('modal-overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function openEducationModal(itemId) {
    const item = content.education.find(i => i.id === itemId);
    if (!item) return;

    document.getElementById('modal-title').textContent = item.title;
    document.getElementById('modal-subtitle').textContent = item.subtitle;
    document.getElementById('modal-match').textContent = item.year;
    document.getElementById('modal-tags').textContent = item.tags.join(' • ');
    document.getElementById('modal-description').textContent = item.description;
    document.getElementById('modal-metrics').innerHTML = '';

    // Set header background
    const modalHeader = document.getElementById('modal-header');
    modalHeader.style.backgroundImage = 'linear-gradient(135deg, #E50914 0%, #b20710 50%, #181818 100%)';

    // Show modal
    document.getElementById('modal-overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(event) {
    if (event && event.target !== event.currentTarget) return;
    document.getElementById('modal-overlay').classList.remove('active');
    document.body.style.overflow = '';
}

function openBioModal() {
    document.getElementById('bio-modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeBioModal(event) {
    if (event && event.target !== event.currentTarget) return;
    document.getElementById('bio-modal').classList.remove('active');
    document.body.style.overflow = '';
}

// ===================================
// Carousel Scroll Functions
// ===================================
function scrollRow(button, direction) {
    const container = button.parentElement.querySelector('.cards-container');
    const scrollAmount = 400;

    if (direction === 'left') {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}

// ===================================
// Navbar Scroll Effect
// ===================================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===================================
// Keyboard Navigation
// ===================================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
        closeBioModal();
    }
});
