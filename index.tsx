
// --- Data ---

// Centralized User Database
const users = {
    '@seuperfil': {
        name: 'Seu Nome',
        avatar: 'https://i.pravatar.cc/48?u=current_user',
        followers: 328,
        following: 142,
        city: 'São Paulo',
        bio: 'Amante de café, código e viagens. Explorando o mundo, uma linha de código de cada vez. ☕💻✈️',
        interests: ['Desenvolvimento Web', 'Fotografia', 'Música Indie', 'Culinária'],
        photos: ['https://picsum.photos/seed/p1/300/300', 'https://picsum.photos/seed/p2/300/300', 'https://picsum.photos/seed/p3/300/300', 'https://picsum.photos/seed/p4/300/300', 'https://picsum.photos/seed/p5/300/300', 'https://picsum.photos/seed/p6/300/300']
    },
    '@anasilva': {
        name: 'Ana Silva',
        avatar: 'https://i.pravatar.cc/48?u=1',
        followers: 541,
        following: 210,
        city: 'Rio de Janeiro',
        bio: 'Designer apaixonada por interfaces limpas e experiências de usuário memoráveis. Nas horas vagas, pinto aquarelas.',
        interests: ['UI/UX Design', 'Aquarela', 'Cinema Francês', 'Yoga'],
        photos: ['https://picsum.photos/seed/a1/300/300', 'https://picsum.photos/seed/a2/300/300', 'https://picsum.photos/seed/a3/300/300']
    },
    '@carlosmendes': {
        name: 'Carlos Mendes',
        avatar: 'https://i.pravatar.cc/48?u=2',
        followers: 189,
        following: 88,
        city: 'Belo Horizonte',
        bio: 'Engenheiro de software e entusiasta de hardware. Gosto de montar PCs e jogar os últimos lançamentos.',
        interests: ['Jogos', 'Hardware', 'Ficção Científica', 'Ciclismo'],
        photos: ['https://picsum.photos/seed/c1/300/300', 'https://picsum.photos/seed/c2/300/300', 'https://picsum.photos/seed/c3/300/300', 'https://picsum.photos/seed/c4/300/300']
    },
    '@juliasantos': {
        name: 'Julia Santos',
        avatar: 'https://i.pravatar.cc/48?u=3',
        followers: 1205,
        following: 450,
        city: 'São Paulo',
        bio: 'Influenciadora de lifestyle e moda. Compartilhando dicas e looks do dia.',
        interests: ['Moda', 'Viagens', 'Gastronomia', 'Fotografia'],
        photos: ['https://picsum.photos/seed/j1/300/300', 'https://picsum.photos/seed/j2/300/300', 'https://picsum.photos/seed/j3/300/300', 'https://picsum.photos/seed/j4/300/300', 'https://picsum.photos/seed/j5/300/300']
    },
    '@pedrocosta': { name: 'Pedro Costa', avatar: 'https://i.pravatar.cc/48?u=4' },
    '@marianasouza': { name: 'Mariana Souza', avatar: 'https://i.pravatar.cc/48?u=5' },
    '@lucasferreira': {
        name: 'Lucas Ferreira',
        avatar: 'https://i.pravatar.cc/48?u=6',
        followers: 432,
        following: 311,
        city: 'Curitiba',
        bio: 'Músico e produtor. Sempre em busca da batida perfeita.',
        interests: ['Produção Musical', 'Vinil', 'Shows', 'Viagens'],
        photos: ['https://picsum.photos/seed/l1/300/300', 'https://picsum.photos/seed/l2/300/300']
    },
    '@beatrizalves': { name: 'Beatriz Alves', avatar: 'https://i.pravatar.cc/48?u=7' },
    '@ricardosousa': { name: 'Ricardo Sousa', avatar: 'https://i.pravatar.cc/48?u=8' },
    '@joaopaulo': { name: 'João Paulo', avatar: 'https://i.pravatar.cc/48?u=9' },
    '@fernandalima': { name: 'Fernanda Lima', avatar: 'https://i.pravatar.cc/48?u=10' },
    '@mariaoliveira': {
        name: 'Maria Oliveira',
        avatar: 'https://i.pravatar.cc/48?u=11', // different from 'ana silva'
        followers: 782,
        following: 432,
        city: 'Salvador',
        bio: 'Chef de cozinha e amante da boa comida. Explorando os sabores do Brasil.',
        interests: ['Culinária Baiana', 'Vinhos', 'Viagens Gastronômicas'],
        photos: ['https://picsum.photos/seed/m1/300/300', 'https://picsum.photos/seed/m2/300/300', 'https://picsum.photos/seed/m3/300/300', 'https://picsum.photos/seed/m4/300/300']
    },
};
const currentUserHandle = '@seuperfil';

const onlineUsers = ['@anasilva', '@carlosmendes', '@juliasantos', '@lucasferreira', '@beatrizalves'];

const recentVisitors = [
    { handle: '@anasilva', time: '2h atrás' },
    { handle: '@carlosmendes', time: '5h atrás' },
    { handle: '@juliasantos', time: '1d atrás' },
    { handle: '@pedrocosta', time: '2d atrás' },
    { handle: '@marianasouza', time: '3d atrás' },
];

