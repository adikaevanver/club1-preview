/* =====================================================================
   CLUB №1 — events.js · ДАННЫЕ АФИШИ
   ---------------------------------------------------------------------
   Источник: операционная таблица маркетинга (лист «Все мероприятия»,
   пересборка 2026-07-26 со страниц живого сайта: даты, времена и виджет-ссылки сняты с кнопок покупки; афиши — артворк событийных страниц) + афиши дизайна с Яндекс.Диска. Времена указаны
   только там, где они подтверждены первоисточником (напечатаны на афише,
   стоят в таблице или в разметке живого сайта); у остальных событий
   time:null — карточка показывает только дату.

   Поля:
     date   ISO-дата события
     time   'HH:MM' | null (не подтверждено)
     title  имя артиста / название шоу (заголовок карточки)
     kind   подпись жанра на CSS-постере (когда нет настоящей афиши)
     format ключ из CLUB1_FORMATS
     poster путь к настоящей афише 1080×1350 (4:5, родной размер карточки;
            старые квадраты 1:1 живут под размытой подложкой) | null → CSS-постер
     photo  фото артиста для CSS-постера | null
     tone   цветовой вариант CSS-постера (cyan/gold/mag/pur/green/sky/mono)
     page   внутренняя страница превью («Подробнее»)
     buy    ПРЯМАЯ виджет-ссылка покупки (intickets/Я.Билеты) | null
     wide   панорама хиро-слайдера 2880×720 (4:1, окно слайдера с правки
            19.08; на телефоне показывается её центральная полоса) | null.
            Старые 12:5 (1920×800) и 16:9 (1680×945) в этом поле — переходные,
            вписываются в окно с размытыми полями
     wideFocus горизонтальная точка кадрирования панорамы на телефоне
            ('42%'); по умолчанию центр. Полоса 180 px показывает ~54 %
            ширины 4:1, и если заголовок ушёл влево от центра, фокус
            сдвигают к нему, чтобы в кадре были и надпись, и лицо
     wide169 переходный арт 16:9 для событий, на которые панорамы ещё нет:
            слайдер показывает его целиком, а не кропает в 12:5. Ставится
            вместе с wide:null; уходит, когда Максим пришлёт панораму
     age    возрастная маркировка | null (не подтверждена)
   ===================================================================== */
/* Партнёрские баннеры хиро-слайдера (Саша 28.08, мокап «Билеты на Яндекс
   Афише»). Это не события: без даты, без карточки в афише, без плашек,
   18+ и кнопок на слайде — весь слайд ведёт по href в новой вкладке. Идут
   перед событиями в порядке массива.
     title  подпись слайда для скринридера
     wide   панорама 4:1 (2880×720) + -540/-640, как у событий
     poster афиша 4:5 (1080×1350) + -540/-640 — слайд на телефоне; там же
            под ней одна кнопка «Купить билеты» по тому же href
     href   куда ведёт слайд (внешний адрес — в новой вкладке, свой — в этой)
     buy    куда ведёт кнопка «Купить билеты» на телефоне | нет — туда же, что href
     until  последний день показа (ISO) | null — бессрочно */
window.CLUB1_BANNERS = [
  /* 01.09: слайд ведёт на НАШУ страницу мюзикла, а не на Яндекс.Афишу, и
     показывает панораму Максима 2880×720 вместо прежнего мокапа, собранного
     из обложки Афиши. Живёт до последнего спектакля проката (29.11; до 19.10 было 30.10). Сами
     сеансы заведены событиями ниже с wide:null — слайдер держит баннер, и
     дубля «баннер + карточка шоу» в нём не возникает.
     10.09: арт v2 от дизайнера мюзикла (папка «Ресайз» на Диске: фирменный
     макет ПРЕМЬЕРА / Новый Арбат · Метелица, без даты) — файлы под новым
     именем molchat-v2-*, чтобы браузеры не держали прежний арт 30 дней
     из кэша картинок; старые molchat-45/-wide41 сняты.
     24.10: v3 — те же макеты с надписью «ГАСТРОШОУ» вместо «ГАСТРОШОУ»
     (команда шоу 23.10: «у нас гастрошоу»; новые макеты Дарьи Болженко — только
     1:1, 9:16 и 16:9, поэтому в 4:5 и 4:1 дизайнера заменена одна строка
     надписи, взятая из новых мастеров). v2 сняты. */
  {title:'О чём молчат женщины — гастрошоу в Метелице',
   wide:'assets/posters/molchat-v3-wide41.jpg', poster:'assets/posters/molchat-v3-45.jpg',
   href:'afisha', buy:'afisha#dates', until:'2026-11-29'}
];

/* Шоу, которые в сплошной ленте афиши идут ОДНОЙ карточкой «Все даты» (письмо
   Кузнецова 16.10: «в афише 10 одинаковых карточек мюзикла сворачиваем в одну»).
   Значение — поле page события. Выбор дня в рейке, пресет или поиск показывают
   сеансы такого шоу обычными карточками. */
window.CLUB1_FOLD = ['afisha'];

/* Единый словарь категорий (правки 24.07): без повторов, партнёрские и
   разовые форматы живут в «Других шоу» (до правок Фигмы 31.07 —
   «Спецпроекты»: слово гостю непонятно, замену дал Сергей). «Сольные
   концерты» — выбранный вариант переименования «Сольников» (второй
   кандидат был «Сольные стендапы»); название используется
   последовательно на всём сайте. */
