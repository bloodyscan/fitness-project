const STORAGE_KEY = 'fitness-project-plan-v1';
const sessions = document.querySelector('#sessions');
const resultNote = document.querySelector('#result-note');
const weekdays = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];

const library = [
  { name: 'Быстрая ходьба', group: 'cardio', goals: ['general', 'endurance', 'weight', 'health', 'other'], equipment: [], ages: ['any'], detail: 'Иди энергично, но так, чтобы можно было говорить короткими фразами.' },
  { name: 'Бег трусцой', group: 'cardio', goals: ['general', 'endurance', 'weight'], equipment: [], ages: ['18-30', '31-45'], places: ['outdoors'], detail: 'Выбери ровную поверхность, начни с лёгкого темпа и чередуй бег с ходьбой.' },
  { name: 'Ходьба на беговой дорожке с наклоном', group: 'cardio', goals: ['general', 'endurance', 'weight'], equipment: ['Беговая дорожка'], ages: ['18-30', '31-45', 'over45'], detail: 'Установи небольшой наклон и умеренную скорость. Используй страховочный ключ.' },
  { name: 'Езда на велотренажёре', group: 'cardio', goals: ['general', 'endurance', 'weight', 'health'], equipment: ['Велотренажёр'], ages: ['any'], detail: 'Настрой высоту сиденья, выбери умеренное сопротивление и крути педали ровно.' },
  { name: 'Эллиптический тренажёр', group: 'cardio', goals: ['general', 'endurance', 'weight', 'health'], equipment: ['Тренажёры'], ages: ['any'], detail: 'Начни с умеренного сопротивления и поддерживай ровный темп.' },
  { name: 'Прыжки через скакалку', group: 'cardio', goals: ['endurance', 'weight'], equipment: ['Скакалка'], ages: ['18-30', '31-45'], detail: 'Прыгай невысоко на нескользкой свободной площадке. Начни с коротких интервалов.' },
  { name: 'Шаги на степ-платформу', group: 'cardio', goals: ['general', 'endurance', 'weight'], equipment: ['Степ-платформа'], ages: ['any'], detail: 'Чередуй ноги на устойчивой невысокой платформе, не ускоряйся до потери контроля.' },
  { name: 'Приседания с собственным весом', group: 'strength', goals: ['general', 'strength', 'weight', 'health', 'other'], equipment: [], ages: ['any'], detail: 'Отводи таз назад, сохраняй ровную спину и направляй колени по линии носков.' },
  { name: 'Обратные выпады', group: 'strength', goals: ['general', 'strength', 'weight'], equipment: [], ages: ['any'], progressed: true, detail: 'Шагни назад, опусти колено в комфортной амплитуде и оттолкнись передней ногой.' },
  { name: 'Отжимания от пола', group: 'strength', goals: ['general', 'strength'], equipment: [], ages: ['any'], progressed: true, detail: 'Держи корпус ровно. Если пока трудно, выполняй вариант с колен или от устойчивой опоры.' },
  { name: 'Отжимания от опоры', group: 'strength', goals: ['general', 'strength', 'health', 'other'], equipment: ['Скамья'], ages: ['any'], detail: 'Поставь руки на устойчивую скамью, держи корпус ровно и опускайся под контролем.' },
  { name: 'Ягодичный мост', group: 'strength', goals: ['general', 'strength', 'health', 'other'], equipment: ['Коврик'], ages: ['any'], detail: 'Лёжа на спине, подними таз, сожми ягодицы и опустись, не прогибая поясницу.' },
  { name: 'Ягодичный мост на одной ноге', group: 'strength', goals: ['strength'], equipment: ['Коврик'], ages: ['18-30', '31-45'], detail: 'Поднимай таз, опираясь на одну стопу. Держи таз ровно и чередуй стороны.' },
  { name: 'Планка на предплечьях', group: 'strength', goals: ['general', 'strength', 'health', 'other'], equipment: ['Коврик'], ages: ['any'], detail: 'Удерживай прямую линию корпуса, не задерживай дыхание; прекращай подход до потери положения.' },
  { name: 'Боковая планка', group: 'strength', goals: ['strength', 'general'], equipment: ['Коврик'], ages: ['18-30', '31-45'], progressed: true, detail: 'Опирайся на предплечье и колени или стопы, удерживай корпус ровно и поменяй сторону.' },
  { name: 'Bird-dog (разноимённое вытяжение руки и ноги)', group: 'strength', goals: ['general', 'strength', 'health', 'other'], equipment: ['Коврик'], ages: ['any'], detail: 'На четвереньках вытягивай противоположные руку и ногу, не поворачивая таз.' },
  { name: 'Подъём на носки стоя', group: 'strength', goals: ['general', 'strength', 'health', 'other'], equipment: [], ages: ['any'], detail: 'Поднимайся на носки и опускайся медленно, при необходимости держись за опору.' },
  { name: 'Тяга фитнес-резинки к поясу', group: 'strength', goals: ['general', 'strength'], equipment: ['Эспандер', 'Фитнес-резинки'], ages: ['any'], detail: 'Закрепи резинку на устойчивой опоре, тяни локти назад без рывка.' },
  { name: 'Тяга гантели в наклоне', group: 'strength', goals: ['general', 'strength'], equipment: ['Гантели'], ages: ['18-30', '31-45', 'over45'], progressed: true, detail: 'Возьми умеренный вес, сохрани ровную спину и тяни локоть к тазу.' },
  { name: 'Жим гантелей лёжа', group: 'strength', goals: ['strength', 'general'], equipment: ['Гантели'], ages: ['18-30', '31-45'], progressed: true, detail: 'Используй лёгкие гантели и опускай их под контролем; желательно присутствие страхующего.' },
  { name: 'Румынская тяга с гантелями', group: 'strength', goals: ['strength'], equipment: ['Гантели'], ages: ['18-30', '31-45'], progressed: true, detail: 'С небольшим весом отводи таз назад, держи гантели близко к ногам и спину ровно.' },
  { name: 'Жим от груди в тренажёре', group: 'strength', goals: ['strength', 'general'], equipment: ['Тренажёры'], ages: ['18-30', '31-45', 'over45'], progressed: true, detail: 'Настрой сиденье, начни с лёгкого сопротивления и не блокируй локти.' },
  { name: 'Тяга верхнего блока к груди', group: 'strength', goals: ['strength', 'general'], equipment: ['Тренажёры'], ages: ['18-30', '31-45', 'over45'], progressed: true, detail: 'Тяни рукоять к верхней части груди, не отклоняйся резко назад и не тяни за голову.' },
  { name: 'Горизонтальная тяга блока', group: 'strength', goals: ['strength', 'general'], equipment: ['Тренажёры'], ages: ['18-30', '31-45', 'over45'], progressed: true, detail: 'Сиди устойчиво и тяни рукоять к поясу, сводя лопатки без раскачивания.' },
  { name: 'Приседание «гоблет» с гантелью', group: 'strength', goals: ['strength'], equipment: ['Гантели'], ages: ['18-30', '31-45'], progressed: true, detail: 'Держи лёгкую гантель у груди, приседай в комфортной глубине с ровной спиной.' },
  { name: 'Становая тяга гири с высокой опоры', group: 'strength', goals: ['strength'], equipment: ['Гири'], ages: ['18-30', '31-45'], progressed: true, detail: 'Поставь гирю на устойчивую высокую опору, отводи таз назад и поднимай без рывка.' },
  { name: 'Жим гантелей сидя', group: 'strength', goals: ['strength'], equipment: ['Гантели'], ages: ['18-30', '31-45'], progressed: true, detail: 'С лёгкими гантелями выжимай вверх без прогиба в пояснице; прекрати при дискомфорте.' },
  { name: 'Сгибание рук с гантелями', group: 'strength', goals: ['strength'], equipment: ['Гантели'], ages: ['18-30', '31-45', 'over45'], detail: 'Возьми умеренный вес и сгибай руки без раскачивания корпуса.' },
  { name: 'Разгибание рук на верхнем блоке', group: 'strength', goals: ['strength'], equipment: ['Тренажёры'], ages: ['18-30', '31-45', 'over45'], detail: 'Прижми локти к корпусу и разгибай руки с лёгким сопротивлением.' },
  { name: 'Шаги в сторону с фитнес-резинкой', group: 'strength', goals: ['general', 'strength'], equipment: ['Фитнес-резинки'], ages: ['any'], detail: 'Поставь резинку выше колен, слегка согни ноги и делай контролируемые боковые шаги.' },
  { name: 'Подъём коленей сидя на фитболе', group: 'strength', goals: ['general', 'health'], equipment: ['Фитбол'], ages: ['18-30', '31-45', 'over45'], detail: 'Сядь у стены или рядом с опорой и поочерёдно поднимай колени.' },
  { name: 'Бросок медбола от груди', group: 'strength', goals: ['strength'], equipment: ['Медбол'], ages: ['18-30', '31-45'], detail: 'Используй лёгкий мяч, свободную стену и контролируемое усилие.' },
  { name: 'Подтягивания с опорой ногами', group: 'strength', goals: ['strength'], equipment: ['Турник'], ages: ['18-30', '31-45'], detail: 'Используй устойчивую опору ногами и надёжно закреплённый турник, без раскачивания.' },
  { name: 'Шаги на степ-платформу с отягощением', group: 'strength', goals: ['strength'], equipment: ['Степ-платформа'], ages: ['18-30', '31-45'], progressed: true, detail: 'Начни без веса; при уверенном равновесии можно взять лёгкие гантели.' }
];