const favorites = [
    { handle: '@lucasferreira', status: 'online' },
    { handle: '@beatrizalves', status: 'online' },
    { handle: '@ricardosousa', status: 'offline' },
];

const feedPosts = [
    { id: 'post1', handle: '@mariaoliveira', time: '2h', text: 'Que dia incrível! 🌞', likes: 45, comments: 8, gradient: 'gradient-1' },
    { id: 'post2', handle: '@lucasferreira', time: '5h', text: 'Novo projeto no ar! Confira 🚀', likes: 102, comments: 23, gradient: 'gradient-2' },
    { id: 'post3', handle: '@anasilva', time: '8h', text: 'Finalmente férias! Praia aqui vou eu 🏖️', likes: 67, comments: 12, gradient: 'gradient-3' },
    { id: 'post4', handle: '@carlosmendes', time: '10h', text: 'Terminei meu livro favorito hoje 📚', likes: 34, comments: 5, gradient: 'gradient-1' },
];

const commentsData = {
    'post1': [
        { handle: '@anasilva', text: 'Lindo dia mesmo! Onde você está?', time: '1h' },
        { handle: '@carlosmendes', text: 'Aproveita!', time: '1h' },
        { handle: '@juliasantos', text: 'Que foto linda! 😍', time: '45min' },
        { handle: '@lucasferreira', text: 'Show!', time: '30min' },
        { handle: '@seuperfil', text: 'Concordo, dia maravilhoso!', time: '25min' },
        { handle: '@beatrizalves', text: 'Uau!', time: '20min' },
        { handle: '@ricardosousa', text: 'Top!', time: '15min' },
        { handle: '@joaopaulo', text: 'Preciso de um dia assim.', time: '10min' },
    ],
    'post2': [
        { handle: '@seuperfil', text: 'Parabéns pelo lançamento! Sucesso!', time: '4h' },
        { handle: '@anasilva', text: 'Já vou conferir! Parece incrível.', time: '3h' },
    ],
    'post3': [
         { handle: '@mariaoliveira', text: 'Boas férias, Ana! Aproveite muito.', time: '7h' },
    ],
    'post4': [
        { handle: '@anasilva', text: 'Qual livro? Fiquei curiosa!', time: '9h' },
        { handle: '@seuperfil', text: 'Também quero saber!', time: '8h' },
    ]
};

const notifications = [
    { handle: '@anasilva', action: 'curtiu sua foto.', time: '5m', read: false },
    { handle: '@carlosmendes', action: 'comentou em sua publicação: "Qual livro?"', time: '1h', read: false },
    { handle: '@lucasferreira', action: 'começou a seguir você.', time: '3h', read: true },
    { handle: '@juliasantos', action: 'curtiu seu comentário.', time: '1d', read: true },
];

const messages = [
    { handle: '@mariaoliveira', message: 'Oi! Tudo bem? Vi seu post...', time: '10min' },
    { handle: '@joaopaulo', message: 'Vamos marcar aquele café?', time: '1h' },
    { handle: '@fernandalima', message: 'Adorei sua foto!', time: '3h' },
];

const matches = [
    { name: 'Sofia Martins, 28', interests: 'Viagens, Fotografia', percent: 85, avatar: 'https://i.pravatar.cc/56?u=14', icon: 'camera' },
    { name: 'Gabriel Rocha, 32', interests: 'Música, Cinema', percent: 92, avatar: 'https://i.pravatar.cc/56?u=12', icon: 'guitar' },
    { name: 'Isabela Torres, 26', interests: 'Arte, Gastronomia', percent: 78, avatar: 'https://i.pravatar.cc/56?u=13', icon: 'paint-brush' },
];

const chatMessages = [
    { senderHandle: '@anasilva', text: 'Olá pessoal, tudo bem por aqui?', time: '10:30' },
    { senderHandle: '@carlosmendes', text: 'Tudo ótimo, Ana! E com você?', time: '10:31' },
    { senderHandle: currentUserHandle, text: 'Oi gente! Tudo certo. Alguém tem indicação de filme?', time: '10:32' },
    { senderHandle: '@anasilva', text: 'Assisti "Duna" ontem, é sensacional!', time: '10:33' },
    { senderHandle: '@juliasantos', text: 'Cheguei agora! Falando sobre o que?', time: '10:34' },
    { senderHandle: currentUserHandle, text: 'Opa, boa dica! Valeu, Ana!', time: '10:35' },
    { senderHandle: '@lucasferreira', text: 'E aí, galera! Fim de semana chegando, quais os planos?', time: '10:36' },
    { senderHandle: '@beatrizalves', text: 'Oi Lucas! Acho que vou maratonar uma série nova.', time: '10:37' },
    { senderHandle: '@carlosmendes', text: 'Falando em Duna, o segundo filme é ainda melhor, na minha opinião.', time: '10:38' },
    { senderHandle: currentUserHandle, text: 'Sério? Agora fiquei curioso. Vou ter que assistir os dois.', time: '10:39' },
    { senderHandle: '@juliasantos', text: 'Eu prefiro comédia romântica, alguma sugestão nesse estilo?', time: '10:40' },
    { senderHandle: '@anasilva', text: '"Questão de Tempo" é lindo, Julia! Super recomendo.', time: '10:41' },
    { senderHandle: '@lucasferreira', text: 'Eu vou num show de rock sábado. Alguém anima?', time: '10:42' },
    { senderHandle: currentUserHandle, text: 'Opa, qual banda?', time: '10:43' },
];

