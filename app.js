const steps = Array.from(document.querySelectorAll('.step-screen'));
const progressItems = Array.from(document.querySelectorAll('.progress-item'));
const brandCards = Array.from(document.querySelectorAll('.brand-card'));
let currentStep = 1;
let selectedBrand = null;

const codeInput = document.getElementById('codeInput');
const nextToBrand = document.getElementById('nextToBrand');
const backToCode = document.getElementById('backToCode');
const nextToDetails = document.getElementById('nextToDetails');
const backToBrand = document.getElementById('backToBrand');
const nextToVoucher = document.getElementById('nextToVoucher');
const backToDetails = document.getElementById('backToDetails');
const finishButton = document.getElementById('finishButton');
const restartButton = document.getElementById('restartButton');
const selectedBrandEl = document.getElementById('selectedBrand');
const displayCodeEl = document.getElementById('displayCode');
const displayNameEl = document.getElementById('displayName');
const nameInput = document.getElementById('nameInput');

function updateProgress() {
  progressItems.forEach((item, index) => {
    item.classList.toggle('active', index === currentStep - 1);
  });
}

function showStep(step) {
  steps.forEach(section => {
    section.classList.toggle('hidden', Number(section.dataset.step) !== step);
  });
  currentStep = step;
  updateProgress();
}

function validateBrandSelection() {
  nextToDetails.disabled = !selectedBrand;
}

brandCards.forEach(card => {
  card.addEventListener('click', () => {
    selectedBrand = card.dataset.brand;
    brandCards.forEach(item => item.classList.toggle('selected', item === card));
    validateBrandSelection();
  });
});

nextToBrand.addEventListener('click', () => {
  if (!codeInput.value.trim()) {
    codeInput.focus();
    return;
  }
  showStep(2);
});

backToCode.addEventListener('click', () => showStep(1));
nextToDetails.addEventListener('click', () => showStep(3));
backToBrand.addEventListener('click', () => showStep(2));
nextToVoucher.addEventListener('click', () => {
  if (!nameInput.value.trim()) {
    nameInput.focus();
    return;
  }
  selectedBrandEl.textContent = selectedBrand || 'Aurora';
  displayCodeEl.textContent = codeInput.value.trim() || 'CRE2026-REWARDS';
  displayNameEl.textContent = nameInput.value.trim();
  showStep(4);
});
backToDetails.addEventListener('click', () => showStep(3));
finishButton.addEventListener('click', () => showStep(5));
restartButton.addEventListener('click', () => {
  codeInput.value = '';
  nameInput.value = '';
  selectedBrand = null;
  brandCards.forEach(card => card.classList.remove('selected'));
  nextToDetails.disabled = true;
  showStep(1);
});

showStep(1);
validateBrandSelection();
