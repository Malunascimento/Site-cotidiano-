

// ---- curtida ----

function initLikeButtons() {
  document.querySelectorAll('.curtir').forEach(btn => {
    const id   = btn.dataset.id;
    const span = btn.querySelector('span');
    if (!span) return;

    // || em vez de ?? para ignorar NaN também
    let count = parseInt(localStorage.getItem('like_' + id))
                || parseInt(span.textContent)
                || 0;

    let liked = localStorage.getItem('liked_' + id) === 'true';

    span.textContent = count;

   // ---- mudar a cor da curtida ----
    if (liked) {
      btn.style.color = '#a0436a';
      btn.childNodes[0].textContent = '🩷 ';
    } else {
      btn.childNodes[0].textContent = '🤍 ';
    }

    btn.addEventListener('click', () => {
      if (liked) {
        count--;
        liked = false;
        btn.style.color = '';
        btn.childNodes[0].textContent = '🤍 ';
      } else {
        count++;
        liked = true;
        btn.style.color = '#a0436a';
        btn.childNodes[0].textContent = '🩷 ';

        // animação rápida
        btn.style.transform = 'scale(1.3)';
        setTimeout(() => btn.style.transform = '', 200);
      }

      span.textContent = count;
      localStorage.setItem('like_'  + id, count);
      localStorage.setItem('liked_' + id, liked);
    });
  });
}


function escapeHtml(str) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
}


document.addEventListener('DOMContentLoaded', () => {
  initLikeButtons();
});

function enviarWhatsApp() {
    const nome = document.getElementById('nome-contato').value.trim();
    const mensagem = document.getElementById('mensagem-contato').value.trim();

    if (!nome || !mensagem) {
        alert('Preencha seu nome e a mensagem!');
        return;
    }

     const texto = encodeURIComponent(`Olá Malu! Sou ${nome} e vim pelo seu site Cotidiano 🌸\n\n${mensagem}`);
    const telefone = '081999068249';
    window.open(`https://wa.me/55${telefone}?text=${texto}`, '_blank');
}