const adDataLeft = {
    image: 'https://picsum.photos/seed/ad1/300/200',
    title: 'Impulsione sua Produtividade',
    text: 'Descubra as melhores ferramentas para organizar seu dia e otimizar seu trabalho.',
    cta: 'Saiba Mais'
};

const adDataRight = {
    image: 'https://picsum.photos/seed/ad2/300/200',
    title: 'Sua Próxima Aventura Espera',
    text: 'Pacotes de viagem incríveis com até 40% de desconto. Reserve agora!',
    cta: 'Ver Ofertas'
};


// --- Helper to create elements ---
function createElement(tag, className, children) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (children) {
        if (!Array.isArray(children)) children = [children];
        children.forEach(child => {
            if (typeof child === 'string') {
                el.appendChild(document.createTextNode(child));
            } else if (child) {
                el.appendChild(child);
            }
        });
    }
    return el;
}

// --- Components ---

let showPage; // Will be defined in createMainApp

function createHeader() {
    // Left: Logo
    const logo = createElement('div', 'logo', [
        createElement('div', 'logo-icon', '🍓'),
        createElement('span', 'logo-text', [
            createElement('span', 'logo-kaio', 'Kaio'),
            createElement('span', 'logo-marcio', ' Marcio')
        ])
    ]);

    // Center: Search Bar
    const searchBar = createElement('div', 'search-bar', [
        createElement('i', 'ph ph-magnifying-glass', null),
        Object.assign(createElement('input', null, null), { type: 'text', placeholder: 'Pesquisar...' })
    ]);

    // Right: Navigation and Settings
    const homeButton = createElement('button', 'nav-button active', createElement('i', 'ph-bold ph-house', null));
    const chatButton = createElement('button', 'nav-button', createElement('i', 'ph-bold ph-chat-circle-dots', null));

    // --- NOTIFICATIONS DROPDOWN START ---
    const notificationDot = createElement('span', 'notification-dot', null);
    if (notifications.some(n => !n.read)) {
        notificationDot.style.display = 'block';
    }

    const bellButton = createElement('button', 'nav-button notification-button', [
        createElement('i', 'ph-bold ph-bell', null),
        notificationDot
    ]);

    const notificationList = createElement('ul', 'notification-list', notifications.map(notif => {
        const user = users[notif.handle];
        const avatar = createElement('div', 'avatar', Object.assign(createElement('img', null, null), { src: user.avatar, alt: user.name }));
        const textContent = createElement('p', 'notification-text', [
            createElement('span', 'name', user.name),
            ` ${notif.action}`
        ]);
        const time = createElement('span', 'time', notif.time);
        const content = createElement('div', 'notification-content', [textContent, time]);
        const li = createElement('li', `notification-item ${notif.read ? '' : 'unread'}`, [avatar, content]);
        return li;
    }));

    const notificationDropdown = createElement('div', 'notification-dropdown', [
        createElement('h4', 'notification-header', 'Notificações'),
        notificationList
    ]);

    const notificationContainer = createElement('div', 'notification-container', [bellButton, notificationDropdown]);

    bellButton.addEventListener('click', (e) => {
        e.stopPropagation();
        const isActive = notificationDropdown.classList.toggle('active');
        // Hide dot and mark all as read
        if (isActive) {
            notificationDot.style.display = 'none';
            notifications.forEach(n => n.read = true);
            notificationDropdown.querySelectorAll('.notification-item.unread').forEach(item => {
                item.classList.remove('unread');
            });
        }
    });
    // --- NOTIFICATIONS DROPDOWN END ---

    const userButton = createElement('button', 'nav-button', createElement('i', 'ph-bold ph-user', null));
    const mobileMenuButton = createElement('button', 'nav-button mobile-menu-toggle', createElement('i', 'ph-bold ph-dots-three-vertical', null));

    // --- Navigation Button Actions ---
    chatButton.onclick = () => showPage('Chat', createChatPage);
    // The original bellButton.onclick is now handled by the notification dropdown. 
    // The 'Messages' page can be accessed from the right sidebar or mobile menu.
    userButton.onclick = () => showPage('Perfil', () => createPublicProfilePage(currentUserHandle));
    
    homeButton.onclick = () => {
        // FIX: Cast querySelector results to HTMLElement to access style property.
        const pageViewContainer = document.querySelector<HTMLElement>('.page-view-container');
        const mainLayout = document.querySelector<HTMLElement>('.main-layout');
        if (pageViewContainer && mainLayout && pageViewContainer.style.display !== 'none') {
             pageViewContainer.style.display = 'none';
             mainLayout.style.display = 'grid';
        }
        document.querySelectorAll('.header-nav .nav-button').forEach(btn => btn.classList.remove('active'));
        homeButton.classList.add('active');
    };

    const dropdownMenu = createElement('ul', 'settings-dropdown', [
        createElement('li', null, 'Configuração'),
        createElement('li', null, 'Sair'),
        createElement('li', null, 'Dados'),
        createElement('li', null, 'Histórico'),
        createElement('li', 'dark-mode-toggle', [
            'Modo escuro',
            createElement('label', 'switch', [
                Object.assign(createElement('input', null, null), { type: 'checkbox' }),
                createElement('span', 'slider round', null)
            ])
        ])
    ]);

    const settingsButton = createElement('button', 'nav-button settings-button', [
        createElement('i', 'ph-bold ph-gear', null),
        createElement('i', 'ph-bold ph-caret-down', null)
    ]);
    
    const settingsContainer = createElement('div', 'settings-container', [settingsButton, dropdownMenu]);

    settingsButton.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdownMenu.classList.toggle('active');
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (!settingsContainer.contains(e.target as Node)) {
            dropdownMenu.classList.remove('active');
        }
        if (!notificationContainer.contains(e.target as Node)) {
            notificationDropdown.classList.remove('active');
        }
    });

    const darkModeToggle = dropdownMenu.querySelector('.dark-mode-toggle input[type="checkbox"]');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', (e) => {
            document.body.classList.toggle('dark-mode', (e.target as HTMLInputElement).checked);
        });
    }

    const rightNav = createElement('nav', 'header-nav', [homeButton, chatButton, notificationContainer, userButton, settingsContainer, mobileMenuButton]);
    const headerContent = createElement('div', 'header-content', [logo, searchBar, rightNav]);
    return createElement('header', '', headerContent);
}

