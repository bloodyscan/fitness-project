const form = document.querySelector('#plan-form');
const result = document.querySelector('#result');
const sessions = document.querySelector('#sessions');

// Небольшая встроенная база: упражнения с короткими пояснениями и условиями.
// Все тексты и правила находятся в проекте и работают без сети и внешнего ИИ.
const exerciseLibrary = [
  { id: 'walk', name: 'Ходьба на месте или прогулка', group: 'cardio', goals: ['general', 'endurance', 'weight', 'health', 'other'], places: ['any'], equipment: [], ages: ['any'], detail: 'Иди в темпе, при котором можешь спокойно разговаривать.' },
  { id: 'chair-squat', name: 'Приседание к стулу', group: 'strength', goals: ['general', 'strength', 'weight', 'health', 'other'], places: ['any'], equipment: [], ages: ['any'], detail: 'Отводи таз назад и слегка касайся стула. Колени направляй в сторону носков.' },
  { id: 'wall-pushup', name: 'Отжимание от стены', group: 'strength', goals: ['general', 'strength', 'health', 'other'], places: ['any'], equipment: [], ages: ['any'], detail: 'Поставь ладони на стену, держи тело ровно и сгибай руки без рывков.' },
  { id: 'bridge', name: 'Ягодичный мост', group: 'strength', goals: ['general', 'strength', 'health', 'other'], places: ['any'], equipment: ['Коврик'], ages: ['any'], detail: 'Лёжа на спине, согни ноги и плавно подними таз, не прогибая поясницу.' },
  { id: 'bird-dog', name: 'Вытяжение руки и ноги на четвереньках', group: 'strength', goals: ['general', 'strength', 'health', 'other'], places: ['any'], equipment: ['Коврик'], ages: ['any'], detail: 'На четвереньках плавно вытягивай противоположные руку и ногу, сохраняя равновесие.' },
  { id: 'band-row', name: 'Тяга эспандера сидя', group: 'strength', goals: ['general', 'strength'], places: ['any'], equipment: ['Эспандер'], ages: ['any'], detail: 'Закрепи эспандер безопасно, тяни к корпусу без рывка. Не используй повреждённый эспандер.' },
  { id: 'dumbbell-row', name: 'Тяга лёгких гантелей', group: 'strength', goals: ['general', 'strength'], places: ['any'], equipment: ['Гантели'], ages: ['18-30', '31-45', 'over45'], detail: 'Возьми лёгкий вес, наклонись с ровной спиной и тяни локти назад. Остановись, если трудно сохранять технику.' },
  { id: 'step-touch', name: 'Шаги в сторону', group: 'cardio', goals: ['general', 'endurance', 'weight', 'health', 'other'], places: ['any'], equipment: [], ages: ['any'], detail: 'Делай шаг в сторону и приставляй вторую ногу. Двигайся спокойно, без прыжков.' },
  { id: 'calf-raise', name: 'Подъём на носки у опоры', group: 'strength', goals: ['general', 'strength', 'health', 'other'], places: ['any'], equipment: [], ages: ['any'], detail: 'Держась за устойчивую опору, плавно поднимайся на носки и опускайся.' },
  { id: 'dead-bug', name: 'Попеременное опускание руки и ноги', group: 'strength', goals: ['general', 'strength'], places: ['any'], equipment: ['Коврик'], ages: ['18-30', '31-45', 'over45'], detail: 'Лёжа на спине, по очереди опускай противоположные руку и ногу в комфортной амплитуде.' },
  { id: 'outdoor-walk', name: 'Прогулка на свежем воздухе', group: 'cardio', goals: ['general', 'endurance', 'weight', 'health', 'other'], places: ['outdoors'], equipment: [], ages: ['any'], detail: 'Выбери ровный и безопасный маршрут. Темп должен оставаться разговорным.' },
  { id: 'bar-hang', name: 'Вис на турнике с опорой', group: 'strength', goals: ['strength'], places: ['any'], equipment: ['Турник'], ages: ['18-30', '31-45'], detail: 'Используй только надёжно закреплённый турник и, если нужно, опору ногами. Не раскачивайся.' }
];

const goalGroups = {
  general: ['strength', 'cardio', 'strength', 'mobility'],
  strength: ['strength', 'strength', 'cardio', 'strength'],
  endurance: ['cardio', 'cardio', 'strength', 'cardio'],
  weight: ['cardio', 'strength', 'cardio', 'mobility'],
  health: ['mobility', 'strength', 'cardio', 'mobility'],
  other: ['cardio', 'strength', 'mobility', 'cardio']
};

const timeRules = {
  under1: { count: 2, minutes: 20 },
  '1-2': { count: 2, minutes: 30 },
  '3-4': { count: 3, minutes: 35 },
  over4: { count: 4, minutes: 40 }
};

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

function eligibleExercises(goal, place, equipment, age) {
  return exerciseLibrary.filter((exercise) => {
    const matchesPlace = exercise.places.includes('any') || exercise.places.includes(place);
    const matchesEquipment = !exercise.equipment.length || exercise.equipment.some((item) => equipment.includes(item));
    const matchesAge = exercise.ages.includes('any') || exercise.ages.includes(age);
    return matchesPlace && matchesEquipment && matchesAge && exercise.goals.includes(goal);
  });
}

