// Script para interatividade: menu móvel, formulário, modal, acordeão e whatsapp

document.addEventListener('DOMContentLoaded', function () {
  // Atualiza ano no rodapé
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menu móvel toggle
  const btnMenu = document.getElementById('btn-menu');
  const mobileMenu = document.getElementById('mobile-menu');
  if (btnMenu && mobileMenu) {
    btnMenu.addEventListener('click', () => {
      const expanded = btnMenu.getAttribute('aria-expanded') === 'true';
      btnMenu.setAttribute('aria-expanded', String(!expanded));
      if (mobileMenu.hasAttribute('hidden')) {
        mobileMenu.removeAttribute('hidden');
      } else {
        mobileMenu.setAttribute('hidden', '');
      }
    });

    // Fecha o menu ao clicar em link (UX)
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileMenu.setAttribute('hidden', '');
        btnMenu.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Acordeão FAQ
  document.querySelectorAll('.accordion-item').forEach(item => {
    const btn = item.querySelector('.accordion-toggle');
    const panel = item.querySelector('.accordion-panel');

    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      // Fecha todos para comportamento tipo acordeão
      document.querySelectorAll('.accordion-toggle').forEach(b => b.setAttribute('aria-expanded', 'false'));
      document.querySelectorAll('.accordion-panel').forEach(p => p.hidden = true);

      // Abre o selecionado se antes estava fechado
      if (!expanded) {
        btn.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
      }
    });
  });

  // Formulário com validação simples e modal de confirmação
  const form = document.getElementById('form-participar');
  const modal = document.getElementById('modal-confirm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // validação nativa melhorada
      const nome = form.nome;
      const email = form.email;
      const telefone = form.telefone;

      // checagens básicas
      if (!nome.value || nome.value.trim().length < 3) {
        alert('Por favor, informe seu nome completo (mínimo 3 caracteres).');
        nome.focus();
        return;
      }
      if (!email.value || !/^\S+@\S+\.\S+$/.test(email.value)) {
        alert('Por favor, informe um e-mail válido.');
        email.focus();
        return;
      }
      if (!telefone.value || telefone.value.trim().length < 8) {
        alert('Por favor, informe um telefone/WhatsApp válido.');
        telefone.focus();
        return;
      }

      // Aqui você integraria com seu backend ou serviço de gerenciamento
      // Exemplo: fetch('/api/inscricoes', {method:'POST', body: FormData})
      // Como este código roda no cliente, apenas mostramos confirmação.

      // Reset parcial do formulário para feedback
      form.querySelectorAll('input, textarea').forEach(el => el.blur());
      // Mostrar modal (API dialog)
      if (typeof modal.showModal === 'function') {
        modal.showModal();
      } else {
        alert('Inscrição recebida. Em breve entraremos em contato.');
      }

      // opcional: limpar campos
      // form.reset();
    });
  }

  // Botão fechar modal
  const modalClose = document.getElementById('modal-close');
  if (modalClose) {
    modalClose.addEventListener('click', () => {
      const modal = document.getElementById('modal-confirm');
      if (modal) modal.close();
    });
  }

  // Botão rápido WhatsApp no formulário
  const btnWhatsappQuick = document.getElementById('btn-whatsapp-quick');
  if (btnWhatsappQuick) {
    btnWhatsappQuick.addEventListener('click', () => {
      const telefone = document.getElementById('telefone').value || '';
      const nome = document.getElementById('nome').value || '';
      const msg = encodeURIComponent(`Olá, gostaria de informações sobre a Rede da Prosperidade.\nNome: ${nome}\nTelefone: ${telefone}`);
      // substituir número abaixo pelo número oficial
      const waNumber = '5511999999999';
      window.open(`https://wa.me/${waNumber}?text=${msg}`, '_blank', 'noopener');
    });
  }

  // Fechar modal com Esc
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const modal = document.getElementById('modal-confirm');
      if (modal && !modal.hasAttribute('open')) return;
      if (modal && typeof modal.close === 'function') modal.close();
    }
  });
if (!email) {
  window.location.href = 'login.html';  // Redireciona para login
  return;
}

});
