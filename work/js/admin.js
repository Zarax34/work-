// =================== Authentication ===================
const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'admin123'
};

// Check if admin is logged in
function checkAuth() {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (!isLoggedIn && !window.location.href.includes('admin-login.html')) {
        window.location.href = 'admin-login.html';
    }
}

// Login form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorMessage = document.getElementById('loginError');

        if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
            sessionStorage.setItem('adminLoggedIn', 'true');
            window.location.href = 'admin-dashboard.html';
        } else {
            errorMessage.textContent = 'اسم المستخدم أو كلمة المرور غير صحيحة';
            errorMessage.classList.add('show');
        }
    });
}

// Logout
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
        sessionStorage.removeItem('adminLoggedIn');
        window.location.href = 'admin-login.html';
    });
}

// =================== Dashboard ===================
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.href.includes('admin-dashboard.html')) {
        checkAuth();
        initDashboard();
    }
});

function initDashboard() {
    // Sidebar navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');

            const section = this.dataset.section;
            showSection(section);
        });
    });

    // Load dashboard data
    loadDashboardData();

    // Forms
    setupForms();
}

function showSection(sectionName) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.remove('active'));
    
    const activeSection = document.getElementById(sectionName + '-section');
    if (activeSection) {
        activeSection.classList.add('active');
    }

    const sectionTitle = document.getElementById('sectionTitle');
    const titles = {
        'hero': 'الصفحة الرئيسية',
        'about': 'من نحن',
        'services': 'الخدمات',
        'projects': 'المشاريع',
        'team': 'الفريق',
        'contact': 'معلومات الاتصال',
        'messages': 'الرسائل الواردة'
    };
    sectionTitle.textContent = titles[sectionName] || sectionName;
}

function getData() {
    return JSON.parse(localStorage.getItem('siteData'));
}

function saveData(data) {
    localStorage.setItem('siteData', JSON.stringify(data));
}

function loadDashboardData() {
    const data = getData();

    // Hero
    document.getElementById('heroTitle').value = data.hero.title;
    document.getElementById('heroSubtitle').value = data.hero.subtitle;

    // About
    document.getElementById('aboutTitle').value = data.about.title;
    document.getElementById('aboutDescription').value = data.about.description;

    // Values
    loadValuesList();

    // Services
    loadServicesList();

    // Projects
    loadProjectsList();

    // Team
    loadTeamList();

    // Contact
    document.getElementById('contactAddress').value = data.contact.address;
    document.getElementById('contactPhone').value = data.contact.phone;
    document.getElementById('contactEmail').value = data.contact.email;
    document.getElementById('contactHours').value = data.contact.hours;

    // Messages
    loadMessages();
}

// =================== Forms Setup ===================
function setupForms() {
    // Hero Form
    document.getElementById('heroForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const data = getData();
        data.hero.title = document.getElementById('heroTitle').value;
        data.hero.subtitle = document.getElementById('heroSubtitle').value;
        saveData(data);
        showAlert('تم حفظ التغييرات بنجاح');
    });

    // About Form
    document.getElementById('aboutForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const data = getData();
        data.about.title = document.getElementById('aboutTitle').value;
        data.about.description = document.getElementById('aboutDescription').value;
        saveData(data);
        showAlert('تم حفظ التغييرات بنجاح');
    });

    // Contact Form
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const data = getData();
        data.contact.address = document.getElementById('contactAddress').value;
        data.contact.phone = document.getElementById('contactPhone').value;
        data.contact.email = document.getElementById('contactEmail').value;
        data.contact.hours = document.getElementById('contactHours').value;
        saveData(data);
        showAlert('تم حفظ التغييرات بنجاح');
    });

    // Add buttons
    document.getElementById('addServiceBtn').addEventListener('click', () => openServiceModal());
    document.getElementById('addProjectBtn').addEventListener('click', () => openProjectModal());
    document.getElementById('addTeamBtn').addEventListener('click', () => openTeamModal());

    // Modal forms
    setupModals();
}

