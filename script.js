// ==================== DATA MANAGEMENT ==================== 
const DEFAULT_DATA = {
    bedrock: [
        {
            id: 1,
            name: 'Ultimate FPS Boost',
            description: 'Tối ưu hiệu năng, giảm lag, chạy mượt 60+ FPS',
            image: 'https://via.placeholder.com/300x200?text=FPS+Boost',
            tags: ['16x', 'Lightweight', 'Optimized'],
            link: '#'
        },
        {
            id: 2,
            name: 'Competitive PvP Pack',
            description: 'Cải thiện hitbox, clear hud, dễ nhìn đối thủ',
            image: 'https://via.placeholder.com/300x200?text=PvP+Pack',
            tags: ['32x', 'PvP Ready', 'HD'],
            link: '#'
        },
        {
            id: 3,
            name: 'Modern UI Pack',
            description: 'Giao diện sạch, hiện đại, dễ nhìn',
            image: 'https://via.placeholder.com/300x200?text=UI+Pack',
            tags: ['Customizable', 'Modern', 'Clean'],
            link: '#'
        }
    ],
    java: [
        {
            id: 1,
            name: 'Crystal Clear HD',
            description: 'Texture siêu nét, màu sắc rực rỡ, tuyệt đẹp',
            image: 'https://via.placeholder.com/300x200?text=Crystal+Clear',
            tags: ['32x', 'HD Clear', 'Photorealistic'],
            link: '#'
        },
        {
            id: 2,
            name: 'Celestial PvP Pack',
            description: 'Tối ưu cho combat, hitbox chuẩn, hiệu ứng sáng',
            image: 'https://via.placeholder.com/300x200?text=Celestial',
            tags: ['16x/32x', 'Combat', 'Glow'],
            link: '#'
        },
        {
            id: 3,
            name: 'Neon Cyber Pack',
            description: 'Theme neon, hiệu ứng glow, phong cách gaming futuristic',
            image: 'https://via.placeholder.com/300x200?text=Neon+Cyber',
            tags: ['64x', 'Neon', 'Shader Ready'],
            link: '#'
        }
    ],
    sword: [
        {
            position: 1,
            name: 'XxProGamerxX',
            kills: 1250,
            rank: 'pro'
        },
        {
            position: 2,
            name: 'SilentAssassin',
            kills: 1050,
            rank: 'kim cương'
        },
        {
            position: 3,
            name: 'BlazeFury',
            kills: 980,
            rank: 'kim cương'
        }
    ],
    crystal: [
        {
            position: 1,
            name: 'CrystalKing',
            kills: 890,
            rank: 'pro'
        },
        {
            position: 2,
            name: 'ShatteredDream',
            kills: 750,
            rank: 'kim cương'
        },
        {
            position: 3,
            name: 'FrostBite',
            kills: 680,
            rank: 'bạch kim'
        }
    ]
};

const ACCOUNTS = {
    'ZeroxGaming': {
        password: '19032010',
        role: 'admin'
    }
};

let currentUser = null;
let isAdmin = false;
let currentEditingMode = null;
let currentEditingId = null;

// ==================== INITIALIZATION ==================== 
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    updateUI();
    setupEventListeners();
});

// ==================== LOAD/SAVE DATA ==================== 
function loadData() {
    const saved = localStorage.getItem('zeroxData');
    if (!saved) {
        localStorage.setItem('zeroxData', JSON.stringify(DEFAULT_DATA));
    }
}

function getData() {
    return JSON.parse(localStorage.getItem('zeroxData') || JSON.stringify(DEFAULT_DATA));
}

function saveData(data) {
    localStorage.setItem('zeroxData', JSON.stringify(data));
    updateStats();
}

// ==================== AUTHENTICATION ==================== 
function openAuthModal() {
    document.getElementById('authModal').classList.add('active');
}

function closeAuthModal() {
    document.getElementById('authModal').classList.remove('active');
    document.getElementById('loginForm').classList.add('active');
    document.getElementById('registerForm').classList.remove('active');
}

function switchAuth(type) {
    document.getElementById('loginForm').classList.toggle('active', type === 'login');
    document.getElementById('registerForm').classList.toggle('active', type === 'register');
}

