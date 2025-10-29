// =================== Data Storage ===================
const defaultData = {
    hero: {
        title: "نبني المستقبل معاً",
        subtitle: "مؤسسة رائدة في تقديم حلول مبتكرة وخدمات متميزة"
    },
    about: {
        title: "قصتنا",
        description: "نحن مؤسسة رائدة في مجال تقديم الحلول المبتكرة والخدمات المتميزة. بدأت رحلتنا منذ أكثر من 10 سنوات بهدف إحداث فرق حقيقي في السوق. نؤمن بالابتكار والجودة والتميز في كل ما نقوم به."
    },
    values: [
        { icon: "fas fa-lightbulb", title: "الابتكار", description: "نسعى دائماً للتجديد والتطوير" },
        { icon: "fas fa-handshake", title: "الثقة", description: "نبني علاقات طويلة الأمد مع عملائنا" },
        { icon: "fas fa-star", title: "التميز", description: "نقدم أفضل الخدمات بأعلى جودة" },
        { icon: "fas fa-heart", title: "الشغف", description: "نحب ما نقوم به ونتفانى في عملنا" }
    ],
    services: [
        {
            id: 1,
            name: "تطوير المواقع",
            description: "تصميم وتطوير مواقع إلكترونية احترافية ومتجاوبة مع جميع الأجهزة",
            icon: "fas fa-code"
        },
        {
            id: 2,
            name: "تطبيقات الجوال",
            description: "تطوير تطبيقات iOS و Android بأحدث التقنيات",
            icon: "fas fa-mobile-alt"
        },
        {
            id: 3,
            name: "التسويق الرقمي",
            description: "استراتيجيات تسويقية فعالة لزيادة مبيعاتك وانتشارك",
            icon: "fas fa-chart-line"
        },
        {
            id: 4,
            name: "التصميم الجرافيكي",
            description: "تصميمات إبداعية تعبر عن هوية علامتك التجارية",
            icon: "fas fa-palette"
        },
        {
            id: 5,
            name: "الاستشارات التقنية",
            description: "نصائح وحلول تقنية متخصصة لتطوير أعمالك",
            icon: "fas fa-laptop-code"
        },
        {
            id: 6,
            name: "الأمن السيبراني",
            description: "حماية بياناتك ومعلوماتك بأعلى معايير الأمان",
            icon: "fas fa-shield-alt"
        }
    ],
    projects: [
        {
            id: 1,
            name: "منصة التجارة الإلكترونية",
            description: "منصة متكاملة للبيع والشراء عبر الإنترنت",
            category: "web",
            image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800"
        },
        {
            id: 2,
            name: "تطبيق توصيل الطعام",
            description: "تطبيق ذكي لطلب الطعام من المطاعم",
            category: "mobile",
            image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800"
        },
        {
            id: 3,
            name: "موقع شركة عقارية",
            description: "موقع عرض وتسويق العقارات",
            category: "web",
            image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800"
        },
        {
            id: 4,
            name: "هوية بصرية متكاملة",
            description: "تصميم شعار وهوية بصرية لشركة ناشئة",
            category: "design",
            image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800"
        }
    ],
    team: [
        {
            id: 1,
            name: "أحمد محمد",
            position: "المدير التنفيذي",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
        },
        {
            id: 2,
            name: "سارة أحمد",
            position: "مديرة التسويق",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400"
        },
        {
            id: 3,
            name: "خالد عبدالله",
            position: "مدير التطوير",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400"
        },
        {
            id: 4,
            name: "نورة سعيد",
            position: "مصممة جرافيك",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400"
        }
    ],
    testimonials: [
        {
            text: "تجربة رائعة! فريق محترف وخدمة متميزة. أنصح الجميع بالتعامل معهم.",
            author: "محمد العتيبي"
        },
        {
            text: "استطاعوا تحويل أفكاري إلى واقع ملموس. شكراً لكم على الجهد المبذول.",
            author: "فاطمة السعيد"
        },
        {
            text: "احترافية عالية في التنفيذ والالتزام بالمواعيد. سأتعامل معهم مجدداً بكل تأكيد.",
            author: "عبدالرحمن القحطاني"
        }
    ],
    contact: {
        address: "الرياض، المملكة العربية السعودية",
        phone: "+966 XX XXX XXXX",
        email: "info@company.com",
        hours: "الأحد - الخميس: 9:00 - 17:00"
    },
    messages: []
};

// Initialize data
if (!localStorage.getItem('siteData')) {
    localStorage.setItem('siteData', JSON.stringify(defaultData));
}

function getData() {
    return JSON.parse(localStorage.getItem('siteData')) || defaultData;
}

function saveData(data) {
    localStorage.setItem('siteData', JSON.stringify(data));
}

// =================== Navigation ===================
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Load page content
    loadPageContent();

    // Stats counter animation
    animateStats();

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // Projects filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', filterProjects);
    });
});