// =================== Services Management ===================
function loadServicesList() {
    const data = getData();
    const servicesList = document.getElementById('servicesList');
    
    servicesList.innerHTML = data.services.map(service => `
        <div class="item-card">
            <div class="item-info">
                <i class="${service.icon}" style="font-size: 2rem; color: var(--primary-color);"></i>
                <div style="margin-right: 1rem;">
                    <h4>${service.name}</h4>
                    <p>${service.description}</p>
                </div>
            </div>
            <div class="item-actions">
                <button class="btn btn-primary btn-sm" onclick="editService(${service.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-danger btn-sm" onclick="deleteService(${service.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function openServiceModal(serviceId = null) {
    const modal = document.getElementById('serviceModal');
    const modalTitle = document.getElementById('serviceModalTitle');
    const form = document.getElementById('serviceModalForm');
    
    if (serviceId) {
        const data = getData();
        const service = data.services.find(s => s.id === serviceId);
        
        modalTitle.textContent = 'تعديل خدمة';
        document.getElementById('serviceId').value = service.id;
        document.getElementById('serviceName').value = service.name;
        document.getElementById('serviceDesc').value = service.description;
        document.getElementById('serviceIcon').value = service.icon;
    } else {
        modalTitle.textContent = 'إضافة خدمة';
        form.reset();
        document.getElementById('serviceId').value = '';
    }
    
    modal.classList.add('show');
}

function editService(id) {
    openServiceModal(id);
}

function deleteService(id) {
    if (confirm('هل أنت متأكد من حذف هذه الخدمة؟')) {
        const data = getData();
        data.services = data.services.filter(s => s.id !== id);
        saveData(data);
        loadServicesList();
        showAlert('تم حذف الخدمة بنجاح');
    }
}

// =================== Projects Management ===================
function loadProjectsList() {
    const data = getData();
    const projectsList = document.getElementById('projectsList');
    
    projectsList.innerHTML = data.projects.map(project => `
        <div class="item-card">
            <div class="item-info">
                <img src="${project.image}" alt="${project.name}" style="width: 100px; height: 100px; object-fit: cover; border-radius: 10px;">
                <div style="margin-right: 1rem;">
                    <h4>${project.name}</h4>
                    <p>${project.description}</p>
                    <span class="project-category">${getCategoryName(project.category)}</span>
                </div>
            </div>
            <div class="item-actions">
                <button class="btn btn-primary btn-sm" onclick="editProject(${project.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-danger btn-sm" onclick="deleteProject(${project.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function openProjectModal(projectId = null) {
    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('projectModalTitle');
    const form = document.getElementById('projectModalForm');
    
    if (projectId) {
        const data = getData();
        const project = data.projects.find(p => p.id === projectId);
        
        modalTitle.textContent = 'تعديل مشروع';
        document.getElementById('projectId').value = project.id;
        document.getElementById('projectName').value = project.name;
        document.getElementById('projectDesc').value = project.description;
        document.getElementById('projectCategory').value = project.category;
        document.getElementById('projectImage').value = project.image;
    } else {
        modalTitle.textContent = 'إضافة مشروع';
        form.reset();
        document.getElementById('projectId').value = '';
    }
    
    modal.classList.add('show');
}

function editProject(id) {
    openProjectModal(id);
}

function deleteProject(id) {
    if (confirm('هل أنت متأكد من حذف هذا المشروع؟')) {
        const data = getData();
        data.projects = data.projects.filter(p => p.id !== id);
        saveData(data);
        loadProjectsList();
        showAlert('تم حذف المشروع بنجاح');
    }
}

// =================== Team Management ===================
function loadTeamList() {
    const data = getData();
    const teamList = document.getElementById('teamList');
    
    teamList.innerHTML = data.team.map(member => `
        <div class="item-card">
            <div class="item-info">
                <img src="${member.image}" alt="${member.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 50%;">
                <div style="margin-right: 1rem;">
                    <h4>${member.name}</h4>
                    <p>${member.position}</p>
                </div>
            </div>
            <div class="item-actions">
                <button class="btn btn-primary btn-sm" onclick="editTeamMember(${member.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-danger btn-sm" onclick="deleteTeamMember(${member.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function openTeamModal(memberId = null) {
    const modal = document.getElementById('teamModal');
    const modalTitle = document.getElementById('teamModalTitle');
    const form = document.getElementById('teamModalForm');
    
    if (memberId) {
        const data = getData();
        const member = data.team.find(m => m.id === memberId);
        
        modalTitle.textContent = 'تعديل عضو';
        document.getElementById('teamId').value = member.id;
        document.getElementById('teamName').value = member.name;
        document.getElementById('teamPosition').value = member.position;
        document.getElementById('teamImage').value = member.image;
    } else {
        modalTitle.textContent = 'إضافة عضو';
        form.reset();
        document.getElementById('teamId').value = '';
    }
    
    modal.classList.add('show');
}

function editTeamMember(id) {
    openTeamModal(id);
}

function deleteTeamMember(id) {
    if (confirm('هل أنت متأكد من حذف هذا العضو؟')) {
        const data = getData();
        data.team = data.team.filter(m => m.id !== id);
        saveData(data);
        loadTeamList();
        showAlert('تم حذف العضو بنجاح');
    }
}

// =================== Values Management ===================
function loadValuesList() {
    const data = getData();
    const valuesList = document.getElementById('valuesList');
    
    if (!data.values) return;
    
    valuesList.innerHTML = data.values.map((value, index) => `
        <div class="item-card">
            <div class="item-info">
                <i class="${value.icon}" style="font-size: 2rem; color: var(--primary-color);"></i>
                <div style="margin-right: 1rem;">
                    <h4>${value.title}</h4>
                    <p>${value.description}</p>
                </div>
            </div>
            <div class="item-actions">
                <button class="btn btn-danger btn-sm" onclick="deleteValue(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

document.getElementById('addValueBtn')?.addEventListener('click', function() {
    const title = prompt('عنوان القيمة:');
    if (!title) return;
    
    const description = prompt('وصف القيمة:');
    if (!description) return;
    
    const icon = prompt('أيقونة القيمة (Font Awesome):');
    if (!icon) return;
    
    const data = getData();
    if (!data.values) data.values = [];
    
    data.values.push({ icon, title, description });
    saveData(data);
    loadValuesList();
    showAlert('تمت إضافة القيمة بنجاح');
});

function deleteValue(index) {
    if (confirm('هل أنت متأكد من حذف هذه القيمة؟')) {
        const data = getData();
        data.values.splice(index, 1);
        saveData(data);
        loadValuesList();
        showAlert('تم حذف القيمة بنجاح');
    }
}

// =================== Messages ===================
function loadMessages() {
    const data = getData();
    const messagesList = document.getElementById('messagesList');
    const messagesBadge = document.getElementById('messagesBadge');
    
    if (messagesBadge) {
        messagesBadge.textContent = data.messages.length;
    }
    
    if (!messagesList) return;
    
    if (data.messages.length === 0) {
        messagesList.innerHTML = '<p style="text-align: center; color: var(--text-color);">لا توجد رسائل</p>';
        return;
    }
    
    messagesList.innerHTML = data.messages.map((message, index) => `
        <div class="item-card">
            <div class="item-info">
                <i class="fas fa-envelope" style="font-size: 2rem; color: var(--primary-color);"></i>
                <div style="margin-right: 1rem;">
                    <h4>${message.name}</h4>
                    <p><strong>البريد:</strong> ${message.email} | <strong>الهاتف:</strong> ${message.phone}</p>
                    <p>${message.message}</p>
                    <small style="color: var(--text-color);">${new Date(message.date).toLocaleString('ar-SA')}</small>
                </div>
            </div>
            <div class="item-actions">
                <button class="btn btn-danger btn-sm" onclick="deleteMessage(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function deleteMessage(index) {
    if (confirm('هل أنت متأكد من حذف هذه الرسالة؟')) {
        const data = getData();
        data.messages.splice(index, 1);
        saveData(data);
        loadMessages();
        showAlert('تم حذف الرسالة بنجاح');
    }
}

// =================== Modals Setup ===================
function setupModals() {
    // Service Modal
    document.getElementById('serviceModalForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const data = getData();
        const id = document.getElementById('serviceId').value;
        const service = {
            id: id ? parseInt(id) : Date.now(),
            name: document.getElementById('serviceName').value,
            description: document.getElementById('serviceDesc').value,
            icon: document.getElementById('serviceIcon').value
        };
        
        if (id) {
            const index = data.services.findIndex(s => s.id === parseInt(id));
            data.services[index] = service;
        } else {
            data.services.push(service);
        }
        
        saveData(data);
        loadServicesList();
        closeModal('serviceModal');
        showAlert('تم حفظ الخدمة بنجاح');
    });

    // Project Modal
    document.getElementById('projectModalForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const data = getData();
        const id = document.getElementById('projectId').value;
        const project = {
            id: id ? parseInt(id) : Date.now(),
            name: document.getElementById('projectName').value,
            description: document.getElementById('projectDesc').value,
            category: document.getElementById('projectCategory').value,
            image: document.getElementById('projectImage').value
        };
        
        if (id) {
            const index = data.projects.findIndex(p => p.id === parseInt(id));
            data.projects[index] = project;
        } else {
            data.projects.push(project);
        }
        
        saveData(data);
        loadProjectsList();
        closeModal('projectModal');
        showAlert('تم حفظ المشروع بنجاح');
    });

    // Team Modal
    document.getElementById('teamModalForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const data = getData();
        const id = document.getElementById('teamId').value;
        const member = {
            id: id ? parseInt(id) : Date.now(),
            name: document.getElementById('teamName').value,
            position: document.getElementById('teamPosition').value,
            image: document.getElementById('teamImage').value
        };
        
        if (id) {
            const index = data.team.findIndex(m => m.id === parseInt(id));
            data.team[index] = member;
        } else {
            data.team.push(member);
        }
        
        saveData(data);
        loadTeamList();
        closeModal('teamModal');
        showAlert('تم حفظ العضو بنجاح');
    });

    // Close modals
    const closeButtons = document.querySelectorAll('.close, .close-modal');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.classList.remove('show');
        });
    });

    // Close on outside click
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('show');
        }
    });
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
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

function showAlert(message) {
    alert(message);
}