function createProfileCard() {
    const user = users[currentUserHandle];
    const avatar = createElement('div', 'avatar', Object.assign(createElement('img', null, null), { src: user.avatar }));
    const name = createElement('h2', '', user.name);
    const handle = createElement('p', '', currentUserHandle);
    const stats = createElement('div', 'profile-stats', [
        createElement('div', 'stat', [createElement('span', 'count', String(user.followers)), createElement('span', 'label', 'Seguidores')]),
        createElement('div', 'stat', [createElement('span', 'count', String(user.following)), createElement('span', 'label', 'Seguindo')]),
    ]);
    const editButton = createElement('button', 'edit-profile-button', 'Editar Perfil');
    editButton.onclick = () => showPage('Perfil', () => createPublicProfilePage(currentUserHandle));
    return createElement('div', 'card profile-card', [avatar, name, handle, stats, editButton]);
}

function createUserListCard(title, icon, userList) {
    const header = createElement('div', 'card-header', [createElement('i', `ph ph-${icon}`, null), title]);
    const list = createElement('ul', 'user-list', userList.map(item => {
        const user = users[item.handle];
        const avatar = createElement('div', 'avatar', Object.assign(createElement('img', null, null), { src: user.avatar, alt: user.name }));
        let meta;
        if (item.time) {
            meta = createElement('span', 'meta', item.time);
        } else {
            meta = createElement('span', `status ${item.status}`, item.status);
        }
        const info = createElement('div', 'user-info', [createElement('div', 'name', user.name), meta]);
        return createElement('li', 'user-list-item', [avatar, info]);
    }));
    return createElement('div', 'card', [header, list]);
}

function createCreatePostCard() {
    const card = createElement('div', 'card create-post-card', null);
    const user = users[currentUserHandle];
    const avatar = createElement('div', 'avatar', Object.assign(createElement('img', null, null), {src: user.avatar}));
    const input = Object.assign(createElement('input', null, null), { type: 'text', placeholder: 'No que você está pensando?' });
    const textarea = Object.assign(createElement('textarea', null, null), { placeholder: 'Compartilhe algo interessante...' });
    const inputFields = createElement('div', 'input-fields', [input, textarea]);
    const inputArea = createElement('div', 'post-input-area', [avatar, inputFields]);
    const photoButton = createElement('button', 'action-button', [createElement('i', 'ph ph-image', null), 'Foto']);
    const publishButton = createElement('button', 'publish-button', [createElement('i', 'ph ph-paper-plane-tilt', null), 'Publicar']);
    const actionsArea = createElement('div', 'post-actions-area', [createElement('div', 'action-buttons', [photoButton]), publishButton]);
    card.append(inputArea, actionsArea);
    const expandCard = () => { if (!card.classList.contains('expanded')) card.classList.add('expanded'); };
    input.addEventListener('focus', expandCard);
    return card;
}

