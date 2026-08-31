const navItems = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.view');
const title = document.getElementById('viewTitle');
const sidebar = document.getElementById('sidebar');

const titles = {
  dashboard: 'Dashboard',
  clientas: 'Clientas',
  citas: 'Citas',
  servicios: 'Servicios y precios',
  pagos: 'Pagos e ingresos',
  inventario: 'Inventario',
  reportes: 'Reportes',
  ia: 'IA y análisis'
};

function openView(viewId){
  views.forEach(v => v.classList.remove('active'));
  navItems.forEach(n => n.classList.remove('active'));

  document.getElementById(viewId)?.classList.add('active');
  document.querySelector(`[data-view="${viewId}"]`)?.classList.add('active');
  title.textContent = titles[viewId] || 'Dashboard';

  if(window.innerWidth < 800) sidebar.classList.remove('open');
}

navItems.forEach(item => {
  item.addEventListener('click', () => openView(item.dataset.view));
});

document.querySelectorAll('[data-goto]').forEach(btn => {
  btn.addEventListener('click', () => openView(btn.dataset.goto));
});

document.getElementById('menuBtn').addEventListener('click', () => {
  sidebar.classList.toggle('open');
});

document.addEventListener('click', e => {
  const menuBtn = document.getElementById('menuBtn');
  const clickedOutsideSidebar = !sidebar.contains(e.target);
  const clickedOutsideMenu = !menuBtn.contains(e.target);

  if(window.innerWidth < 800 && sidebar.classList.contains('open') && clickedOutsideSidebar && clickedOutsideMenu){
    sidebar.classList.remove('open');
  }
});

document.addEventListener('keydown', e => {
  if(e.key === 'Escape') sidebar.classList.remove('open');
});

const chartValues = [42, 58, 51, 68, 73, 88];
const chart = document.getElementById('barChart');
chartValues.forEach(value => {
  const bar = document.createElement('div');
  bar.className = 'bar';
  bar.style.height = `${value}%`;
  bar.title = `Bs ${value * 65}`;
  chart.appendChild(bar);
});

const modal = document.getElementById('modalBackdrop');
const openModal = document.getElementById('openModal');
const quickAction = document.getElementById('quickAction');
const closeModal = document.getElementById('closeModal');
const cancelModal = document.getElementById('cancelModal');
const form = document.getElementById('appointmentForm');
const toast = document.getElementById('toast');

function showModal(){
  modal.classList.add('show');
}
function hideModal(){
  modal.classList.remove('show');
}
openModal?.addEventListener('click', showModal);
quickAction?.addEventListener('click', () => {
  openView('citas');
  setTimeout(showModal, 120);
});
closeModal?.addEventListener('click', hideModal);
cancelModal?.addEventListener('click', hideModal);
modal.addEventListener('click', e => {
  if(e.target === modal) hideModal();
});
form.addEventListener('submit', e => {
  e.preventDefault();
  hideModal();
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
  form.reset();
});


// Demo del asistente interno con IA
const assistantForm = document.getElementById('assistantForm');
const assistantInput = document.getElementById('assistantInput');
const assistantMessages = document.getElementById('assistantMessages');
const assistantSuggestions = document.querySelectorAll('[data-question]');

function getDemoAnswer(question){
  const q = question.toLowerCase();
  if(q.includes('ingres')) return 'Este mes se registran Bs 4.850 en ingresos. En esta demo representa un crecimiento aproximado del 12% frente al período anterior.';
  if(q.includes('agot') || q.includes('stock') || q.includes('reponer') || q.includes('inventario')) return 'Conviene priorizar Algodón, Removedor y Guantes descartables. Según el consumo demo, podrían agotarse en aproximadamente 3, 5 y 7 días.';
  if(q.includes('servicio') || q.includes('solicit')) return 'Manicure es el servicio más solicitado de esta demo, con 14 atenciones registradas durante el mes.';
  if(q.includes('cita')) return 'Hoy hay 5 citas registradas: 3 confirmadas y 2 pendientes. Esta información es demostrativa.';
  if(q.includes('client')) return 'La demo muestra 128 clientas activas y 8 nuevas durante este mes.';
  return 'En una implementación real podría consultar los datos registrados de Gaby Beauty Artis y responder preguntas sobre clientas, citas, ingresos, servicios, inventario y reportes.';
}

function addAssistantMessage(text, type){
  if(!assistantMessages) return;
  const msg = document.createElement('div');
  msg.className = `assistant-message ${type}`;
  msg.textContent = text;
  assistantMessages.appendChild(msg);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
}

function askAssistant(question){
  const clean = question.trim();
  if(!clean) return;
  addAssistantMessage(clean, 'user');
  setTimeout(() => addAssistantMessage(getDemoAnswer(clean), 'bot'), 250);
}

assistantForm?.addEventListener('submit', e => {
  e.preventDefault();
  askAssistant(assistantInput.value);
  assistantInput.value = '';
});

assistantSuggestions.forEach(btn => {
  btn.addEventListener('click', () => askAssistant(btn.dataset.question || ''));
});
