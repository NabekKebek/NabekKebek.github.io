(function() {
    // --- Configuration ---
    const SUPABASE_URL = 'https://axriebhjleqbenktnktx.supabase.co'; 
    const SUPABASE_ANON_KEY = 'sb_publishable___tHfu7nYcP612udiyP7og_KpNHS31g';
    const MOT_DE_PASSE = 'Nabek2026'; // Changez ce mot de passe !

    const monClientSupabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    // --- Éléments du DOM ---
    const loginScreen = document.getElementById('login-screen');
    const chatScreen = document.getElementById('chat-screen');
    const loginBtn = document.getElementById('login-btn');
    const passwordInput = document.getElementById('admin-password');
    const loginError = document.getElementById('login-error');
    const logoutBtn = document.getElementById('logout-btn');
    const adminMessages = document.getElementById('admin-messages');
    const adminInput = document.getElementById('admin-input');
    const adminSendBtn = document.getElementById('admin-send');

    // --- Gestion de la connexion ---
    if (sessionStorage.getItem('admin_logged') === 'true') {
        afficherChat();
    }

    loginBtn.addEventListener('click', () => {
        if (passwordInput.value === MOT_DE_PASSE) {
            sessionStorage.setItem('admin_logged', 'true');
            afficherChat();
        } else {
            loginError.style.display = 'block';
        }
    });

    logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('admin_logged');
        location.reload();
    });

    function afficherChat() {
        loginScreen.style.display = 'none';
        chatScreen.style.display = 'block';
        chargerTousLesMessages();
    }

    // --- Affichage des messages ---
    function formaterDate(dateStr) {
        const d = new Date(dateStr);
        return d.toLocaleString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    }

    function afficherMessageAdmin(msg) {
        const div = document.createElement('div');
        div.className = 'msg-row';
        div.innerHTML = `
            <div><span class="msg-sender">${msg.sender}</span> <span class="msg-date">${formaterDate(msg.created_at)}</span></div>
            <div class="msg-content">${msg.content}</div>
        `;
        adminMessages.appendChild(div);
        adminMessages.scrollTop = adminMessages.scrollHeight;
    }

    async function chargerTousLesMessages() {
        const { data, error } = await monClientSupabase
            .from('messages')
            .select('*')
            .order('created_at', { ascending: true });
        
        if (data) {
            adminMessages.innerHTML = ''; // On vide avant de recharger
            data.forEach(afficherMessageAdmin);
        }
    }

    // --- Envoi d'une réponse ---
    async function envoyerReponse() {
        const content = adminInput.value.trim();
        if (!content) return;

        const { error } = await monClientSupabase
            .from('messages')
            .insert([{ content: content, sender: 'Nabek (Admin)' }]);

        if (!error) {
            adminInput.value = '';
            // Le message apparaîtra via le temps réel
        } else {
            alert("Erreur : " + error.message);
        }
    }

    adminSendBtn.addEventListener('click', envoyerReponse);
    adminInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') envoyerReponse();
    });

    // --- Temps réel : écouter les nouveaux messages ---
    monClientSupabase
      .channel('admin-chat')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, payload => {
            afficherMessageAdmin(payload.new);
      })
      .subscribe();

})();