function createCommentsModal(postId) {
    const post = feedPosts.find(p => p.id === postId);
    const comments = commentsData[postId] || [];
    const currentUser = users[currentUserHandle];

    if (!post) return;

    // Overlay
    const overlay = createElement('div', 'comments-overlay', null);
    overlay.onclick = () => closeModal();

    // Modal
    const modal = createElement('div', 'comments-modal', null);
    modal.onclick = (e) => e.stopPropagation(); // Prevent closing when clicking inside

    // Header
    const closeButton = createElement('button', 'comments-modal-close', createElement('i', 'ph ph-x', null));
    closeButton.onclick = () => closeModal();
    const header = createElement('div', 'comments-modal-header', [
        createElement('h3', null, `Comentários sobre a publicação de ${users[post.handle].name}`),
        closeButton
    ]);

    // Original Post Snippet
    const originalPostSnippet = createElement('div', 'original-post-snippet', [
        createElement('p', null, post.text)
    ]);

    // Comments List
    const commentsList = createElement('ul', 'comments-list', comments.map(comment => {
        const user = users[comment.handle];
        const avatar = createElement('div', 'avatar', Object.assign(createElement('img', null, null), { src: user.avatar, alt: user.name }));
        const commentContent = createElement('div', 'comment-content', [
            createElement('div', 'comment-header', [
                createElement('span', 'name', user.name),
                createElement('span', 'time', comment.time)
            ]),
            createElement('p', 'text', comment.text)
        ]);
        return createElement('li', 'comment-item', [avatar, commentContent]);
    }));

    // Input Area
    const inputAvatar = createElement('div', 'avatar', Object.assign(createElement('img', null, null), { src: currentUser.avatar, alt: currentUser.name }));
    const input = Object.assign(createElement('input', null, null), { type: 'text', placeholder: 'Escreva um comentário...' });
    const sendButton = createElement('button', 'send-button', createElement('i', 'ph-bold ph-paper-plane-tilt', null));
    const inputArea = createElement('div', 'comment-input-area', [inputAvatar, input, sendButton]);

    modal.append(header, originalPostSnippet, commentsList, inputArea);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Animate in
    setTimeout(() => {
        overlay.classList.add('active');
        document.body.classList.add('modal-open');
    }, 10);

    function closeModal() {
        overlay.classList.remove('active');
        document.body.classList.remove('modal-open');
        overlay.addEventListener('transitionend', () => overlay.remove());
    }
}


function createFeedPost(post) {
    const user = users[post.handle];
    const avatar = createElement('div', 'avatar', Object.assign(createElement('img', null, null), { src: user.avatar, alt: user.name }));
    const author = createElement('div', 'post-author', [createElement('div', 'name', user.name), createElement('div', 'time', post.time)]);
    const header = createElement('div', 'post-header', [avatar, author]);
    const content = createElement('p', 'post-content', post.text);
    const media = createElement('div', `post-media ${post.gradient}`, null);
    
    const commentsAction = createElement('div', 'post-footer-action', [createElement('i', 'ph ph-chat-circle', null), String(post.comments)]);
    commentsAction.onclick = () => createCommentsModal(post.id);

    const likeCountSpan = createElement('span', 'like-count', String(post.likes));
    const heartIcon = createElement('i', 'ph ph-heart', null);
    const likeAction = createElement('div', 'post-footer-action like-action', [heartIcon, likeCountSpan]);

    likeAction.onclick = () => {
        const postData = feedPosts.find(p => p.id === post.id);
        if (!postData) return;

        const isLiked = likeAction.classList.toggle('liked');
        
        // Reset animation to allow re-triggering
        heartIcon.style.animation = 'none';
        void heartIcon.offsetWidth; // Trigger reflow

        if (isLiked) {
            postData.likes++;
            heartIcon.className = 'ph-fill ph-heart';
            heartIcon.style.animation = 'heartbeat 0.6s ease-in-out';
        } else {
            postData.likes--;
            heartIcon.className = 'ph ph-heart';
        }
        likeCountSpan.textContent = String(postData.likes);
    };

    const footer = createElement('div', 'post-footer', [
        likeAction,
        commentsAction,
    ]);
    return createElement('div', 'card post-card', [header, content, media, footer]);
}

function createMessagesCard() {
    const header = createElement('div', 'card-header', [
        createElement('div', '', [createElement('i', 'ph ph-chats', null), ' Mensagens']),
        createElement('div', 'notification-badge', '3')
    ]);
    const list = createElement('ul', 'user-list', messages.map(msg => {
         const user = users[msg.handle];
         const avatar = createElement('div', 'avatar', Object.assign(createElement('img', null, null), { src: user.avatar, alt: user.name }));
         const info = createElement('div', 'user-info', [
             createElement('div', 'name', user.name),
             createElement('span', 'meta', msg.message)
         ]);
         const time = createElement('span', 'meta', msg.time);
         return createElement('li', 'user-list-item message-list-item', [avatar, info, time]);
    }));
    return createElement('div', 'card messages-card', [header, list]);
}

function createEncontrosCard() {
    const header = createElement('div', 'card-header', [createElement('i', 'ph ph-calendar', null), 'Encontros']);
    const list = createElement('ul', 'match-list', matches.map(match => {
        const avatarImg = Object.assign(createElement('img', null, null), { src: match.avatar, alt: match.name });
        const avatarIcon = createElement('div', 'icon', createElement('i', `ph ph-${match.icon}`, null));
        const avatar = createElement('div', 'avatar', [avatarImg, avatarIcon]);
        const info = createElement('div', 'match-info', [
            createElement('div', 'name', match.name),
            createElement('div', 'interests', match.interests)
        ]);
        const matchHeader = createElement('div', 'match-header', [avatar, info]);
        const progressBarInner = createElement('div', 'progress-bar-inner', null);
        progressBarInner.style.width = `${match.percent}%`;
        const progressBar = createElement('div', 'progress-bar', progressBarInner);
        const progressPercent = createElement('span', 'progress-percent', `${match.percent}%`);
        const matchProgress = createElement('div', 'match-progress', [progressBar, progressPercent]);
        const connectButton = createElement('button', 'connect-button', 'Conectar');
        const arrowButton = createElement('button', 'arrow-button', createElement('i', 'ph ph-arrow-right', null));
        const matchActions = createElement('div', 'match-actions', [connectButton, arrowButton]);
        return createElement('li', 'match-item', [matchHeader, matchProgress, matchActions]);
    }));
    return createElement('div', 'card', [header, list]);
}

