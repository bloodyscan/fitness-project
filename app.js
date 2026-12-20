const form = document.querySelector('#plan-form');
const STORAGE_KEY = 'fitness-project-plan-v1';

function readForm() {
  return {
    goal: document.querySelector('#goal').value,
    level: document.querySelector('#level').value,
    age: document.querySelector('#age').value,
    place: document.querySelector('#place').value,
    weeklyTime: document.querySelector('#weekly-time').value,
    health: document.querySelector('#health').value,
    equipment: [...form.querySelectorAll('[name="equipment"]:checked')].map((input) => input.value),
    days: [...form.querySelectorAll('[name="day"]:checked')].map((input) => input.value)
  };
}

function saveDraft() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(readForm()));
}

function restoreDraft() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;
  try {
    const data = JSON.parse(saved);
    ['goal', 'level', 'age', 'place', 'health'].forEach((id) => {
      if (data[id] !== undefined) document.querySelector(`#${id}`).value = data[id];
    });
    if (data.weeklyTime !== undefined) document.querySelector('#weekly-time').value = data.weeklyTime;
    form.querySelectorAll('[name="equipment"]').forEach((input) => { input.checked = (data.equipment || []).includes(input.value); });
    form.querySelectorAll('[name="day"]').forEach((input) => { input.checked = (data.days || []).includes(input.value); });
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

restoreDraft();
form.addEventListener('input', saveDraft);
form.addEventListener('change', saveDraft);
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.querySelector('[name="day"]:checked')) {
    alert('Выбери хотя бы один день для занятия.');
    return;
  }
  saveDraft();
  window.location.href = 'plan.html';
});