function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    if (ACCOUNTS[username] && ACCOUNTS[username].password === password) {
        currentUser = username;
        isAdmin = ACCOUNTS[username].role === 'admin';
        closeAuthModal();
        updateUI();
        showNotification('Đăng nhập thành công!', 'success');
    } else {
        showNotification('Username hoặc Password sai!', 'error');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const username = document.getElementById('regUsername').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;

    if (ACCOUNTS[username]) {
        showNotification('Username đã tồn tại!', 'error');
        return;
    }

    ACCOUNTS[username] = {
        password: password,
        role: 'member'
    };

    currentUser = username;
    isAdmin = false;
    closeAuthModal();
    updateUI();
    showNotification('Đăng ký thành công!', 'success');
}

function handleLogout() {
    currentUser = null;
    isAdmin = false;
    updateUI();
    showNotification('Đã đăng xuất!', 'success');
    showSection('home');
}

// ==================== UI UPDATES ==================== 
function updateUI() {
    const authBtn = document.getElementById('authBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const adminBadge = document.getElementById('adminBadge');
    const addBedrockBtn = document.getElementById('addBedrockBtn');
    const addJavaBtn = document.getElementById('addJavaBtn');
    const addSwordBtn = document.getElementById('addSwordBtn');
    const addCrystalBtn = document.getElementById('addCrystalBtn');

    if (currentUser) {
        authBtn.style.display = 'none';
        logoutBtn.style.display = 'block';
        adminBadge.style.display = isAdmin ? 'inline-block' : 'none';

        if (isAdmin) {
            addBedrockBtn.style.display = 'block';
            addJavaBtn.style.display = 'block';
            addSwordBtn.style.display = 'block';
            addCrystalBtn.style.display = 'block';
        }
    } else {
        authBtn.style.display = 'block';
        logoutBtn.style.display = 'none';
        adminBadge.style.display = 'none';
        addBedrockBtn.style.display = 'none';
        addJavaBtn.style.display = 'none';
        addSwordBtn.style.display = 'none';
        addCrystalBtn.style.display = 'none';
    }

    renderPacks('bedrock', 'bedrockPacks');
    renderPacks('java', 'javaPacks');
    renderLeaderboard('sword', 'swordLeaderboard');
    renderLeaderboard('crystal', 'crystalLeaderboard');
    updateStats();
}

// ==================== PACK MANAGEMENT ==================== 
function renderPacks(type, containerId) {
    const data = getData();
    const packs = data[type];
    const container = document.getElementById(containerId);
    
    container.innerHTML = packs.map(pack => `
        <div class="pack-card">
            <div class="pack-header">
                <img src="${pack.image}" alt="${pack.name}" class="pack-preview">
                <span class="pack-tag">${type.toUpperCase()}</span>
            </div>
            <div class="pack-content">
                <h3>${pack.name}</h3>
                <p class="pack-description">${pack.description}</p>
                <div class="pack-specs">
                    ${pack.tags.map(tag => `<span class="spec-tag">${tag}</span>`).join('')}
                </div>
                <a href="${pack.link}" class="btn-download" target="_blank">
                    <i class="fas fa-download"></i> Download
                </a>
                ${isAdmin ? `
                    <div class="pack-actions">
                        <button class="btn-edit" onclick="editPack('${type}', ${pack.id})">
                            <i class="fas fa-edit"></i> Sửa
                        </button>
                        <button class="btn-delete" onclick="deletePack('${type}', ${pack.id})">
                            <i class="fas fa-trash"></i> Xoá
                        </button>
                    </div>
                ` : ''}
            </div>
        </div>
    `).join('');
}

function openAddPackModal(type) {
    currentEditingMode = type;
    currentEditingId = null;
    document.getElementById('packModalTitle').textContent = 'Thêm Pack';
    document.getElementById('packName').value = '';
    document.getElementById('packDesc').value = '';
    document.getElementById('packImage').value = '';
    document.getElementById('packTags').value = '';
    document.getElementById('packLink').value = '';
    document.getElementById('packModal').classList.add('active');
}

function editPack(type, id) {
    const data = getData();
    const pack = data[type].find(p => p.id === id);
    
    if (pack) {
        currentEditingMode = type;
        currentEditingId = id;
        document.getElementById('packModalTitle').textContent = 'Sửa Pack';
        document.getElementById('packName').value = pack.name;
        document.getElementById('packDesc').value = pack.description;
        document.getElementById('packImage').value = pack.image;
        document.getElementById('packTags').value = pack.tags.join(', ');
        document.getElementById('packLink').value = pack.link;
        document.getElementById('packModal').classList.add('active');
    }
}

function closePack