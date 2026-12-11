// Initialisation de Supabase
const SUPABASE_URL = 'https://axriebhjleqbenktnktx.supabase.co'; 
const SUPABASE_ANON_KEY = 'sb_publishable___tHfu7nYcP612udiyP7og_KpNHS31g';

const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Éléments de l'interface
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const chatSendBtn = document.getElementById('chat-send');

// Afficher un message dans la zone de chat
function afficherMessage(msg) {
    const div = document.createElement('div');
    div.className = 'chat-message';
    // On échappe le contenu pour éviter les injections HTML
    div.textContent = msg.sender + ': ' + msg.content;
    // Un peu de style basique pour que ce soit lisible
    div.style.padding = '5px 0';
    div.style.borderBottom = '1px solid var(--border)';
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Écouter les nouveaux messages en temps réel
supabase
  .channel('chat-public')
  .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, payload => {
        afficherMessage(payload.new);
  })
  .subscribe();

// Charger les anciens messages au démarrage
async function chargerMessages() {
    const { data, error } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: true })
        .limit(50);
    if (data) {
        data.forEach(afficherMessage);
    }
}

// Envoyer un message
async function envoyerMessage() {
    const content = chatInput.value.trim();
    if (!content) return;

    // On génère un pseudo simple pour le visiteur (stocké dans le navigateur)
    let sender = localStorage.getItem('chat_sender');
    if (!sender) {
        sender = 'Visiteur-' + Math.floor(Math.random() * 1000);
        localStorage.setItem('chat_sender', sender);
    }

    const { error } = await supabase
        .from('messages')
        .insert([{ content: content, sender: sender }]);

    if (!error) {
        chatInput.value = '';
    } else {
        alert("Erreur d'envoi. Vérifiez votre connexion.");
    }
}

// Initialisation
if (document.getElementById('chat-container')) {
    chargerMessages();
    chatSendBtn.addEventListener('click', envoyerMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') envoyerMessage();
    });
}
