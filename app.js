const prompts = {
  base: `Cria uma aplicação web em português de Portugal para gerir a requisição de bicicletas numa escola.\n\nDeve permitir registar: nome do aluno, turma, número da bicicleta, estado inicial, hora automática de levantamento e hora de devolução.\n\nInclui um painel com bicicletas atualmente em uso, histórico completo e exportação CSV. Guarda os dados localmente no navegador. O design deve ser moderno, acessível e funcionar bem em telemóvel.`,
  visual: `Melhora o aspeto visual da aplicação de bicicletas. Usa as cores da escola, cartões claros, ícones simples e botões grandes. Mantém um bom contraste, adiciona estados visuais para as bicicletas e garante que tudo funciona bem em telemóvel.`,
  funcao: `Adiciona pesquisa e filtros ao histórico da aplicação. Quero pesquisar pelo nome do aluno ou número da bicicleta e filtrar por “Em uso” e “Devolvida”. Inclui também um botão para limpar os filtros.`
};

const toast = document.querySelector('#toast');
const promptText = document.querySelector('#prompt-text');
const mainCopy = document.querySelector('#copy-main');

function showToast() {
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2200);
}

async function copyText(text, button) {
  try { await navigator.clipboard.writeText(text); }
  catch {
    const area = document.createElement('textarea'); area.value = text; document.body.append(area); area.select(); document.execCommand('copy'); area.remove();
  }
  const label = button.querySelector('span');
  if (label) { const old = label.textContent; label.textContent = 'Copiado!'; setTimeout(() => label.textContent = old, 1800); }
  showToast();
}

document.querySelectorAll('.copy-button').forEach(button => button.addEventListener('click', () => copyText(button.dataset.copy, button)));
document.querySelectorAll('.prompt-tabs button').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.prompt-tabs button').forEach(item => item.classList.toggle('active', item === button));
  promptText.textContent = prompts[button.dataset.tab];
  mainCopy.dataset.copy = prompts[button.dataset.tab];
}));

document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
  const target = document.querySelector(link.getAttribute('href'));
  if (target) { event.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
}));

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) entry.target.classList.add('revealed');
}), { threshold: .12 });
document.querySelectorAll('.step, .feature-grid article, .mockup').forEach(element => observer.observe(element));