function makeWorkout(goal, place, equipment, age, level, minutes, sessionIndex) {
  const available = eligibleExercises(goal, place, equipment, age);
  const desiredGroups = goalGroups[goal];
  const selected = [];

  desiredGroups.forEach((group) => {
    if (selected.length >= 4) return;
    const options = available.filter((exercise) => exercise.group === group && !selected.includes(exercise));
    if (options.length) selected.push(options[sessionIndex % options.length]);
  });
  available.filter((exercise) => !selected.includes(exercise)).forEach((exercise) => {
    if (selected.length < 4) selected.push(exercise);
  });

  const reps = level === 'beginner' ? '1 подход по 6–8 повторений или до 30 секунд' :
    level === 'sometimes' ? '1–2 подхода по 8–10 повторений или до 40 секунд' :
      '2 подхода по 8–12 повторений или до 45 секунд';
  const pace = age === 'under18'
    ? 'Работай с собственным весом, без максимальных усилий и соревнования на скорость.'
    : 'Оставляй запас сил и делай паузы между упражнениями.';

  return { selected, reps, pace, minutes };
}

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

  const age = document.querySelector('#age').value;
  const place = document.querySelector('#place').value;
  const placeLabel = document.querySelector('#place').selectedOptions[0].textContent;
  const weeklyTime = document.querySelector('#weekly-time').value;
  const timeRule = timeRules[weeklyTime];
  const selectedEquipment = [...form.querySelectorAll('[name="equipment"]:checked')].map((input) => input.value);
  const equipment = selectedEquipment.filter((item) => item !== 'Ничего');
  const otherEquipment = document.querySelector('#other-equipment').value.trim();
  if (otherEquipment && selectedEquipment.includes('Другое')) equipment.push('Другое: ' + otherEquipment);
  const equipmentLabel = equipment.length ? equipment.join(', ') : 'без специального инвентаря';
  const sessionCount = Math.min(chosenDays.length, timeRule.count, level === 'beginner' ? 3 : 4);
  const plannedDays = chosenDays.slice(0, sessionCount);
  const available = eligibleExercises(goal, place, equipment, age);
  const duration = level === 'beginner' ? Math.min(timeRule.minutes, 25) : timeRule.minutes;

  const summary = `<article class="session summary"><h3>Как составлен план</h3><p>Цель: ${escapeHtml(document.querySelector('#goal').selectedOptions[0].textContent)}. Место: ${escapeHtml(placeLabel)}. Уровень: ${escapeHtml(document.querySelector('#level').selectedOptions[0].textContent)}. Инвентарь: ${escapeHtml(equipmentLabel)}. Алгоритм выбрал ${sessionCount} занятия примерно по ${duration} минут из доступного времени.</p></article>`;
  const cards = plannedDays.map((day, index) => {
    const workout = makeWorkout(goal, place, equipment, age, level, duration, index);
    if (!workout.selected.length) {
      return `<article class="session"><h3>${escapeHtml(day)}</h3><p>В базе пока нет подходящих упражнений для такого сочетания условий. Попробуй выбрать другое место, цель или доступный инвентарь.</p></article>`;
    }
    const list = workout.selected.map((exercise) => `<li><strong>${escapeHtml(exercise.name)}</strong><br>${escapeHtml(exercise.detail)}<br><span>${escapeHtml(workout.reps)}</span></li>`).join('');
    return `<article class="session"><h3>${escapeHtml(day)} · ${duration} минут</h3><p>Начни с 5 минут спокойной разминки. Затем выполни упражнения:</p><ol class="exercise-list">${list}</ol><p>${escapeHtml(workout.pace)} Заверши спокойной ходьбой и лёгкой растяжкой.</p></article>`;
  }).join('');
  const omitted = chosenDays.length - plannedDays.length;
  const rest = omitted ? `<article class="session summary"><h3>Остальные выбранные дни</h3><p>${omitted} день(дней) оставлены для отдыха: расчёт учитывает твой недельный лимит времени и рекомендуемое число занятий для выбранного уровня.</p></article>` : '';
  const weightNote = goal === 'weight' && age === 'under18' ? '<article class="session summary"><h3>О цели</h3><p>Для подростков этот план предлагает общую двигательную активность, а не ограничения питания или контроль веса. Обсуди вопросы веса и здоровья со взрослым и медицинским специалистом.</p></article>' : '';

  sessions.innerHTML = summary + cards + rest + weightNote + `<article class="session summary"><h3>Правила безопасности</h3><p>Это общий учебный план. Двигайся без боли, рывков и максимальных усилий. Если стало плохо или появилась боль, остановись и обратись к взрослому.</p></article>`;
  result.querySelector('.result-note').textContent = `План собран локальным алгоритмом из базы проекта: ${available.length} подходящих упражнений найдено по твоим ответам. Никакие данные не отправляются на сервер.`;
  result.querySelector('.demo-tag').textContent = 'ЛОКАЛЬНЫЙ АЛГОРИТМ';
  result.hidden = false;
  result.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.querySelector('#reset').addEventListener('click', () => {
  result.hidden = true;
  document.querySelector('#planner').scrollIntoView({ behavior: 'smooth' });
});
