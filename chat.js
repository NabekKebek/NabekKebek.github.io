(function() {
    // Initialisation de Supabase avec un nom différent pour éviter les conflits
    const SUPABASE_URL = 'https://axriebhjleqbenktnktx.supabase.co'; 
    const SUPABASE_ANON_KEY = 'sb_publishable___tHfu7nYcP612udiyP7og_KpNHS31g';
    
    const monClientSupabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    document.addEventListener('DOMContentLoaded', function() {
        const chatMessages = document.getElementById('chat-messages');
        const chatInput = document.getElementById('chat-input');
        const chatSendBtn = document.getElementById('chat-send');

        if (!chatMessages || !chatInput || !chatSendBtn) return;

        function afficherMessage(msg) {
            const div = document.createElement('div');
            div.className = 'chat-message';
            div.setAttribute('data-id', msg.id); // <-- Ajouté pour la suppression
            div.textContent = msg.sender + ': ' + msg.content;
            div.style.padding = '5px 0';
            div.style.borderBottom = '1px solid var(--border)';
            chatMessages.appendChild(div);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        // Écouter les nouveaux messages ET les suppressions en temps réel
        monClientSupabase
          .channel('chat-public')
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, payload => {
                afficherMessage(payload.new);
          })
          .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'messages' }, payload => {
                const el = document.querySelector('[data-id="' + payload.old.id + '"]');
                if (el) el.remove();
          })
          .subscribe();

        async function chargerMessages() {
            const { data, error } = await monClientSupabase
                .from('messages')
                .select('*')
                .order('created_at', { ascending: true })
                .limit(50);
            if (data) {
                data.forEach(afficherMessage);
            }
        }

        async function envoyerMessage() {
            const content = chatInput.value.trim();
            if (!content) return;

            let sender = localStorage.getItem('chat_sender');
            if (!sender) {
                sender = prompt("Bienvenue ! Quel est votre nom ?", "Visiteur");
                if (!sender || sender.trim() === '') {
                    sender = 'Anonyme';
                }
                localStorage.setItem('chat_sender', sender.trim());
            }

            const { error } = await monClientSupabase
                .from('messages')
                .insert([{ content: content, sender: sender }]);

            if (!error) {
                chatInput.value = '';
            } else {
                alert("Erreur d'envoi : " + error.message);
            }
        }

        chargerMessages();
        chatSendBtn.addEventListener('click', envoyerMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') envoyerMessage();
        });
    });
})();