function createAdvertisementCard({ image, title, text, cta }) {
    const header = createElement('div', 'ad-header', 'Anúncio');
    const adImage = createElement('div', 'ad-image', 
        Object.assign(createElement('img', null, null), { src: image, alt: title })
    );
    const adTitle = createElement('h4', 'ad-title', title);
    const adText = createElement('p', 'ad-text', text);
    const adCta = createElement('button', 'ad-cta', cta);
    const adContent = createElement('div', 'ad-content', [adTitle, adText, adCta]);
    
    return createElement('div', 'card ad-card', [header, adImage, adContent]);
}

function createOnlineUsersPanel() {
    const header = createElement('h4', 'online-users-header', 'Online Agora');
    const list = createElement('ul', 'user-list', onlineUsers.map(handle => {
        const user = users[handle];
        const avatar = createElement('div', 'avatar', Object.assign(createElement('img', null, null), { src: user.avatar, alt: user.name }));
        avatar.onclick = () => showPage('Perfil', () => createPublicProfilePage(handle));
        const info = createElement('div', 'user-info', [
            createElement('div', 'name', user.name),
            createElement('span', 'status online', 'online')
        ]);
        return createElement('li', 'user-list-item', [avatar, info]);
    }));
    return createElement('aside', 'online-users-panel', [header, list]);
}

function createChatPage() {
    // Horizontal scroll for mobile
    const horizontalUsersList = createElement('div', 'horizontal-users-list', onlineUsers.map(handle => {
        const user = users[handle];
        const avatar = createElement('div', 'avatar', Object.assign(createElement('img', null, null), { src: user.avatar, alt: user.name }));
        const name = createElement('span', 'name', user.name.split(' ')[0]); // First name only
        const item = createElement('div', 'online-user-item-horizontal', [avatar, name]);
        item.onclick = () => showPage('Perfil', () => createPublicProfilePage(handle));
        return item;
    }));

    const scrollLeftButton = createElement('button', 'scroll-nav-button prev', createElement('i', 'ph ph-caret-left', null));
    const scrollRightButton = createElement('button', 'scroll-nav-button next', createElement('i', 'ph ph-caret-right', null));
    
    scrollLeftButton.onclick = () => { horizontalUsersList.scrollBy({ left: -200, behavior: 'smooth' }); };
    scrollRightButton.onclick = () => { horizontalUsersList.scrollBy({ left: 200, behavior: 'smooth' }); };

    const horizontalOnlineUsers = createElement('div', 'horizontal-online-users-container', [
        scrollLeftButton,
        horizontalUsersList,
        scrollRightButton
    ]);

    const header = createElement('div', 'chat-header', [
        horizontalOnlineUsers,
        createElement('h3', 'chat-title', `# ${users[currentUserHandle].city}`),
    ]);

    const messageList = createElement('div', 'chat-messages-list', chatMessages.map(msg => {
        const user = users[msg.senderHandle];
        const isCurrentUser = msg.senderHandle === currentUserHandle;
        const avatar = createElement('div', 'avatar', Object.assign(createElement('img', null, null), { src: user.avatar, alt: user.name }));
        avatar.onclick = () => showPage('Perfil', () => createPublicProfilePage(msg.senderHandle));

        const reportButton = createElement('button', 'report-button', [
            createElement('i', 'ph ph-warning-circle', null)
        ]);
        reportButton.setAttribute('aria-label', 'Denunciar mensagem');

        const messageHeader = createElement('div', 'message-header', [
            createElement('div', 'sender-name', user.name),
            reportButton
        ]);

        const messageBubble = createElement('div', 'message-bubble', [
            messageHeader,
            createElement('p', 'message-text', msg.text),
            createElement('span', 'timestamp', msg.time),
        ]);
        return createElement('div', `chat-message ${isCurrentUser ? 'sent' : 'received'}`, [avatar, messageBubble]);
    }));
    
    setTimeout(() => { (messageList as HTMLElement).scrollTop = (messageList as HTMLElement).scrollHeight; }, 0);

    const chatArea = createElement('main', 'chat-area', [header, messageList]);

    const inputArea = createElement('div', 'chat-input-area', [
        createElement('button', 'chat-action-button', createElement('i', 'ph ph-paperclip', null)),
        createElement('button', 'chat-action-button', createElement('i', 'ph ph-smiley', null)),
        Object.assign(createElement('textarea', 'chat-input', null), { placeholder: 'Digite sua mensagem...' }),
        createElement('button', 'send-button', createElement('i', 'ph-bold ph-paper-plane-tilt', null)),
    ]);
    
    const chatContent = createElement('div', 'chat-content', [chatArea, inputArea]);

    return createElement('div', 'chat-page-container', [chatContent, createOnlineUsersPanel()]);
}

