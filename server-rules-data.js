/**
 * Тексты правил сервера — по структуре и формулировкам со скриншотов (дословно, с акцентами через классы).
 */
export const SERVER_RULES_INTRO =
  'Здесь описаны все основные правила. Все дополнительные правила можно найти в Discord канале сервера.';

export const SERVER_RULES = [
  {
    id: '1',
    toc: '1. Мудачество',
    title: '1. Мудачество',
    intro:
      'Умышленная порча игрового процесса Данное правило регулирует следующие понятия:',
    body: `<ul class="rules-detail-list">
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> <strong>Гриф в любом проявлении.</strong> Начиная от изоляции персонажа, <span class="rules-accent rules-accent--red">убийства</span> без причины заканчивая <span class="rules-accent rules-accent--yellow">подрывом лимиток</span> аналогично без причины.</li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> <strong>Набегаторство.</strong></li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> Игнорирование указаний <span class="rules-accent rules-accent--green">администрации</span>.</li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> Некоторые <strong>случаи не покрываемые правилами</strong> или просто достаточно мудаческие действия.</li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> Разновидности игры на победку (<strong>ПГ/повергейминг</strong>).</li>
</ul>`,
  },
  {
    id: '2',
    toc: '2. Выход из роли',
    title: '2. Выход из роли',
    intro:
      'Действия выходящие за рамки логики присущей той или иной роли. Данное правило запрещает следующие действия:',
    body: `<ul class="rules-detail-list">
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> Игнорирование <strong>базовых</strong> обязанностей роли.</li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> <span class="rules-accent rules-accent--red">Неприемлемое поведение</span> для занимаемой должности.</li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> Беспричинное <strong>неподчинение</strong> командному составу со стороны сотрудников станции.</li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> <span class="rules-accent rules-accent--red">Ступид анонсы</span> Относится к командованию и всем ВрИО.</li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> <strong>Валидхант</strong> Охота на антагонистов не являясь сотрудником СБ.</li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> Выполнение <span class="rules-accent rules-accent--red">Чужой работы</span> без причины.</li>
</ul>`,
  },
  {
    id: '3',
    toc: '3. Нарушение игровой атмосферы',
    title: '3. Нарушение игровой атмосферы',
    intro:
      'Отход от отыгрыша, нарушающий общую атмосферу и концепцию игры. Данное правило запрещает следующие действия:',
    body: `<ul class="rules-detail-list">
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> Уход от <strong>ролевого взаимодействия</strong>. <em>Самоубийство во время ареста, лив во время важных моментов и тому подобное.</em></li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> <strong>Брейнрот</strong>. <em>Неуместные мемы в IC и всякая чушь.</em> <strong>ПРЯМ КАК В САРАТОВЕ.</strong></li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> <strong class="rules-accent rules-accent--red">Безграмотность.</strong></li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> <strong>Ступиднейм</strong>. <em>Пишите себе нормальные имена, без всяких там титулов и сокращений, по правилам выбранной расы.</em></li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> <strong>Некорректное описание персонажа</strong>. Описание вашего персонажа это то, что можно визуально увидеть при беглом осмотре вашего персонажа не более. <strong>Никаких предысторий и квентов в внешнем описании.</strong></li>
</ul>`,
  },
  {
    id: '4',
    toc: '4. Нечестная игра',
    title: '4. Нечестная игра',
    intro:
      'Вы вообще-то не супер герой, а обычный представитель вашей расы. Данное правило запрещает следующие действия:',
    body: `<ul class="rules-detail-list">
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> Намеренное использование <strong>багов/недоработок игры</strong>.</li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> Использование <span class="rules-accent rules-accent--darkred">читов</span> и стороннего софта.</li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> Использование <strong>мета-информации</strong> из сторонних источников <em>Включая OOC и LOOC..</em></li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> <strong>Мультиаккаунты.</strong></li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> <strong>Кража персонажей..</strong> <em>Копирование имени, внешности и тп. без ведома владельца.</em></li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> <strong>Манчкинизм.</strong> <em>Ассистент может ходить по техам с полным набором инструментов в рюкзаке, но это не значит, что он должен это делать без веской причины.</em></li>
</ul>`,
  },
  {
    id: '5',
    toc: '5. Ответственная игра за антагониста',
    title: '5. Ответственная игра за антагониста',
    intro:
      'Антагонисты в первую очередь должны привносить что-то интересное в раунд и собственно двигать сам раунд. Данное правило запрещает следующие действия:',
    body: `<ul class="rules-detail-list">
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> <strong><span class="rules-accent rules-accent--red">РЕЗНЯ</span></strong> на эвакуационном шаттле. <strong><span class="rules-accent rules-accent--purple">Исключение</span></strong>: Вы являетесь антагонистом <strong><span class="rules-accent rules-accent--red">Красного уровня</span></strong> угрозы.</li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> <strong>Выполнение целей на шаттле эвакуации</strong> не касается ядерных оперативников и агентов с целью на угон шаттла а так же симпл мобов.</li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> <strong>Чрезмерно</strong> открытая игра на антагонистах <strong><span class="rules-accent rules-accent--blue">Синего уровня</span></strong> угрозы/минорных.</li>
  <li class="rules-detail-item"><span class="rules-chev" aria-hidden="true">&gt;</span> <strong><span class="rules-accent rules-accent--red">Крупные саботажи</span></strong> на антагонистах <strong><span class="rules-accent rules-accent--blue">Синего уровня</span></strong> угрозы. Какой-нибудь король крыс не должен саботировать ДАМ...</li>
</ul>`,
  },
  {
    id: '6',
    toc: '6. ERP',
    title: '6. ERP',
    intro: '',
    body: `<div class="rules-erp-block">
  <p class="rules-strike rules-strike--red">ERP ЗАПРЕЩЕНО.</p>
  <p class="rules-strike rules-strike--red">&gt; ERP РАЗРЕШЕНО.</p>
  <p class="rules-detail-lead"><em>Всё что серьёзнее обнимашек и поцелуев в щеку касается этого правила.</em></p>
  <p class="rules-detail-lead"><em>запрещена зоофилия, некрофилия и публичные ЕРП действия.</em></p>
</div>`,
  },
];
