import { calculate, money } from './calculator.js';

const calculator = document.querySelector('#calculator-form');
const leadForm = document.querySelector('#lead-form');
let lastSimulation;
let calculatorDirty = false;

function renderCalculation() {
  if (!calculator.reportValidity()) return false;
  try {
    lastSimulation = calculate(Object.fromEntries(new FormData(calculator)));
    document.querySelector('#commission-result').textContent = money(lastSimulation.commissions);
    document.querySelector('#ota-revenue').textContent = money(lastSimulation.otaRevenue);
    document.querySelector('#potential-result').textContent = money(lastSimulation.potentialRevenue);
    document.querySelector('#savings-result').textContent = money(lastSimulation.directSavings);
    document.querySelector('#result-period').textContent = `${lastSimulation.period} dias`;
    document.querySelector('#conversion-result').textContent = `${lastSimulation.values.conversion}%`;
    document.querySelector('#capacity-note').hidden = !lastSimulation.capacityLimited;
    // Display the example immediately, but only attach figures the visitor has edited.
    if (calculatorDirty) document.querySelector('#simulation-input').value = JSON.stringify(lastSimulation);
    document.querySelector('#calculator-error').textContent = '';
    calculatorDirty = false;
    return true;
  } catch {
    document.querySelector('#calculator-error').textContent = 'Confira os valores informados e tente novamente.';
    return false;
  }
}

if (calculator) {
  calculator.addEventListener('input', () => { calculatorDirty = true; });
  calculator.addEventListener('submit', event => {
    event.preventDefault();
    if (renderCalculation() && window.matchMedia('(max-width: 600px)').matches) {
      document.querySelector('#calculator-results').scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    }
  });
  // Keep all fields disabled until JS owns submission: no financial inputs in URLs without JS.
  document.querySelector('#calculator-fields').disabled = false;
  renderCalculation();
}

document.querySelectorAll('.plan-cta').forEach(link => link.addEventListener('click', () => {
  document.querySelector('#selected-plan').value = link.dataset.plan;
}));

if (leadForm) {
  const phone = leadForm.elements.phone;
  phone.addEventListener('input', () => {
    const count = phone.value.replace(/\D/g, '').length;
    phone.setCustomValidity(count >= 10 && count <= 15 ? '' : 'Informe um telefone com DDD, entre 10 e 15 dígitos.');
  });
  leadForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!leadForm.reportValidity()) return;
    const status = document.querySelector('#lead-status');
    const button = document.querySelector('#lead-submit');
    // Always send the current inputs, never a stale result from a previous calculation.
    if (calculatorDirty && !renderCalculation()) {
      status.textContent = 'Confira os dados do Raio-X antes de enviar seu diagnóstico.';
      return;
    }
    status.textContent = '';
    button.disabled = true;
    button.textContent = 'Enviando seu contato…';
    try {
      const data = new URLSearchParams(new FormData(leadForm));
      const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: data.toString() });
      if (!response.ok) throw new Error('O envio não foi confirmado.');
      window.location.assign('/obrigado.html');
    } catch {
      status.textContent = 'Não foi possível confirmar o envio. Seus dados continuam aqui. Tente novamente ou fale com contato@tangielabs.com.br.';
      status.focus();
      button.disabled = false;
      button.textContent = 'Tentar enviar novamente ↗';
    }
  });
}
