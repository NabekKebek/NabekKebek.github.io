(function() {
    const SUPABASE_URL = 'https://axriebhjleqbenktnktx.supabase.co';
    const SUPABASE_ANON_KEY = 'sb_publishable___tHfu7nYcP612udiyP7og_KpNHS31g';
    const monClientSupabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

    document.addEventListener('DOMContentLoaded', function() {
        const chatMessages = document.getElementById('chat-messages');
        const chatInput = document.getElementById('chat-input');
        const chatSendBtn = document.getElementById('chat-send');

        if (!chatMessages || !chatInput || !chatSendBtn) return;

        let filActifId = null; // null = fil général, sinon id du message parent

        // --- Affichage d'un message dans le fil général ---
        function afficherMessage(msg) {
            if (msg.parent_id) return; // On n'affiche dans le général que les messages racines
            const div = document.createElement('div');
            div.className = 'chat-message';
            div.setAttribute('data-id', msg.id);
            div.innerHTML = '<div>' + msg.sender + ': ' + msg.content + '</div>';

            const btnRep = document.createElement('button');
            btnRep.textContent = 'Répondre';
            btnRep.style.cssText = 'margin-left:8px; padding:2px 6px; font-size:11px; background:#2d6a4f; color:white; border:none; border-radius:4px; cursor:pointer;';
            btnRep.addEventListener('click', () => ouvrirFil(msg));
            div.appendChild(btnRep);

            chatMessages.appendChild(div);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        // --- Ouvrir un fil de discussion ---
        function ouvrirFil(msgParent) {
            filActifId = msgParent.id;
            chatMessages.innerHTML = '';
            chatMessages.innerHTML = '<div style="background:#2a2a2a;padding:10px;border-radius:6px;margin-bottom:10px;"><strong>Question de ' + msgParent.sender + ' :</strong><br>' + msgParent.content + '</div>';

            // Bouton Fermer
            const btnFermer = document.createElement('button');
            btnFermer.textContent = 'Fermer';
            btnFermer.style.cssText = 'float:right; padding:3px 8px; background:#c0392b; color:white; border:none; border-radius:4px; cursor:pointer; font-size:12px;';
            btnFermer.addEventListener('click', () => fermerFil());
            chatMessages.firstChild.appendChild(btnFermer);

            // Charger les réponses de ce fil
            chargerReponses(msgParent.id);
        }

        async function chargerReponses(parentId) {
            const { data } = await monClientSupabase
                .from('messages')
                .select('*')
                .eq('parent_id', parentId)
                .order('created_at', { ascending: true });
            if (data) {
                data.forEach(r => afficherReponse(r));
            }
        }

        function afficherReponse(msg) {
            const div = document.createElement('div');
            div.className = 'chat-message';
            div.setAttribute('data-id', msg.id);
            div.style.cssText = 'margin-left:20px; padding:5px 0; border-bottom:1px solid var(--border);';
            div.textContent = msg.sender + ': ' + msg.content;
            chatMessages.appendChild(div);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        function fermerFil() {
            filActifId = null;
            chatMessages.innerHTML = '';
            chargerMessages();
        }

        // --- Charger les messages généraux ---
        async function chargerMessages() {
            const { data } = await monClientSupabase
                .from('messages')
                .select('*')
                .is('parent_id', null)
                .order('created_at', { ascending: true })
                .limit(50);
            if (data) data.forEach(afficherMessage);
        }

        // --- Envoyer un message (général ou réponse) ---
        async function envoyerMessage() {
            const content = chatInput.value.trim();
            if (!content) return;

            let sender = localStorage.getItem('chat_sender');
            if (!sender) {
                sender = prompt("Bienvenue ! Quel est votre nom ?", "Visiteur");
                if (!sender || sender.trim() === '') sender = 'Anonyme';
                localStorage.setItem('chat_sender', sender.trim());
            }

            const payload = { content: content, sender: sender };
            if (filActifId) payload.parent_id = filActifId;

            const payload = { content: content, sender: sender };
if (filActifId) payload.parent_id = filActifId;

const { data, error } = await monClientSupabase.from('messages').insert([payload]).select();
if (!error && data && data.length > 0) {
    chatInput.value = '';

    // Si on est dans un fil, vérifier si le message parent vient de l'admin
    if (filActifId) {
        const { data: parentData } = await monClientSupabase
            .from('messages')
            .select('sender')
            .eq('id', filActifId)
            .single();
        if (parentData && parentData.sender && parentData.sender.indexOf('Admin') !== -1) {
            await monClientSupabase.from('notifications').insert([{
                message_id: data[0].id,
                parent_id: filActifId,
                sender: sender,
                content: content
            }]);
        }
    }
} else {
    alert("Erreur d'envoi : " + (error ? error.message : "inconnue"));
}
        }

        // --- Temps réel ---
        monClientSupabase
          .channel('chat-public')
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, payload => {
                const msg = payload.new;
                if (filActifId && msg.parent_id === filActifId) afficherReponse(msg);
                else if (!filActifId && !msg.parent_id) afficherMessage(msg);
          })
          .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'messages' }, payload => {
                const el = document.querySelector('[data-id="' + payload.old.id + '"]');
                if (el) el.remove();
          })
          .subscribe();

        chargerMessages();
        chatSendBtn.addEventListener('click', envoyerMessage);
        chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') envoyerMessage(); });
    });
})();