function createPublicProfilePage(userHandle) {
    const user = users[userHandle];
    if (!user) return createElement('div', '', 'Usuário não encontrado.');

    let actionButtons;
    if (userHandle !== currentUserHandle) {
        const followButton = createElement('button', 'connect-button profile-page-button', 'Seguir');
        
        const messageButton = createElement('button', 'profile-action-button icon-button', createElement('i', 'ph ph-envelope', null));
        messageButton.setAttribute('aria-label', 'Enviar Mensagem Privada');
        messageButton.onclick = () => alert(`Enviar mensagem privada para ${user.name}`);
        
        const videoCallButton = createElement('button', 'profile-action-button icon-button', createElement('i', 'ph ph-video-camera', null));
        videoCallButton.setAttribute('aria-label', 'Ligar por vídeo');
        videoCallButton.onclick = () => alert(`Iniciar chamada de vídeo com ${user.name}`);

        const likeButton = createElement('button', 'profile-action-button icon-button', createElement('i', 'ph ph-heart', null));
        likeButton.setAttribute('aria-label', 'Curtir perfil');
        likeButton.onclick = () => {
            likeButton.classList.toggle('liked');
            const icon = likeButton.querySelector('i');
            if (icon) {
                if (likeButton.classList.contains('liked')) {
                    icon.className = 'ph-fill ph-heart';
                } else {
                    icon.className = 'ph ph-heart';
                }
            }
        };

        actionButtons = createElement('div', 'profile-page-actions', [
            followButton,
            messageButton,
            videoCallButton,
            likeButton
        ]);

    } else {
        actionButtons = createElement('button', 'edit-profile-button profile-page-button', 'Editar Perfil');
    }

    // Header
    const profileHeader = createElement('div', 'profile-page-header', [
        createElement('div', 'profile-page-avatar', Object.assign(createElement('img', null, null), {src: user.avatar})),
        createElement('h2', 'profile-page-name', user.name),
        createElement('p', 'profile-page-handle', userHandle),
        createElement('div', 'profile-stats', [
            createElement('div', 'stat', [createElement('span', 'count', String(user.followers)), createElement('span', 'label', 'Seguidores')]),
            createElement('div', 'stat', [createElement('span', 'count', String(user.following)), createElement('span', 'label', 'Seguindo')]),
        ]),
        actionButtons
    ]);

    // About Card
    const aboutCard = user.bio ? createElement('div', 'card', [
        createElement('h3', 'profile-section-title', 'Sobre'),
        createElement('p', 'profile-bio', user.bio)
    ]) : null;

    // Interests Card
    const interestsCard = user.interests ? createElement('div', 'card', [
        createElement('h3', 'profile-section-title', 'Interesses'),
        createElement('div', 'interests-tags', user.interests.map(interest => createElement('span', 'interest-tag', interest)))
    ]) : null;

    // Photo Album
    const photoAlbum = user.photos ? createElement('div', 'card', [
        createElement('h3', 'profile-section-title', 'Álbum de Fotos'),
        createElement('div', 'photo-album-grid', user.photos.map(photoSrc => 
            createElement('div', 'photo-item', Object.assign(createElement('img', null, null), {src: photoSrc}))
        ))
    ]) : null;
    
    // User Posts
    const userPosts = feedPosts.filter(post => post.handle === userHandle);
    const postsSection = userPosts.length > 0 ? [
         createElement('h3', 'profile-section-title standalone', 'Publicações'),
        ...userPosts.map(createFeedPost)
    ] : [];

    const profileContent = createElement('div', 'profile-page-content', [
        profileHeader,
        aboutCard,
        interestsCard,
        photoAlbum,
        ...postsSection
    ].filter(Boolean)); // Filter out nulls

    return createElement('div', 'public-profile-container', profileContent);
}


