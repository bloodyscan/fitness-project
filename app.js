const form = document.querySelector('#plan-form');
const result = document.querySelector('#result');
const sessions = document.querySelector('#sessions');
const exerciseSets = {
  general: ['Ходьба на месте и спокойные приседания к стулу', 'Упражнения на коврике в комфортном темпе и спокойная ходьба'],
  endurance: ['Разминка, затем ходьба в бодром, но разговорном темпе', 'Чередование спокойной и чуть более быстрой ходьбы'],
  strength: ['Неглубокие приседания к стулу и отжимания от стены', 'Ягодичный мост и отжимания от стены в удобном темпе'],
  weight: ['Спокойная ходьба в комфортном темпе', 'Лёгкая круговая активность с паузами по самочувствию'],
  health: ['Спокойная ходьба и мягкая разминка', 'Доступные упражнения на общую подвижность'],
  other: ['Ходьба на месте и спокойные приседания к стулу', 'Упражнения на коврике в комфортном темпе и спокойная ходьба']
};
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const chosenDays = [...form.querySelectorAll('[name="day"]:checked')].map((input) => input.value);
  if (!chosenDays.length) {
    alert('Выбери хотя бы один день для занятия.');
    return;
  }
  const goal = document.querySelector('#goal').value;
  const level = document.querySelector('#level').value;
  const health = document.querySelector('#health').value;
  if (health !== 'no') {
    sessions.innerHTML = '<article class="session"><h3>Сначала обсуди занятия</h3><p>Ты указал(а), что ограничения есть или ответ пока неясен. Попроси взрослого помочь обсудить безопасную активность со специалистом. Приложение не подбирает упражнения для медицинских случаев.</p></article>';
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const weeklyTime = document.querySelector('#weekly-time').selectedOptions[0].textContent;
  const place = document.querySelector('#place').selectedOptions[0].textContent.toLowerCase();
  const age = document.querySelector('#age').selectedOptions[0].textContent;
  const selectedEquipment = [...form.querySelectorAll('[name="equipment"]:checked')].map((input) => input.value);
  const otherEquipment = document.querySelector('#other-equipment').value.trim();
  if (otherEquipment && !selectedEquipment.includes('Другое')) selectedEquipment.push('Другое: ' + otherEquipment);
  const equipment = selectedEquipment.length ? selectedEquipment.join(', ') : 'инвентарь не указан';
  const difficulty = level === 'beginner' ? 'Начни в лёгком темпе, оставляя силы в запасе.' : 'Выбирай комфортный темп и делай паузы по самочувствию.';
  const ideas = exerciseSets[goal];
  sessions.innerHTML = `<article class="session summary"><h3>Твои условия</h3><p>Возрастная группа: ${age}. Место: ${place}. Готовность: ${weeklyTime} в неделю. Оборудование: ${equipment}.</p></article>` + chosenDays.map((day, index) => `<article class="session"><h3>${day}</h3><p>${ideas[index % ideas.length]}. ${difficulty} Упражнения и пояснения в этой версии демонстрационные.</p></article>`).join('');
  result.hidden = false;
  result.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.querySelector('#reset').addEventListener('click', () => {
  result.hidden = true;
  document.querySelector('#planner').scrollIntoView({ behavior: 'smooth' });
});