const goalGroups = {
  general: ['strength', 'cardio', 'strength', 'strength', 'cardio', 'strength'],
  strength: ['strength', 'strength', 'strength', 'cardio', 'strength', 'strength'],
  endurance: ['cardio', 'cardio', 'strength', 'cardio', 'cardio', 'strength'],
  weight: ['cardio', 'strength', 'cardio', 'strength', 'cardio', 'cardio'],
  health: ['strength', 'cardio', 'strength', 'cardio', 'strength'],
  other: ['cardio', 'strength', 'cardio', 'strength', 'strength']
};
const timeRules = {
  under1: { count: 2, minutes: 25 }, '1-2': { count: 2, minutes: 40 },
  '3-4': { count: 3, minutes: 50 }, over4: { count: 4, minutes: 60 }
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
  const durationLimit = level === 'beginner' ? Math.min(time.minutes, 35) : level === 'sometimes' ? Math.max(25, time.minutes - 5) : time.minutes;
  const duration = age === 'under18' ? Math.min(durationLimit, 50) : durationLimit;
  const days = chosenDays.slice(0, count);
  const exerciseCount = age === 'under18' ? (level === 'beginner' ? 4 : 5) : (level === 'beginner' ? 4 : level === 'sometimes' ? 5 : 6);
  const reps = level === 'beginner' ? '2 подхода по 8–10 повторений или 20–30 секунд' : level === 'sometimes' ? '2 подхода по 10–12 повторений или 30–40 секунд' : age === 'under18' ? '2 подхода по 10–12 повторений или 30–40 секунд' : '3 подхода по 8–12 повторений или 30–45 секунд';
  const cardioDose = level === 'beginner' ? '2 интервала по 3 минуты в умеренном темпе' : level === 'sometimes' ? '3 интервала по 4 минуты в умеренно бодром темпе' : '3 интервала по 5 минут в бодром, но контролируемом темпе';
  const available = library.filter((exercise) => {
    const placeOk = !exercise.places || exercise.places.includes(place);
    const ageOk = exercise.ages.includes('any') || exercise.ages.includes(age);
    const gearOk = !exercise.equipment.length || exercise.equipment.some((item) => equipment.includes(item));
    return placeOk && ageOk && gearOk && exercise.goals.includes(goal);
  });
  const summaryEquipment = equipment.length ? equipment.join(', ') : 'без специального инвентаря';
  let html = `<article class="session summary plan-guide"><h3>Как составлен план</h3><p>Цель: ${esc(labels.goal[goal] || labels.goal.general)}. Возраст: ${esc(labels.age[age] || labels.age.under18)}. Место: ${esc(labels.place[place] || labels.place.home)}. Уровень: ${esc(labels.level[level] || labels.level.beginner)}. Инвентарь: ${esc(summaryEquipment)}. Алгоритм выбрал ${count} занятия примерно по ${duration} минут.</p></article>`;
  html += '<article class="session summary safety-guide"><h3>Правила безопасности</h3><p>Двигайся без боли и рывков, оставляй запас сил. При боли или плохом самочувствии остановись и обратись к взрослому.</p></article>';
  days.forEach((day, dayIndex) => {
    const selected = [];
    goalGroups[goal].forEach((group) => {
      const options = available.filter((exercise) => exercise.group === group && !selected.includes(exercise));
      if (level === 'regular') options.sort((a, b) => Number(Boolean(b.progressed)) - Number(Boolean(a.progressed)));
      if (options.length && selected.length < exerciseCount) selected.push(options[dayIndex % options.length]);
    });
    available.forEach((exercise) => { if (selected.length < exerciseCount && !selected.includes(exercise)) selected.push(exercise); });
    const list = selected.map((exercise) => `<li><strong>${esc(exercise.name)}</strong><br>${esc(exercise.detail)}<br><span>${esc(exercise.group === 'cardio' ? cardioDose : `${reps} · отдых 60–90 секунд`)}</span></li>`).join('');
    const effort = age === 'under18'
      ? 'Выбирай варианты с собственным весом и прекращай подход до потери техники.'
      : level === 'regular'
        ? 'Выбирай сопротивление, при котором последние повторения требуют усилия, но выполняются с устойчивой техникой.'
        : 'Оставляй запас сил и делай паузы между упражнениями.';
    html += `<article class="session"><h3>${esc(day)} · ${duration} минут</h3><p>Начни с 7 минут динамической разминки. Затем выполни упражнения:</p>${list ? `<ol class="exercise-list">${list}</ol>` : '<p>Для этих условий пока не нашлось упражнений. Измени ответы в анкете.</p>'}<p>${effort} Заверши 5 минутами спокойной ходьбы и лёгкой растяжки.</p></article>`;
  });
  if (chosenDays.length > count) html += `<article class="session summary"><h3>Дни отдыха</h3><p>${chosenDays.length - count} выбранный день оставлен для отдыха с учётом времени и уровня подготовки.</p></article>`;
  if (goal === 'weight' && age === 'under18') html += '<article class="session summary"><h3>О цели</h3><p>Для подростков этот план предлагает общую двигательную активность, а не ограничения питания или контроль веса. Обсуди вопросы веса и здоровья со взрослым и медицинским специалистом.</p></article>';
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
  const text = `Интерактивный фитнес-инструктор — план на неделю\n\n${sessions.innerText}\n\nСоставлено локальным алгоритмом. Это учебный план, а не медицинская рекомендация.`;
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
