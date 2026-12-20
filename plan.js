const STORAGE_KEY = 'fitness-project-plan-v1';
const sessions = document.querySelector('#sessions');
const resultNote = document.querySelector('#result-note');
const weekdays = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];

const library = [
  { name: 'Ходьба на месте или прогулка', group: 'cardio', goals: ['general', 'endurance', 'weight', 'health', 'other'], equipment: [], ages: ['any'], detail: 'Иди в темпе, при котором можешь спокойно разговаривать.' },
  { name: 'Прогулка на свежем воздухе', group: 'cardio', goals: ['general', 'endurance', 'weight', 'health', 'other'], equipment: [], places: ['outdoors'], ages: ['any'], detail: 'Выбери ровный и безопасный маршрут. Темп должен оставаться разговорным.' },
  { name: 'Приседание к стулу', group: 'strength', goals: ['general', 'strength', 'weight', 'health', 'other'], equipment: [], ages: ['any'], detail: 'Отводи таз назад и слегка касайся стула. Колени направляй в сторону носков.' },
  { name: 'Отжимание от стены', group: 'strength', goals: ['general', 'strength', 'health', 'other'], equipment: [], ages: ['any'], detail: 'Поставь ладони на стену, держи тело ровно и сгибай руки без рывков.' },
  { name: 'Ягодичный мост', group: 'strength', goals: ['general', 'strength', 'health', 'other'], equipment: ['Коврик'], ages: ['any'], detail: 'Лёжа на спине, согни ноги и плавно подними таз, не прогибая поясницу.' },
  { name: 'Вытяжение руки и ноги на четвереньках', group: 'strength', goals: ['general', 'strength', 'health', 'other'], equipment: ['Коврик'], ages: ['any'], detail: 'На четвереньках плавно вытягивай противоположные руку и ногу, сохраняя равновесие.' },
  { name: 'Тяга эспандера или фитнес-резинки', group: 'strength', goals: ['general', 'strength'], equipment: ['Эспандер', 'Фитнес-резинки'], ages: ['any'], detail: 'Закрепи резинку безопасно и тяни к корпусу без рывка. Не используй повреждённую резинку.' },
  { name: 'Тяга лёгких гантелей', group: 'strength', goals: ['general', 'strength'], equipment: ['Гантели'], ages: ['18-30', '31-45', 'over45'], detail: 'Возьми лёгкий вес, наклонись с ровной спиной и тяни локти назад, сохраняя технику.' },
  { name: 'Подъём на носки у опоры', group: 'strength', goals: ['general', 'strength', 'health', 'other'], equipment: [], ages: ['any'], detail: 'Держась за устойчивую опору, плавно поднимайся на носки и опускайся.' },
  { name: 'Шаги в сторону', group: 'cardio', goals: ['general', 'endurance', 'weight', 'health', 'other'], equipment: [], ages: ['any'], detail: 'Делай шаг в сторону и приставляй вторую ногу. Двигайся спокойно, без прыжков.' },
  { name: 'Шаги на невысокую платформу', group: 'cardio', goals: ['general', 'endurance', 'weight'], equipment: ['Степ-платформа'], ages: ['any'], detail: 'Используй устойчивую невысокую платформу и чередуй ноги. Не торопись.' },
  { name: 'Спокойное вращение педалей', group: 'cardio', goals: ['general', 'endurance', 'weight', 'health'], equipment: ['Велотренажёр'], ages: ['any'], detail: 'Выбери лёгкое сопротивление и ровный темп. Настрой тренажёр по инструкции.' },
  { name: 'Ходьба на дорожке', group: 'cardio', goals: ['general', 'endurance', 'weight', 'health'], equipment: ['Беговая дорожка'], ages: ['any'], detail: 'Начни с небольшой скорости и используй страховочный ключ, если он предусмотрен.' },
  { name: 'Ходьба по залу или лёгкая работа на тренажёре', group: 'cardio', goals: ['general', 'endurance', 'weight', 'health'], equipment: ['Тренажёры'], ages: ['any'], detail: 'Выбери минимальную нагрузку и следуй инструкции на тренажёре.' },
  { name: 'Лёгкие броски медбола в пол', group: 'strength', goals: ['general', 'strength'], equipment: ['Медбол'], ages: ['18-30', '31-45'], detail: 'Возьми лёгкий мяч, убедись, что рядом нет людей и хрупких предметов. Выполняй плавно.' },
  { name: 'Подъём лёгкой гири от высокой опоры', group: 'strength', goals: ['strength'], equipment: ['Гири'], ages: ['18-30', '31-45'], detail: 'Используй лёгкую гирю только при уверенной технике; спина остаётся ровной, движение без рывка.' },
  { name: 'Жим лёгкого грифа от высокой опоры', group: 'strength', goals: ['strength'], equipment: ['Штанга'], ages: ['18-30', '31-45'], detail: 'Выполняй только со взрослым или тренером, лёгким весом и надёжно закреплёнными блинами.' },
  { name: 'Подъём коленей сидя на фитболе', group: 'strength', goals: ['general', 'health'], equipment: ['Фитбол'], ages: ['18-30', '31-45', 'over45'], detail: 'Сядь на мяч у стены или рядом с опорой и поочерёдно слегка поднимай колени.' },
  { name: 'Разгибание руки с лёгкой гантелью сидя', group: 'strength', goals: ['strength'], equipment: ['Скамья', 'Гантели'], ages: ['18-30', '31-45', 'over45'], detail: 'Сядь устойчиво, возьми лёгкий вес и выполняй движение медленно, без боли.' },
  { name: 'Невысокие шаги через скакалку', group: 'cardio', goals: ['endurance', 'weight'], equipment: ['Скакалка'], ages: ['18-30', '31-45'], detail: 'Только на свободной нескользкой поверхности. Начни с коротких интервалов и остановись при дискомфорте.' },
  { name: 'Вис на турнике с опорой', group: 'strength', goals: ['strength'], equipment: ['Турник'], ages: ['18-30', '31-45'], detail: 'Используй только надёжно закреплённый турник и, если нужно, опору ногами. Не раскачивайся.' },
  { name: 'Повороты корпуса сидя без веса', group: 'mobility', goals: ['general', 'health', 'other'], equipment: ['Скамья'], ages: ['any'], detail: 'Сядь устойчиво, мягко поворачивай корпус в обе стороны без рывков и боли.' }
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
  under1: { count: 2, minutes: 20 }, '1-2': { count: 2, minutes: 30 },
  '3-4': { count: 3, minutes: 35 }, over4: { count: 4, minutes: 40 }
};
const labels = {
  goal: { general: 'Улучшить общую форму', strength: 'Развить силу', endurance: 'Развить выносливость', weight: 'Похудеть', health: 'Поддерживать здоровье', other: 'Другое / больше двигаться' },
  level: { beginner: 'Начинающий', sometimes: 'Занимаюсь иногда', regular: 'Занимаюсь регулярно' },
  age: { under18: 'До 18 лет', '18-30': '18–30 лет', '31-45': '31–45 лет', over45: 'Старше 45 лет' },
  place: { home: 'Дома', outdoors: 'На улице', gym: 'В спортивном зале', other: 'В другом месте' },
  equipment: { 'Ничего': 'без специального инвентаря' }
};
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function renderPlan(data) {
  const goal = data.goal || 'general';
  const age = data.age || 'under18';
  const level = data.level || 'beginner';
  const place = data.place || 'home';
  const equipment = (data.equipment || []).filter((item) => item !== 'Ничего');
  const chosenDays = (data.days || []).slice().sort((a, b) => weekdays.indexOf(a) - weekdays.indexOf(b));
  if (data.health !== 'no') {
    sessions.innerHTML = '<article class="session"><h3>Сначала обсуди занятия</h3><p>Ты указал(а), что ограничения есть или ответ пока неясен. Попроси взрослого помочь обсудить безопасную активность со специалистом. Приложение не подбирает упражнения для медицинских случаев.</p></article>';
    resultNote.textContent = 'План упражнений не сформирован по соображениям безопасности. Ответы хранятся только в этом браузере.';
    return;
  }
  if (!chosenDays.length) {
    sessions.innerHTML = '<article class="session"><h3>Выбери дни занятий</h3><p>Вернись к анкете и отметь хотя бы один день.</p></article>';
    resultNote.textContent = 'Для составления расписания нужно выбрать хотя бы один день.';
    return;
  }

  const time = timeRules[data.weeklyTime] || timeRules['1-2'];
  const count = Math.min(chosenDays.length, time.count, level === 'beginner' ? 3 : 4);
  const duration = level === 'beginner' ? Math.min(time.minutes, 25) : time.minutes;
  const days = chosenDays.slice(0, count);
  const reps = level === 'beginner' ? '1 подход по 6–8 повторений или до 30 секунд' : level === 'sometimes' ? '1–2 подхода по 8–10 повторений или до 40 секунд' : '2 подхода по 8–12 повторений или до 45 секунд';
  const available = library.filter((exercise) => {
    const placeOk = !exercise.places || exercise.places.includes(place);
    const ageOk = exercise.ages.includes('any') || exercise.ages.includes(age);
    const gearOk = !exercise.equipment.length || exercise.equipment.some((item) => equipment.includes(item));
    return placeOk && ageOk && gearOk && exercise.goals.includes(goal);
  });
  const summaryEquipment = equipment.length ? equipment.join(', ') : 'без специального инвентаря';
  let html = `<article class="session summary"><h3>Как составлен план</h3><p>Цель: ${esc(labels.goal[goal] || labels.goal.general)}. Возраст: ${esc(labels.age[age] || labels.age.under18)}. Место: ${esc(labels.place[place] || labels.place.home)}. Уровень: ${esc(labels.level[level] || labels.level.beginner)}. Инвентарь: ${esc(summaryEquipment)}. Алгоритм выбрал ${count} занятия примерно по ${duration} минут.</p></article>`;
  days.forEach((day, dayIndex) => {
    const selected = [];
    goalGroups[goal].forEach((group) => {
      const options = available.filter((exercise) => exercise.group === group && !selected.includes(exercise));
      if (options.length && selected.length < 4) selected.push(options[dayIndex % options.length]);
    });
    available.forEach((exercise) => { if (selected.length < 4 && !selected.includes(exercise)) selected.push(exercise); });
    const list = selected.map((exercise) => `<li><strong>${esc(exercise.name)}</strong><br>${esc(exercise.detail)}<br><span>${esc(reps)}</span></li>`).join('');
    html += `<article class="session"><h3>${esc(day)} · ${duration} минут</h3><p>Начни с 5 минут спокойной разминки. Затем выполни упражнения:</p>${list ? `<ol class="exercise-list">${list}</ol>` : '<p>Для этих условий пока не нашлось упражнений. Измени ответы в анкете.</p>'}<p>${age === 'under18' ? 'Работай с собственным весом, без максимальных усилий и соревнования на скорость.' : 'Оставляй запас сил и делай паузы между упражнениями.'} Заверши спокойной ходьбой и лёгкой растяжкой.</p></article>`;
  });
  if (chosenDays.length > count) html += `<article class="session summary"><h3>Дни отдыха</h3><p>${chosenDays.length - count} выбранный день оставлен для отдыха с учётом времени и уровня подготовки.</p></article>`;
  if (goal === 'weight' && age === 'under18') html += '<article class="session summary"><h3>О цели</h3><p>Для подростков этот план предлагает общую двигательную активность, а не ограничения питания или контроль веса. Обсуди вопросы веса и здоровья со взрослым и медицинским специалистом.</p></article>';
  html += '<article class="session summary"><h3>Правила безопасности</h3><p>Это общий учебный план. Двигайся без боли, рывков и максимальных усилий. Если стало плохо или появилась боль, остановись и обратись к взрослому.</p></article>';
  sessions.innerHTML = html;
  resultNote.textContent = `План собран локальным алгоритмом из базы проекта: найдено ${available.length} подходящих упражнений. Ответы не отправляются на сервер.`;
}

try {
  const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  if (data) renderPlan(data);
  else {
    sessions.innerHTML = '<article class="session"><h3>Сначала заполни анкету</h3><p>Ответы ещё не сохранены. Перейди к анкете, выбери параметры и создай план.</p><a class="text-link" href="questionnaire.html">Открыть анкету ↗</a></article>';
    resultNote.textContent = 'План появится после заполнения анкеты.';
  }
} catch {
  sessions.innerHTML = '<article class="session"><h3>Не удалось прочитать ответы</h3><p>Вернись к анкете и создай план ещё раз.</p></article>';
}

document.querySelector('#download-plan').addEventListener('click', () => {
  const text = `Интерактивный фитнес-инструктор — план на неделю\n\n${sessions.innerText}\n\nСоставлено локальным алгоритмом. Это учебный план, а не медицинская рекомендация. При боли или плохом самочувствии остановись и обратись к взрослому.`;
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'plan-trenirovok.txt';
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});