function createMainApp() {
    const appContainer = createElement('div', 'app-container', null);

    // Function to show a component as a full page (now defined here to be in scope)
    showPage = (title, cardFactory) => {
        // FIX: Cast querySelector results to HTMLElement and add null checks to prevent runtime errors and fix type errors.
        const mainLayout = document.querySelector<HTMLElement>('.main-layout');
        const pageViewContainer = document.querySelector<HTMLElement>('.page-view-container');
        
        if (mainLayout) mainLayout.style.display = 'none';
        if (pageViewContainer) pageViewContainer.innerHTML = ''; // Clear previous page content

        const backButton = createElement('button', 'page-back-button', createElement('i', 'ph ph-arrow-left', null));
        backButton.onclick = () => {
            if (pageViewContainer) pageViewContainer.style.display = 'none';
            if (mainLayout) mainLayout.style.display = 'grid';
            document.querySelectorAll('.header-nav .nav-button').forEach(btn => btn.classList.remove('active'));
            // FIX: Replaced querySelector with type arguments with a standard querySelector and added null-safe optional chaining. This resolves the "Untyped function calls may not accept type arguments" error and prevents potential runtime errors.
            document.querySelector('.header-nav .ph-house')?.parentElement?.classList.add('active');
        };

        const pageHeader = createElement('div', 'mobile-page-header', [
            backButton,
            createElement('h2', 'mobile-page-title', title)
        ]);
        
        const pageContent = createElement('div', 'mobile-page-content', [cardFactory()]);
        
        if (title === 'Chat') {
            pageContent.classList.add('full-height-content');
        }
        
        if (pageViewContainer) {
            pageViewContainer.append(pageHeader, pageContent);
            pageViewContainer.style.display = 'flex';
        }

        // Update active button state in header
        document.querySelectorAll('.header-nav .nav-button').forEach(btn => {
            btn.classList.remove('active');
            if (title === 'Chat' && btn.querySelector('.ph-chat-circle-dots')) btn.classList.add('active');
            // Note: Bell button is now for notifications, not messages page.
            // if (title === 'Mensagens' && btn.querySelector('.ph-bell')) btn.classList.add('active');
            if (title === 'Perfil' && btn.querySelector('.ph-user')) btn.classList.add('active');
        });
    };

    // Header
    const header = createHeader();
    appContainer.appendChild(header);

    // Main Layout (Default view)
    const mainLayout = createElement('div', 'main-layout', null);
    
    const leftSidebar = createElement('aside', 'left-sidebar', [
        createProfileCard(),
        createUserListCard('Visitantes Recentes', 'users', recentVisitors),
        createUserListCard('Favoritos', 'heart', favorites),
        createAdvertisementCard(adDataLeft)
    ]);
    
    // Create mobile-specific ad cards that will be placed in the main feed
    const mobileAdLeft = createAdvertisementCard(adDataLeft);
    mobileAdLeft.classList.add('ad-card-mobile');

    const mobileAdRight = createAdvertisementCard(adDataRight);
    mobileAdRight.classList.add('ad-card-mobile');

    const mainContent = createElement('main', 'main-content', [
        createCreatePostCard(),
        feedPosts.length > 0 ? createFeedPost(feedPosts[0]) : null,
        mobileAdLeft, // Inject first ad after the first post
        ...feedPosts.slice(1).map(createFeedPost),
        mobileAdRight // Inject second ad at the end of the feed
    ].filter(Boolean));


    const rightSidebar = createElement('aside', 'right-sidebar', [
        createMessagesCard(),
        createEncontrosCard(),
        createAdvertisementCard(adDataRight)
    ]);

    mainLayout.append(leftSidebar, mainContent, rightSidebar);
    appContainer.appendChild(mainLayout);

    // Mobile Page View Container (Hidden by default)
    const pageViewContainer = createElement('div', 'page-view-container', null);
    appContainer.appendChild(pageViewContainer);
    
    // Mobile Menu setup
    const menuItems = [
        { title: 'Visitantes Recentes', icon: 'users', factory: () => createUserListCard('Visitantes Recentes', 'users', recentVisitors) },
        { title: 'Favoritos', icon: 'heart', factory: () => createUserListCard('Favoritos', 'heart', favorites) },
        { title: 'Mensagens', icon: 'chats', factory: () => createMessagesCard() },
        { title: 'Encontros', icon: 'calendar', factory: () => createEncontrosCard() }
    ];

    const mobileMenuOverlay = createElement('div', 'mobile-menu-overlay', null);
    const mobileMenuContent = createElement('div', 'mobile-menu-content', null);
    const mobileMenuTitle = createElement('h3', 'mobile-menu-title', 'Menu');
    
    const mobileMenuList = createElement('ul', 'mobile-menu-list', menuItems.map(item => {
        const li = createElement('li', null, [
            createElement('i', `ph ph-${item.icon}`, null),
            item.title
        ]);
        li.onclick = () => {
            showPage(item.title, item.factory);
            mobileMenuOverlay.classList.remove('active');
        };
        return li;
    }));

    mobileMenuContent.append(mobileMenuTitle, mobileMenuList);
    mobileMenuOverlay.appendChild(mobileMenuContent);
    appContainer.appendChild(mobileMenuOverlay);

    // Connect mobile menu toggle button from header
    // FIX: Replaced querySelector with type arguments with a type assertion to resolve "Untyped function calls may not accept type arguments" error.
    const mobileMenuButton = header.querySelector('.mobile-menu-toggle');
    if (mobileMenuButton) {
        mobileMenuButton.onclick = (e) => {
            e.stopPropagation();
            mobileMenuOverlay.classList.add('active');
        };
    }
    
    mobileMenuOverlay.onclick = (e) => {
        if (e.target === mobileMenuOverlay) {
            mobileMenuOverlay.classList.remove('active');
        }
    };

    return appContainer;
}


function createLoginScreen(onLogin) {
    const title = createElement('h1', 'login-title', 'Bem-vindo ao Kaio Marcio');
    const subtitle = createElement('p', 'login-subtitle', 'Conecte-se para continuar');
    const googleButton = createElement('button', 'auth-button google', [createElement('i', 'ph ph-google-logo', null), 'Entrar com Google']);
    const appleButton = createElement('button', 'auth-button apple', [createElement('i', 'ph ph-apple-logo', null), 'Entrar com Apple']);
    googleButton.addEventListener('click', onLogin);
    appleButton.addEventListener('click', onLogin);
    const buttonContainer = createElement('div', 'auth-buttons', [googleButton, appleButton]);
    const loginCard = createElement('div', 'login-card', [title, subtitle, buttonContainer]);
    return createElement('div', 'login-container', loginCard);
}


// --- Render App ---
const root = document.getElementById('root');

function showMainApp() {
    if (!root) return;
    const loginScreen = document.querySelector('.login-container');
    if (loginScreen) {
        loginScreen.classList.add('fade-out');
        loginScreen.addEventListener('transitionend', () => loginScreen.remove());
    }
    const mainApp = createMainApp();
    root.appendChild(mainApp);
}

if (root) {
    const loginScreen = createLoginScreen(showMainApp);
    root.appendChild(loginScreen);
}