/* 01.11 Ал: везде «гастрошоу» вместо «гастрошоу» (в живом events.js поменять так же при выкладке) */
window.CLUB1_FORMATS = {
  solniki:   'Сольные концерты',
  ok:        'Stand Up от опытных комиков',
  gorod:     'Stand Up в большом городе',
  pereigraem:'Давай переиграем',
  community: 'Комьюнити',
  burlesque: 'Burlesque & Stand Up',
  black:     'Вечер чёрного стендапа',
  krashi:    'Концерты',
  special:   'Другие шоу',
  /* женский стендап — фильтр появится в афише сам, как только у события
     будет format:'zhensky' (решение о формате «Подруги» за арт-отделом) */
  zhensky:   'Женский стендап',
  /* «О чём молчат женщины» — премьера площадки, не стендап: свой фильтр,
     чтобы не смешивать с комедийной афишей клуба. Ключ остался musical,
     подпись с 24.10 «Гастрошоу» — так шоу называет его команда */
  musical:   'Гастрошоу'
};

/* Бегущая строка для сообщений об отмене или переносе (правки 24.07):
   enabled:true + text — полоска появляется над шапкой на всех страницах,
   где есть [data-ticker]. Выключена по умолчанию. */
window.CLUB1_TICKER = { enabled:false, text:'' };