// =================== Load Content ===================
function loadPageContent() {
    const data = getData();

    // Hero
    const heroTitle = document.getElementById('heroTitle');
    const heroSubtitle = document.getElementById('heroSubtitle');
    if (heroTitle) heroTitle.textContent = data.hero.title;
    if (heroSubtitle) heroSubtitle.textContent = data.hero.subtitle;

    // About
    const aboutTitle = document.getElementById('aboutTitle');
    const aboutDescription = document.getElementById('aboutDescription');
    if (aboutTitle) aboutTitle.textContent = data.about.title;
    if (aboutDescription) aboutDescription.textContent = data.about.description;

    // Values
    const valuesGrid = document.getElementById('valuesGrid');
    if (valuesGrid && data.values) {
        valuesGrid.innerHTML = data.values.map(value => `
            <div class="value-card">
                <i class="${value.icon}"></i>
                <h3>${value.title}</h3>
                <p>${value.description}</p>
            </div>
        `).join('');
    }

    // Services
    const servicesGrid = document.getElementById('servicesGrid');
    const servicesList = document.getElementById('servicesList');
    
    if (servicesGrid && data.services) {
        const displayServices = data.services.slice(0, 3);
        servicesGrid.innerHTML = displayServices.map(service => `
            <div class="service-card">
                <i class="${service.icon}"></i>
                <h3>${service.name}</h3>
                <p>${service.description}</p>
            </div>
        `).join('');
    }

    if (servicesList && data.services) {
        servicesList.innerHTML = data.services.map(service => `
            <div class="service-card">
                <i class="${service.icon}"></i>
                <div>
                    <h3>${service.name}</h3>
                    <p>${service.description}</p>
                </div>
            </div>
        `).join('');
    }

    // Projects
    const projectsGrid = document.getElementById('projectsGrid');
    const projectsGallery = document.getElementById('projectsGallery');
    
    if (projectsGrid && data.projects) {
        const displayProjects = data.projects.slice(0, 3);
        projectsGrid.innerHTML = displayProjects.map(project => `
            <div class="project-card">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.name}">
                </div>
                <div class="project-content">
                    <h3>${project.name}</h3>
                    <p>${project.description}</p>
                    <span class="project-category">${getCategoryName(project.category)}</span>
                </div>
            </div>
        `).join('');
    }

    if (projectsGallery && data.projects) {
        projectsGallery.innerHTML = data.projects.map(project => `
            <div class="project-card" data-category="${project.category}">
                <div class="project-image">
                    <img src="${project.image}" alt="${project.name}">
                </div>
                <div class="project-content">
                    <h3>${project.name}</h3>
                    <p>${project.description}</p>
                    <span class="project-category">${getCategoryName(project.category)}</span>
                </div>
            </div>
        `).join('');
    }

    // Team
    const teamGrid = document.getElementById('teamGrid');
    if (teamGrid && data.team) {
        teamGrid.innerHTML = data.team.map(member => `
            <div class="team-card">
                <div class="team-image">
                    <img src="${member.image}" alt="${member.name}">
                </div>
                <div class="team-info">
                    <h3>${member.name}</h3>
                    <p>${member.position}</p>
                </div>
            </div>
        `).join('');
    }

    // Testimonials
    const testimonialsSlider = document.getElementById('testimonialsSlider');
    if (testimonialsSlider && data.testimonials) {
        testimonialsSlider.innerHTML = data.testimonials.map(testimonial => `
            <div class="testimonial-card">
                <p>"${testimonial.text}"</p>
                <h4 class="testimonial-author">- ${testimonial.author}</h4>
            </div>
        `).join('');
    }

    // Contact
    const contactAddress = document.getElementById('contactAddress');
    const contactPhone = document.getElementById('contactPhone');
    const contactEmail = document.getElementById('contactEmail');
    const contactHours = document.getElementById('contactHours');
    
    if (contactAddress) contactAddress.textContent = data.contact.address;
    if (contactPhone) contactPhone.textContent = data.contact.phone;
    if (contactEmail) contactEmail.textContent = data.contact.email;
    if (contactHours) contactHours.textContent = data.contact.hours;

    // Footer
    const footerAbout = document.getElementById('footerAbout');
    const footerAddress = document.getElementById('footerAddress');
    const footerPhone = document.getElementById('footerPhone');
    const footerEmail = document.getElementById('footerEmail');
    
    if (footerAbout) footerAbout.textContent = data.about.description.substring(0, 100) + '...';
    if (footerAddress) footerAddress.textContent = data.contact.address;
    if (footerPhone) footerPhone.textContent = data.contact.phone;
    if (footerEmail) footerEmail.textContent = data.contact.email;
}

// =================== Helper Functions ===================
function getCategoryName(category) {
    const categories = {
        'web': 'تطوير ويب',
        'mobile': 'تطبيقات',
        'design': 'تصميم'
    };
    return categories[category] || category;
}

function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                animateValue(entry.target, 0, target, 2000);
                observer.unobserve(entry.target);
            }
        });
    });

    statNumbers.forEach(stat => observer.observe(stat));
}

function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = end;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

function handleContactForm(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value,
        date: new Date().toISOString()
    };

    const data = getData();
    data.messages.push(formData);
    saveData(data);

    const formMessage = document.getElementById('formMessage');
    formMessage.className = 'form-message success';
    formMessage.textContent = 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.';

    e.target.reset();

    setTimeout(() => {
        formMessage.className = 'form-message';
    }, 5000);
}

function filterProjects(e) {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    const filter = e.target.dataset.filter;
    const projects = document.querySelectorAll('.project-card');

    projects.forEach(project => {
        if (filter === 'all' || project.dataset.category === filter) {
            project.style.display = 'block';
        } else {
            project.style.display = 'none';
        }
    });
}
