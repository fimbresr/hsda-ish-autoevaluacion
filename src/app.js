import { reactives } from '../data/reactives.js';
import { scoreAssessment } from './scoring.js';
import { loadState, saveState } from './app-state.js';

const app = document.querySelector('#app');
const state = loadState();
let currentView = 'start';
const views = [
  ['start', 'Registro'], ['structural', 'Estructural'], ['nonStructural', 'No estructural'],
  ['functional', 'Funcional'], ['results', 'Resultados'],
];

const componentNames = { structural: 'Seguridad estructural', nonStructural: 'Seguridad no estructural', functional: 'Capacidad funcional' };
const componentCodes = { structural: 'E', nonStructural: 'NE', functional: 'CF' };

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[character]);
}

function persist() { saveState(state); }
function answeredFor(component) { return reactives.filter((item) => item.component === component && state.responses[item.id] !== undefined).length; }
function progress() { return Object.keys(state.responses).length; }
function setValue(target) {
  const { field, id, value } = target.dataset;
  if (field === 'response') state.responses[id] = value;
  if (field === 'evidence') state.evidence[id] = target.value;
  if (field === 'meta') state[id] = target.value;
  persist();
}

function renderStart() {
  return `<section class="intro"><div><p class="eyebrow">Cédula de Hospital Seguro</p><h1>Evaluación organizada para decisiones concretas.</h1><p class="lead">Capture evidencia, responda los 145 reactivos y consulte el avance por componente. La clasificación se habilita únicamente al concluir el registro.</p></div><aside class="notice"><strong>Uso interno</strong><p>Esta herramienta aplica una escala transparente de autoevaluación. No sustituye la calculadora ni la certificación oficial de OPS.</p></aside></section>
  <section class="identity panel"><h2>Datos de la evaluación</h2><div class="identity-grid"><label>Establecimiento<input data-field="meta" data-id="hospital" value="${escapeHtml(state.hospital)}" placeholder="Nombre de la unidad"></label><label>Persona evaluadora<input data-field="meta" data-id="evaluator" value="${escapeHtml(state.evaluator)}" placeholder="Nombre completo"></label><label>Fecha<input data-field="meta" data-id="evaluationDate" type="date" value="${escapeHtml(state.evaluationDate)}"></label></div><label class="full-label">Observaciones generales<textarea data-field="meta" data-id="notes" rows="4" placeholder="Alcance, fuentes revisadas o acuerdos del equipo evaluador">${escapeHtml(state.notes)}</textarea></label></section>
  <section class="component-grid">${['structural', 'nonStructural', 'functional'].map((component) => `<button class="component-card" data-view="${component}"><span>${componentCodes[component]}</span><strong>${componentNames[component]}</strong><small>${answeredFor(component)} de ${reactives.filter((item) => item.component === component).length} reactivos registrados</small></button>`).join('')}</section>`;
}

function renderAssessment(component) {
  const items = reactives.filter((item) => item.component === component);
  let previousSection = '';
  const cards = items.map((item, index) => {
    const heading = item.section === previousSection ? '' : `<h2 class="section-title">${item.section}</h2>`;
    previousSection = item.section;
    const selected = state.responses[item.id];
    const choices = [['low', 'Bajo'], ['medium', 'Medio'], ['high', 'Alto'], ...(item.notApplicableAllowed ? [['na', 'No aplica']] : [])];
    return `${heading}<article class="reactive"><div class="reactive-heading"><span>${String(index + 1).padStart(2, '0')}</span><div><h3>${item.label}</h3><p>${item.criterion}</p></div></div><div class="choice-set" role="radiogroup" aria-label="Calificación de ${item.label}">${choices.map(([value, label]) => `<button class="choice ${selected === value ? `selected ${value}` : ''}" data-field="response" data-id="${item.id}" data-value="${value}" aria-pressed="${selected === value}">${label}</button>`).join('')}</div><label class="evidence-label">Evidencia o referencia<input data-field="evidence" data-id="${item.id}" value="${escapeHtml(state.evidence[item.id])}" placeholder="Documento, fecha, responsable o hallazgo"></label></article>`;
  }).join('');
  return `<section class="assessment-header"><p class="eyebrow">${componentCodes[component]} · ${answeredFor(component)} de ${items.length}</p><h1>${componentNames[component]}</h1><p>Seleccione un único nivel y documente la evidencia que sustenta la decisión.</p></section>${cards}`;
}

function percent(value) { return value === null ? 0 : Math.round(value * 100); }
function renderResults() {
  const result = scoreAssessment(state.responses, reactives);
  const values = [['structural', result.structural], ['nonStructural', result.nonStructural], ['functional', result.functional]];
  const category = result.category || '—';
  const determination = category === 'A' ? 'Mantener y mejorar las medidas de seguridad.' : category === 'B' ? 'Priorizar intervenciones de corto plazo.' : category === 'C' ? 'Requiere intervención urgente.' : 'Faltan reactivos por calificar para determinar la estimación.';
  return `<section class="results-header"><p class="eyebrow">Síntesis de autoevaluación</p><h1>Índice de Seguridad Hospitalaria</h1><p>Estimación interna con ponderación: E 50%, NE 30% y CF 20%.</p></section><section class="result-panel"><div class="category category-${category}"><span>Clasificación</span><strong>${category}</strong><small>${result.index === null ? 'Pendiente' : result.index.toFixed(2)}</small></div><div class="determination"><h2>${determination}</h2><p>${result.complete ? 'Los 145 reactivos fueron registrados.' : `Faltan ${result.missing} reactivos por responder.`}</p><button class="print-button" data-action="print" ${result.complete ? '' : 'disabled'}>Imprimir resumen</button></div></section><section class="score-panel">${values.map(([component, value]) => `<article><div><span>${componentCodes[component]}</span><strong>${componentNames[component]}</strong><b>${value === null ? '—' : value.toFixed(2)}</b></div><div class="meter"><i style="width:${percent(value)}%"></i></div></article>`).join('')}</section><section class="low-panel"><h2>Reactivos con nivel bajo</h2>${result.lowItems.length ? `<ol>${result.lowItems.map((item) => `<li><strong>${item.section}</strong><span>${item.label}</span>${state.evidence[item.id] ? `<small>${escapeHtml(state.evidence[item.id])}</small>` : ''}</li>`).join('')}</ol>` : '<p>No hay reactivos registrados con nivel Bajo.</p>'}</section><p class="method-note">Resultado de uso interno. La matriz de pesos por reactivo de la calculadora oficial OPS no se publica en esta aplicación; por ello, este resultado no constituye una certificación oficial.</p>`;
}

function render() {
  const content = currentView === 'start' ? renderStart() : currentView === 'results' ? renderResults() : renderAssessment(currentView);
  app.innerHTML = `<nav class="navigation" aria-label="Secciones">${views.map(([key, label]) => `<button class="nav-item ${currentView === key ? 'active' : ''}" data-view="${key}">${label}</button>`).join('')}<span class="completion">${progress()} / 145</span></nav><div class="content">${content}</div>`;
  app.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => { currentView = button.dataset.view; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
  app.querySelectorAll('[data-field="response"]').forEach((button) => button.addEventListener('click', () => { setValue(button); render(); }));
  app.querySelectorAll('[data-field="evidence"], [data-field="meta"]').forEach((input) => input.addEventListener('change', () => setValue(input)));
  app.querySelector('[data-action="print"]')?.addEventListener('click', () => window.print());
}

render();