window.CLUB1_EVENTS = [
  {date:'2026-07-26', time:'16:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:590,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MzUwMDh8NjY2NTc3fDEyMzY1MzczfDE3ODUwNzA4MDAwMDA=?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-07-26', time:'18:30', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73521911/#abiframe', age:'18+'},
  {date:'2026-07-26', time:'21:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:590,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MzUwMDh8NjY2NTc3fDEyMzY1MzczfDE3ODUwODg4MDAwMDA=?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-07-30', time:'19:00', title:'Эйчар стендап', kind:'Шоу', format:'special', priceFrom:2500,
   poster:'assets/posters/hr-45.jpg', wide:null, photo:null, tone:'sky', page:'hr-standup',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73241619/#abiframe', age:'18+'},
  {date:'2026-07-30', time:'20:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:590,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@66681254?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-07-31', time:'18:30', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:590,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@66681256?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-07-31', time:'21:00', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73295562/#abiframe', age:'18+'},
  {date:'2026-08-01', time:'16:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:590,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MzUwMDh8NjY2NTc3fDEyMzY1MzczfDE3ODU1ODkyMDAwMDA=?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-01', time:'18:30', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:590,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MzUwMDh8NjY2NTc3fDEyMzY1MzczfDE3ODU1OTgyMDAwMDA=?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-01', time:'19:00', title:'Расул Чабдаров', kind:'Сольный концерт', format:'solniki', priceFrom:1500,
   poster:'assets/posters/chabdarov-45.jpg', wide:null, photo:null, tone:'mag', page:'chabdarov',
   buy:'https://iframeab-pre7764.intickets.ru/seance/72656521/#abiframe', age:'18+'},
  {date:'2026-08-01', time:'21:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:590,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MzUwMDh8MzM4MjMxfDI5ODkwNTd8MTc4NTYwNzIwMDAwMA==?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-01', time:'21:00', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73521913/#abiframe', age:'18+'},
  {date:'2026-08-02', time:'16:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:590,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MzUwMDh8NjY2NTc3fDEyMzY1MzczfDE3ODU2NzU2MDAwMDA=?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-02', time:'18:30', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73521915/#abiframe', age:'18+'},
  {date:'2026-08-02', time:'21:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:590,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MzUwMDh8NjY2NTc3fDEyMzY1MzczfDE3ODU2OTM2MDAwMDA=?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-06', time:'19:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:590,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548295?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-06', time:'21:00', title:'ВИА Ваши Краши', kind:'Концерт', format:'krashi',
   poster:'assets/posters/krashi0608-45.jpg', wide:null, photo:null, tone:'gold', page:'krashi',
   buy:'https://iframeab-pre7764.intickets.ru/seance/72936887/#abiframe', age:'18+'},
  {date:'2026-08-06', time:'21:30', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:590,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68930974?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-07', time:'18:30', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:590,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548501?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-07', time:'21:00', title:'Burlesque & Stand Up', kind:'Шоу', format:'burlesque', priceFrom:1700,
   poster:'assets/posters/burlesk-45.jpg', wide:'assets/posters/burlesk-wide41.jpg', wideFocus:'40%', photo:null, tone:'pur', page:'razovoe',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73545384/#abiframe', age:'18+'},
  {date:'2026-08-08', time:'18:30', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73581160/#abiframe', age:'18+'},
  {date:'2026-08-08', time:'19:00', title:'Расул Чабдаров', kind:'Сольный концерт', format:'solniki', priceFrom:1500,
   poster:'assets/posters/chabdarov-45.jpg', wide:null, photo:null, tone:'mag', page:'chabdarov',
   buy:'https://iframeab-pre7764.intickets.ru/seance/72656523/#abiframe', age:'18+'},
  {date:'2026-08-08', time:'21:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:590,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548503?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-13', time:'19:00', title:'Медицинский стендап', kind:'Шоу', format:'special', priceFrom:2200,
   poster:'assets/posters/med-45.jpg', wide:null, wide169:'assets/posters/med-wide.jpg', photo:null, tone:'green', page:'med-standup',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73469460/#abiframe', age:'18+'},
  /* партнёрское событие: продаётся с отдельного поддомена intickets, своей
     страницы нет ни у нас, ни на старом сайте — page:null, афиша не
     кликабельна, «Подробнее» не рисуется (см. afisha.js) */
  {date:'2026-08-13', time:'20:00', title:'Дела | True Crime', kind:'Встреча', format:'special', priceFrom:1000,
   poster:null, wide:null, photo:null, tone:'mono', page:null,
   buy:'https://delatruecrime.intickets.ru/seance/73691678/#abiframe', age:null},
  {date:'2026-08-13', time:'21:30', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548505?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-14', time:'18:30', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68930960?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-14', time:'19:30', title:'Алексей Жаров', kind:'Сольный концерт', format:'solniki', priceFrom:1500,
   poster:'assets/posters/zharov-45.jpg', wide:'assets/posters/zharov-wide125.jpg', photo:null, tone:'mag', page:'zharov',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73871868/#abiframe', age:'18+'},
  {date:'2026-08-14', time:'21:00', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73581400/#abiframe', age:'18+'},
  {date:'2026-08-15', time:'16:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548509?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-15', time:'18:30', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73581165/#abiframe', age:'18+'},
  {date:'2026-08-15', time:'20:30', title:'Гурам Амарян', kind:'Сольный концерт', format:'solniki', priceFrom:3000,
   poster:'assets/posters/guram2-45.jpg', wide:null, wide169:'assets/posters/guram2-wide.jpg', photo:null, tone:'mag', page:'guram',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MzUwMDh8MzkwNjg5fDEyMzY2MDAzfDE3ODY4MTUwMDAwMDA=?utm_source=guram-amarian-club-1&utm_medium=button15_08&utm_campaign=redirect_to_afisha&clientKey=669491f5-955b-442e-97de-9eb090af0cce', age:'18+'},
  {date:'2026-08-15', time:'21:00', title:'Burlesque & Stand Up', kind:'Шоу', format:'burlesque', priceFrom:1700,
   poster:'assets/posters/burlesk-45.jpg', wide:'assets/posters/burlesk-wide41.jpg', wideFocus:'40%', photo:null, tone:'pur', page:'razovoe',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73545386/#abiframe', age:'18+'},
  {date:'2026-08-16', time:'16:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548511?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-16', time:'18:30', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73581169/#abiframe', age:'18+'},
  {date:'2026-08-16', time:'21:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548513?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-19', time:'18:30', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73581174/#abiframe', age:'18+'},
  {date:'2026-08-19', time:'21:00', title:'Давай переиграем', kind:'Импровизационное шоу', format:'pereigraem', priceFrom:800,
   poster:'assets/posters/pereigraem-45.jpg', wide:null, photo:null, tone:'pur', page:'pereigraem',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73864719/#abiframe', age:'18+'},
  {date:'2026-08-20', time:'18:30', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548515?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-20', time:'19:00', title:'Риэлторский стендап', kind:'Шоу', format:'special', priceFrom:2100,
   poster:'assets/posters/realty-45.jpg', wide:null, wide169:'assets/posters/realty-wide.jpg', photo:null, tone:'gold', page:'realty-standup',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73295697/#abiframe', age:'18+'},
  {date:'2026-08-20', time:'21:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548517?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-20', time:'21:30', title:'Гурам Амарян', kind:'Сольный концерт', format:'solniki', priceFrom:2000,
   poster:'assets/posters/guram2-45.jpg', wide:null, wide169:'assets/posters/guram2-wide.jpg', photo:null, tone:'mag', page:'guram',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MzUwMDh8MzkwNjg5fDEyMzY2MDAzfDE3ODcyNTA2MDAwMDA=?utm_source=guram-amarian-club-1&utm_medium=button20_08&utm_campaign=redirect_to_afisha&clientKey=669491f5-955b-442e-97de-9eb090af0cce', age:'18+'},
  {date:'2026-08-21', time:'18:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548519?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-21', time:'20:30', title:'Артём Винокур', kind:'Сольный концерт', format:'solniki', priceFrom:1500,
   poster:'assets/posters/vinokur-45.jpg', wide:null, photo:null, tone:'green', page:'vinokur',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73545374/#abiframe', age:'18+'},
  {date:'2026-08-22', time:'18:30', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73581179/#abiframe', age:'18+'},
  {date:'2026-08-22', time:'21:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548521?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-23', time:'16:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548525?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-23', time:'18:30', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73581184/#abiframe', age:'18+'},
  {date:'2026-08-23', time:'21:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548523?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-26', time:'19:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@69740858?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-26', time:'21:30', title:'Советчики', kind:'Шоу', format:'special', priceFrom:200,
   poster:'assets/posters/sovetchiki-45.jpg', wide:null, photo:null, tone:'gold', page:'sovetchiki',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74188845/#abiframe', age:'18+'},
  {date:'2026-08-27', time:'18:30', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548527?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-27', time:'21:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548529?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-28', time:'18:30', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548531?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-28', time:'21:00', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73581402/#abiframe', age:'18+'},
  {date:'2026-08-29', time:'18:30', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73581188/#abiframe', age:'18+'},
  {date:'2026-08-29', time:'21:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548533?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-30', time:'16:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548537?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-08-30', time:'18:30', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73581193/#abiframe', age:'18+'},
  /* ЧУДАки — сверка со старым сайтом 20.08: шоу продавалось там и
     отсутствовало здесь. Сеанс intickets 74461153 открыт живьём:
     «Вск, 30 августа 2026, 19:00 · Шоу "ЧУДАки" · CLUB#1», цены
     1 500–5 000 ₽. Афиша взята с Тильда-CDN, она квадратная 1:1 —
     карточка покажет её в рамке 4:5 с полями; портрет 1080×1350
     заказан Максиму. Своей страницы у шоу нет, кнопка ведёт в кассу. */
  {date:'2026-08-30', time:'19:00', title:'ЧУДАки', kind:'Шоу', format:'special', priceFrom:1500,
   poster:'assets/posters/chudaki-45.jpg', wide:null, photo:null, tone:'gold', page:'chudaki',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74461153/#abiframe', age:'12+'},
  {date:'2026-08-30', time:'21:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@68548535?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-02', time:'19:00', title:'Открытый микрофон', kind:'Открытый микрофон', format:'special', priceFrom:390,
   poster:'assets/posters/open-mic-45.jpg', wide:'assets/posters/open-mic-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'open-mic',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74686647/#abiframe', age:'18+'},
  {date:'2026-09-03', time:'21:30', title:'Открытый микрофон', kind:'Открытый микрофон', format:'special', priceFrom:390,
   poster:'assets/posters/open-mic-45.jpg', wide:'assets/posters/open-mic-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'open-mic',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74686651/#abiframe', age:'18+'},
  {date:'2026-09-04', time:'21:30', title:'Вечер чёрного стендапа', kind:'Чёрный юмор', format:'black', priceFrom:1390,
   poster:'assets/posters/black-standup-45.jpg', wide:'assets/posters/black-standup-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'black-standup',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70322164?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-05', time:'19:00', title:'Вечер чёрного стендапа', kind:'Чёрный юмор', format:'black', priceFrom:1390,
   poster:'assets/posters/black-standup-45.jpg', wide:'assets/posters/black-standup-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'black-standup',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70329454?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-05', time:'21:30', title:'Вечер чёрного стендапа', kind:'Чёрный юмор', format:'black', priceFrom:1390,
   poster:'assets/posters/black-standup-45.jpg', wide:'assets/posters/black-standup-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'black-standup',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70329452?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-06', time:'18:30', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74846314/#abiframe', age:'18+'},
  {date:'2026-09-06', time:'19:00', title:'Виктор Комаров', kind:'Сольный концерт', format:'solniki', priceFrom:1500,
   poster:'assets/posters/komarov-45.jpg', wide:null, wide169:'assets/posters/komarov-wide.jpg', photo:null, tone:'sky', page:'komarov',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73420327/#abiframe', age:'18+'},
  {date:'2026-09-09', time:'21:30', title:'Открытый микрофон', kind:'Открытый микрофон', format:'special', priceFrom:390,
   poster:'assets/posters/open-mic-45.jpg', wide:'assets/posters/open-mic-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'open-mic',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74686653/#abiframe', age:'18+'},
  {date:'2026-09-10', time:'19:00', title:'Открытый микрофон', kind:'Открытый микрофон', format:'special', priceFrom:390,
   poster:'assets/posters/open-mic-45.jpg', wide:'assets/posters/open-mic-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'open-mic',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74686661/#abiframe', age:'18+'},
  {date:'2026-09-11', time:'19:00', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74846473/#abiframe', age:'18+'},
  {date:'2026-09-11', time:'21:30', title:'Вечер чёрного стендапа', kind:'Чёрный юмор', format:'black', priceFrom:1390,
   poster:'assets/posters/black-standup-45.jpg', wide:'assets/posters/black-standup-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'black-standup',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70322194?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-12', time:'16:00', title:'Открытый микрофон', kind:'Открытый микрофон', format:'special', priceFrom:390,
   poster:'assets/posters/open-mic-45.jpg', wide:'assets/posters/open-mic-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'open-mic',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74686667/#abiframe', age:'18+'},
  {date:'2026-09-12', time:'19:00', title:'Расул Чабдаров', kind:'Сольный концерт', format:'solniki', priceFrom:1500,
   poster:'assets/posters/chabdarov-45.jpg', wide:null, photo:null, tone:'mag', page:'chabdarov',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74316674/#abiframe', age:'18+'},
  /* Валентин Сидоров — сверка со старым сайтом 20.08. Сеанс intickets
     74461145 открыт живьём: «Сб, 12 сентября 2026, 21:30 · Валентин
     Сидоров. Стендап. Сольный концерт · CLUB#1», цены 1 500–5 000 ₽.
     Афиша квадратная 1:1 с Тильда-CDN, портрет 4:5 заказан Максиму. */
  {date:'2026-09-12', time:'21:30', title:'Валентин Сидоров', kind:'Сольный концерт', format:'solniki', priceFrom:1500,
   poster:'assets/posters/sidorov-45.jpg', wide:null, photo:null, tone:'cyan', page:'sidorov',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74461145/#abiframe', age:'18+'},
  /* Давай переиграем, 12.09 — сеанс 74846235 открыт виджетом 26.08 и повторно 01.09:
     «Сб, 12 сентября 2026, 21:30», 800–1 500 ₽. Играют «Любовь и голуби». Арт под дату
     Максим прислал 31.08 (папка «Давай переиграем – 12 Сентября» на Диске), 4:5 без даты —
     отсюда pereigraem1209-45; арт 19.08 с «Дьявол носит Прада 2» остаётся у прошедшей даты. */
  {date:'2026-09-12', time:'21:30', title:'Давай переиграем', kind:'Импровизационное шоу', format:'pereigraem', priceFrom:800,
   poster:'assets/posters/pereigraem1209-45.jpg', wide:null, photo:null, tone:'pur', page:'pereigraem',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74846235/#abiframe', age:'18+'},
  /* Бьюти стендап — заведён 13.08 по карточке Максима; время и сеанс из
     кассы (intickets 74087267, сверено 10.08 при заводе на старый сайт),
     внутренней страницы на превью нет — кнопка ведёт сразу в кассу */
  {date:'2026-09-13', time:'18:30', title:'Money Mic', kind:'Битва комиков', format:'special', priceFrom:700,
   poster:'assets/posters/money-mic-45.jpg', wide:null, photo:null, tone:'mag', page:'money-mic',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74686679/#abiframe', age:'18+'},
  {date:'2026-09-13', time:'21:00', title:'Шоу БАЙКИ', kind:'Шоу', format:'special', priceFrom:800,
   poster:'assets/posters/baiki-45.jpg', wide:null, photo:null, tone:'gold', page:'bayki',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74686573/#abiframe', age:'18+'},
  {date:'2026-09-16', time:'19:00', title:'Открытый микрофон', kind:'Открытый микрофон', format:'special', priceFrom:390,
   poster:'assets/posters/open-mic-45.jpg', wide:'assets/posters/open-mic-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'open-mic',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74686663/#abiframe', age:'18+'},
  {date:'2026-09-17', time:'21:30', title:'Открытый микрофон', kind:'Открытый микрофон', format:'special', priceFrom:390,
   poster:'assets/posters/open-mic-45.jpg', wide:'assets/posters/open-mic-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'open-mic',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74686655/#abiframe', age:'18+'},
  {date:'2026-09-18', time:'21:30', title:'Вечер чёрного стендапа', kind:'Чёрный юмор', format:'black', priceFrom:1390,
   poster:'assets/posters/black-standup-45.jpg', wide:'assets/posters/black-standup-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'black-standup',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70329456?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-19', time:'19:00', title:'Вечер чёрного стендапа', kind:'Чёрный юмор', format:'black', priceFrom:1390,
   poster:'assets/posters/black-standup-45.jpg', wide:'assets/posters/black-standup-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'black-standup',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70329460?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-19', time:'21:30', title:'Бьюти стендап', kind:'Шоу', format:'special', priceFrom:2000,
   poster:'assets/posters/beauty-45.jpg', wide:null, photo:null, tone:'mag', page:'beauty',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74087267/#abiframe', age:'18+'},
  {date:'2026-09-19', time:'21:30', title:'Вечер чёрного стендапа', kind:'Чёрный юмор', format:'black', priceFrom:1390,
   poster:'assets/posters/black-standup-45.jpg', wide:'assets/posters/black-standup-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'black-standup',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70329458?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  /* ВИА Ваши Краши — сверка со старым сайтом 20.08. Сеанс intickets
     74432364 открыт живьём: «Вск, 20 сентября 2026, 19:00 · ВИА Ваши
     Краши · CLUB#1», цены 1 200–3 500 ₽. Афиша квадратная 1:1,
     портрет 4:5 заказан Максиму. */
  /* Артём Винокур, 20.09 — этой датой клуб заменил «В большом городе» 28.08: касса
     переписала шоу внутри сеанса 74846316, id остался прежним. Виджет открыт 01.09:
     «Вск, 20 сентября 2026, 18:30 · Артем Винокур. Стендап. Сольный концерт CLUB#1»,
     1 500–3 500 ₽. Арт 4:5 от Максима 31.08, панорамы 4:1 нет — в слайдер не идёт. */
  {date:'2026-09-20', time:'18:30', title:'Артём Винокур', kind:'Сольный концерт', format:'solniki', priceFrom:1500,
   poster:'assets/posters/vinokur2009-45.jpg', wide:null, photo:null, tone:'green', page:'vinokur',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74846316/#abiframe', age:'18+'},
  {date:'2026-09-20', time:'19:00', title:'ВИА Ваши Краши', kind:'Концерт', format:'krashi', priceFrom:1200,
   poster:'assets/posters/krashi2009-45.jpg', wide:'assets/posters/krashi-wide41.jpg', wideFocus:'42%', photo:null, tone:'mag', page:'krashi',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74432364/#abiframe', age:'18+'},
  /* Стендап Комьюнити, 23.09 — арт 4:5 без даты пришёл 24.08 (папка «Стендап – 23 Сентября»),
     на нём же читается лайнап: хедлайнер Павел Дедищев, Дима Растопчинов, Геворк Абрамян,
     Заур Туганов — он совпадает с составом из заявки клуба от 20.08. */
  /* Вечер 23.09 20:00 (сеанс 74686575) отменён клубом 21.09 — запись снята, community.html
     переведён в уведомление об отмене со ссылкой на возврат. Новой даты не назвали. */
  {date:'2026-09-23', time:'21:30', title:'Открытый микрофон', kind:'Открытый микрофон', format:'special', priceFrom:390,
   poster:'assets/posters/open-mic-45.jpg', wide:'assets/posters/open-mic-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'open-mic',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74686657/#abiframe', age:'18+'},
  {date:'2026-09-24', time:'19:00', title:'Открытый микрофон', kind:'Открытый микрофон', format:'special', priceFrom:390,
   poster:'assets/posters/open-mic-45.jpg', wide:'assets/posters/open-mic-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'open-mic',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74686665/#abiframe', age:'18+'},
  {date:'2026-09-25', time:'19:00', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74846475/#abiframe', age:'18+'},
  {date:'2026-09-25', time:'21:30', title:'Вечер чёрного стендапа', kind:'Чёрный юмор', format:'black', priceFrom:1390,
   poster:'assets/posters/black-standup-45.jpg', wide:'assets/posters/black-standup-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'black-standup',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70329462?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-26', time:'19:00', title:'Burlesque & Stand Up', kind:'Шоу', format:'burlesque', priceFrom:1700,
   poster:'assets/posters/burlesk-2609-45.jpg', wide:'assets/posters/burlesk-wide41.jpg', wideFocus:'40%', photo:null, tone:'pur', page:'razovoe',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74432346/#abiframe', age:'18+'},
  {date:'2026-09-26', time:'21:30', title:'Вечер чёрного стендапа', kind:'Чёрный юмор', format:'black', priceFrom:1390,
   poster:'assets/posters/black-standup-45.jpg', wide:'assets/posters/black-standup-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'black-standup',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70329464?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-27', time:'18:30', title:'Money Mic', kind:'Битва комиков', format:'special', priceFrom:700,
   poster:'assets/posters/money-mic-45.jpg', wide:null, photo:null, tone:'mag', page:'money-mic',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74686681/#abiframe', age:'18+'},
  {date:'2026-09-27', time:'21:00', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74846480/#abiframe', age:'18+'},
  {date:'2026-10-01', time:'21:30', title:'Открытый микрофон', kind:'Открытый микрофон', format:'special', priceFrom:390,
   poster:'assets/posters/open-mic-45.jpg', wide:'assets/posters/open-mic-wide41.jpg', wideFocus:'42%', photo:null, tone:'mono', page:'open-mic',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74686659/#abiframe', age:'18+'},
  {date:'2026-10-02', time:'19:00', title:'В большом городе', kind:'Сборный концерт', format:'gorod', priceFrom:800,
   poster:'assets/posters/gorod-45.jpg', wide:'assets/posters/gorod-wide41.jpg', wideFocus:'40%', photo:null, tone:'cyan', page:'gorod',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74846477/#abiframe', age:'18+'},
  {date:'2026-10-03', time:'18:30', title:'Виктор Комаров', kind:'Сольный концерт', format:'solniki', priceFrom:1500,
   poster:'assets/posters/komarov-45.jpg', wide:null, wide169:'assets/posters/komarov-wide.jpg', photo:null, tone:'sky', page:'komarov',
   buy:'https://iframeab-pre7764.intickets.ru/seance/73420338/#abiframe', age:'18+'},
  /* Расул Чабдаров, вторая дата 4 октября 18:30 (сеанс 74316676, до 14.08 —
     19 сентября) ОТМЕНЕНА клубом 07.09.2026 («Чабдаров отмена 4 октября»).
     Запись снята; строка об отмене и ссылка на возврат — на chabdarov.html.
     На момент снятия касса сеанс ещё не закрыла. */
  /* Андрей Атлас, второй сольник «Ничего не вышло» — заявка клуба 28.08. Сеанс 74967817
     открыт виджетом 01.09: «Вск, 4 октября 2026, 21:00 · Андрей Атлас. Стендап. Сольный
     концерт CLUB#1», 1 200–2 500 ₽. Арт пришёл 02.09 (папка Диска «04», комплект САЙТ):
     4:5 без даты → atlas-45.jpg; панорамы 4:1 в комплекте нет — в слайдер не идёт. */
  {date:'2026-10-04', time:'21:00', title:'Андрей Атлас', kind:'Сольный концерт', format:'solniki', priceFrom:1200,
   poster:'assets/posters/atlas-45.jpg', wide:null, photo:null, tone:'gold', page:'atlas',
   buy:'https://iframeab-pre7764.intickets.ru/seance/74967817/#abiframe', age:'18+'},
  /* Burlesque & Stand Up 10.10 19:00 (сеанс 74432352) и 30.10 21:30 (74686618) сняты 22.10:
     шоу отменено (Анвер; в «Графике мероприятий» площадки 10.10 — «ОТМЕНА», 30.10 бурлеска нет).
     Последний прошедший показ — 26.09. */
  /* Пачка от Левана 01.09: «Опытные комики с ТВ» (690 ₽) и «Женская комедия комиков
     с ТВ» (750 ₽) — сеансы Яндекс.Афиши. Каждый открыт виджетом 01.09, название, дата
     и цена сверены с экрана. Два расхождения с сообщением, оба закрыты: сеанс
     70435948 (Опытные, 08.09 21:30) у кассы мёртв — дата заведена ниже сеансом
     «Суперпроверки», см. комментарий там; у 70332087 Леван написал 05.09 19:00,
     касса показывает 16:00 — ведём по кассе, Анвер подтвердил. */
  {date:'2026-09-01', time:'21:30', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70435933?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-02', time:'21:30', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70435936?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-03', time:'19:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70435938?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-06', time:'21:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70435942?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-07', time:'20:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70435946?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  /* 08.09 21:30 — ссылка, которую Леван прислал 01.09 (сеанс 70435948), у кассы
     мертва: виджет отдаёт «Страница недоступна». В расписании площадки на этот
     вечер «Опытных комиков с ТВ» нет вовсе, а в 21:30 стоит «Суперпроверка
     комиков с ТВ» — по словам Анвера это то же шоу, поэтому берём её сеанс.
     Цена у него своя, 750 ₽ вместо обычных 690. */
  {date:'2026-09-08', time:'21:30', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:750,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MzUwMDh8MzM4MjMxfDI5ODkwNTd8MTc4ODg5MjIwMDAwMA==?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-09', time:'19:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70435953?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-10', time:'21:30', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70435955?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-14', time:'20:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70435957?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-15', time:'21:30', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70435959?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-16', time:'21:30', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70435961?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-20', time:'16:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70435966?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-20', time:'21:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70435963?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-21', time:'20:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70435968?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-22', time:'19:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70435970?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-23', time:'19:00', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70435976?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-24', time:'21:30', title:'Опытные комики', kind:'Проверка материала', format:'ok', priceFrom:690,
   poster:'assets/posters/ok2-45.jpg', wide:'assets/posters/ok2-wide41.jpg', wideFocus:'55%', photo:null, tone:'mono', page:'show',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70435982?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-01', time:'19:00', title:'Женская проверка', kind:'Опытные комики', format:'zhensky', priceFrom:750,
   poster:'assets/posters/zhensky-45.jpg', wide:'assets/posters/zhensky-wide41.jpg',
   wideFocus:'58%', photo:null, tone:'mag', page:'zhensky',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70331961?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-05', time:'16:00', title:'Женская проверка', kind:'Опытные комики', format:'zhensky', priceFrom:750,
   poster:'assets/posters/zhensky-45.jpg', wide:'assets/posters/zhensky-wide41.jpg',
   wideFocus:'58%', photo:null, tone:'mag', page:'zhensky',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70332087?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-06', time:'16:00', title:'Женская проверка', kind:'Опытные комики', format:'zhensky', priceFrom:750,
   poster:'assets/posters/zhensky-45.jpg', wide:'assets/posters/zhensky-wide41.jpg',
   wideFocus:'58%', photo:null, tone:'mag', page:'zhensky',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70332089?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-08', time:'19:00', title:'Женская проверка', kind:'Опытные комики', format:'zhensky', priceFrom:750,
   poster:'assets/posters/zhensky-45.jpg', wide:'assets/posters/zhensky-wide41.jpg',
   wideFocus:'58%', photo:null, tone:'mag', page:'zhensky',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70332092?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-13', time:'16:00', title:'Женская проверка', kind:'Опытные комики', format:'zhensky', priceFrom:750,
   poster:'assets/posters/zhensky-45.jpg', wide:'assets/posters/zhensky-wide41.jpg',
   wideFocus:'58%', photo:null, tone:'mag', page:'zhensky',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70332095?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-15', time:'19:00', title:'Женская проверка', kind:'Опытные комики', format:'zhensky', priceFrom:750,
   poster:'assets/posters/zhensky-45.jpg', wide:'assets/posters/zhensky-wide41.jpg',
   wideFocus:'58%', photo:null, tone:'mag', page:'zhensky',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70332099?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-17', time:'19:00', title:'Женская проверка', kind:'Опытные комики', format:'zhensky', priceFrom:750,
   poster:'assets/posters/zhensky-45.jpg', wide:'assets/posters/zhensky-wide41.jpg',
   wideFocus:'58%', photo:null, tone:'mag', page:'zhensky',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70332103?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-19', time:'16:00', title:'Женская проверка', kind:'Опытные комики', format:'zhensky', priceFrom:750,
   poster:'assets/posters/zhensky-45.jpg', wide:'assets/posters/zhensky-wide41.jpg',
   wideFocus:'58%', photo:null, tone:'mag', page:'zhensky',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70332105?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-22', time:'21:30', title:'Женская проверка', kind:'Опытные комики', format:'zhensky', priceFrom:750,
   poster:'assets/posters/zhensky-45.jpg', wide:'assets/posters/zhensky-wide41.jpg',
   wideFocus:'58%', photo:null, tone:'mag', page:'zhensky',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70332107?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  {date:'2026-09-26', time:'16:00', title:'Женская проверка', kind:'Опытные комики', format:'zhensky', priceFrom:750,
   poster:'assets/posters/zhensky-45.jpg', wide:'assets/posters/zhensky-wide41.jpg',
   wideFocus:'58%', photo:null, tone:'mag', page:'zhensky',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-8133@70332109?clientKey=eb57dd5a-829c-45ff-91c5-39268e290ad3&regionId=213', age:'18+'},
  /* 04.11 (приёмка-2, п.117): из 23 ключей мюзикла в кассе живы только 8 (пт/сб 6–28.11, 20:00). Остальные
     не удаляем: октябрьские прошли (скрыты по дате), вс и чт помечены ниже «сняты с продажи 03.11, в кассе нет». */
  /* Мюзикл «О чём молчат женщины» — премьера в Метелице, 21 спектакль
     07–30.10 (заявка Максима 01.09, арты САЙТ_1080x1350 и САЙТ_2880х720).
     Билеты продаёт Яндекс.Афиша: ключи сеансов сняты из расписания события
     (afisha.yandex.ru/moscow/musical/o-chem-molchat-zhenshchiny-metelitsa),
     каждый открыт виджетом 01.09 — название, дата и цена сверены с экрана.
     Цена зависит от дня: пятница и вечер субботы от 4 500 ₽, остальные от
     4 000 ₽. Панорама 4:1 у событий НЕ ставится: мюзикл держит слайдер
     баннером выше, иначе один и тот же арт шёл бы в слайдер дважды. */
  /* Показы 7–11 октября (семь сеансов) сняты 21.09: организатор написал в чат клуба, что мюзикл
     переносится на неделю, и попросил убрать афишу этих дат; новых дат не прислали. */
  /* 28.09 билеты переведены на отдельный виджет Афиши для гастро (ticketsteam-10366,
     clientKey 747fbc19…; widget.csv от команды мюзикла). Каждый сеанс открыт виджетом —
     дата, время и цена сверены; сеансы 7–11.10 в нём «Страница недоступна». */
  /* цены «от» на 27.12–09.01 — письма Кузнецова 12.12 (11:54 и 12:04): минимальная цена места, по которой были продажи; общая «от» — 4 000 ₽ */
  /* сняты с продажи 03.11, в кассе нет (ключ сеанса отвечает object-not-found) — на сайте скрыт фильтром вс/чт в dates-live.js */
  {date:'2026-10-15', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-10366@70284527?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-10-16', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4500,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-10366@70284535?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-10-17', time:'14:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-10366@70285705?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-10-17', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4500,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-10366@70285711?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  /* 22.10: Юля написала, что даты мюзикла поменялись и многие показы убраны (таблица «График
     мероприятий»). Сверено с виджетом гастро: десять сеансов виджет больше не знает («Session
     not found») — 24.10 и 25.10 в 14:00, 4.11 в 14:00 и 20:00, 5.11, 18.11 и дневные субботы
     7, 14, 21 и 28.11, — они сняты; 4.11 теперь один показ в 18:30. 23.10 и 24.10 стали от 3 500 ₽.
     В таблице ещё стоят 5.11, 18.11 и субботы 14:00 — в кассе их нет, на сайт не ставим. */
  {date:'2026-10-23', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:3500,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-10366@70284559?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-10-24', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:3500,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-10366@70285736?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  /* сняты с продажи 03.11, в кассе нет (ключ сеанса отвечает object-not-found) — на сайте скрыт фильтром вс/чт в dates-live.js */
  {date:'2026-10-29', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-10366@70284573?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-10-30', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4500,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/ticketsteam-10366@70284580?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  /* 19.10: расписание сверено с виджетом гастро (событие 871188, площадка 106491 — то же,
     что у ссылок ticketsteam-10366 выше). Сняты отменённые 18.10 (оба), 22.10 и 25.10 20:00;
     25.10 14:00 теперь от 3 500 ₽. Ноябрь в виджете уже продаётся — 24 показа 01–29.11;
     у них в ссылке ключ сеанса виджета (base64 «площадка|событие|зал|время»), а не
     ticketsteam-номер: номера ноябрьских сеансов команда мюзикла не присылала. Каждый
     ключ открыт нашим clientKey — дата, время и цена «от» сверены. По воскресеньям
     в ноябре начало в 18:30. */
  /* сняты с продажи 03.11, в кассе нет (ключ сеанса отвечает object-not-found) — на сайте скрыт фильтром вс/чт в dates-live.js */
  {date:'2026-11-01', time:'18:30', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzkzNTQ3MDAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-11-06', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzkzOTg0NDAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-11-07', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk0MDcwODAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  /* сняты с продажи 03.11, в кассе нет (ключ сеанса отвечает object-not-found) — на сайте скрыт фильтром вс/чт в dates-live.js */
  {date:'2026-11-08', time:'18:30', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk0MTUxODAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-11-13', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk0NTg5MjAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-11-14', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk0Njc1NjAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  /* сняты с продажи 03.11, в кассе нет (ключ сеанса отвечает object-not-found) — на сайте скрыт фильтром вс/чт в dates-live.js */
  {date:'2026-11-15', time:'18:30', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk0NzU2NjAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  /* сняты с продажи 03.11, в кассе нет (ключ сеанса отвечает object-not-found) — на сайте скрыт фильтром вс/чт в dates-live.js */
  {date:'2026-11-19', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk1MTA3NjAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-11-20', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk1MTk0MDAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-11-21', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk1MjgwNDAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  /* сняты с продажи 03.11, в кассе нет (ключ сеанса отвечает object-not-found) — на сайте скрыт фильтром вс/чт в dates-live.js */
  {date:'2026-11-22', time:'18:30', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk1MzYxNDAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  /* сняты с продажи 03.11, в кассе нет (ключ сеанса отвечает object-not-found) — на сайте скрыт фильтром вс/чт в dates-live.js */
  {date:'2026-11-26', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk1NzEyNDAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-11-27', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk1Nzk4ODAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-11-28', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk1ODg1MjAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  /* сняты с продажи 03.11, в кассе нет (ключ сеанса отвечает object-not-found) — на сайте скрыт фильтром вс/чт в dates-live.js */
  {date:'2026-11-29', time:'18:30', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk1OTY2MjAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-12-27', time:'18:30', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000, ticketFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk4Mzg1NDAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-12-30', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000, ticketFrom:4000, star:'Звёздный вечер · Мария Кравченко',
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk4NjUwMDAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  /* 31.12 15:00 снят 13.12: показ отменён (письмо Кузнецова 12.12) */
  {date:'2027-01-02', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:5200, ticketFrom:5200,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk4OTA5MjAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2027-01-03', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4500, ticketFrom:4500,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk4OTk1NjAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2027-01-04', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4500, ticketFrom:4500,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk5MDgyMDAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2027-01-05', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4500, ticketFrom:4500,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk5MTY4NDAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2027-01-06', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:5200, ticketFrom:5200,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk5MjU0ODAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2027-01-07', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4500, ticketFrom:4500,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk5MzQxMjAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2027-01-08', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:5200, ticketFrom:5200,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk5NDI3NjAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2027-01-09', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4500, ticketFrom:4500,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk5NTE0MDAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-12-05', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk2NDkwMDAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-12-06', time:'18:30', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk2NTcxMDAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2026-12-28', time:'20:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4000, ticketFrom:4000, star:'Звёздный вечер · Мария Кравченко',
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk4NDc3MjAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2027-01-03', time:'14:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4800, ticketFrom:4800,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk4OTc0MDAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2027-01-04', time:'14:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:5000, ticketFrom:5000,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk5MDYwNDAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
  {date:'2027-01-05', time:'14:00', title:'О чём молчат женщины', kind:'Гастрошоу', format:'musical', priceFrom:4800, ticketFrom:4800,
   poster:'assets/posters/molchat-v3-45.jpg', wide:null, photo:null, tone:'green', page:'afisha',
   buy:'https://widget.afisha.yandex.ru/w/sessions/MTA2NDkxfDg3MTE4OHwxNDg2NzkyNXwxNzk5MTQ2ODAwMDAw?clientKey=747fbc19-587b-44bc-bf66-d9ecd1db9848&regionId=213', age:'16+'},
];
