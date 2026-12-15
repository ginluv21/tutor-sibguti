const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog')
const palette=['#3BC6CD','#98E6DB','#83B3F5','#918BD9','#497DBF','#D3C4F9','#218CA9']
function art(){
let seed=72,r=()=>((seed=seed*16807%2147483647)/2147483647)
let cloud=Array.from({length:155},(_,i)=>{
let a=r()*6.28,rad=Math.sqrt(r()),x=454+rad*315*Math.cos(a),y=340+rad*280*Math.sin(a),s=(1.03-rad)*138+r()*43
return '<g transform="translate('+x+' '+y+') rotate('+r()*360+')" opacity="'+(.09+r()*.49)+'"><path class="shard" style="animation-delay:'+r()*.5+'s" d="M0 0 L'+s+' '+s*.3+' L'+s*r()+' '+s*1.35+'Z" fill="'+palette[i%7]+'"/></g>'}).join('')
return '<svg class="art" viewBox="0 0 760 680" aria-hidden="true"><defs><linearGradient id="wing" x2="0.8" y2="1"><stop stop-color="#bffaf4"/><stop offset="1" stop-color="#29b4c8"/></linearGradient><linearGradient id="fin" x2="1" y2=".6"><stop stop-color="#77cefa"/><stop offset="1" stop-color="#6c72d6"/></linearGradient></defs>'+cloud+'<path class="route" d="M-25 526 C135 628 255 446 160 443 C69 438 166 601 327 367" fill="none" stroke="#429cb8" stroke-width="2.6" stroke-dasharray="8 8"/><g class="plane"><path fill="#134d86" d="M278 326 634 124 310 476Z"/><path fill="#2879a5" d="M310 476 333 356 634 124Z"/><path fill="#104579" d="M310 476 417 402 333 356Z"/><path fill="url(#wing)" d="M100 260 634 124 278 326Z"/><path fill="#8de2dc" d="M100 260 358 221 278 326Z"/><path fill="#41c0cf" d="M278 326 358 221 634 124Z"/><path fill="#cffaf0" d="M100 260 358 221 634 124Z"/><path fill="url(#fin)" d="M333 356 634 124 512 509Z"/><path fill="#84d9ed" d="M333 356 634 124 468 329Z"/><path fill="#a5baff" d="M333 356 468 329 512 509Z"/><path fill="#558bda" d="M468 329 547 321 512 509Z"/><path fill="#c6f4fa" d="M333 356 634 124 387 334Z"/></g></svg>'
}
const cols=(...xs)=>'<div class="cols">'+xs.map(x=>'<div><b>'+x[0]+'</b>'+x[1]+'</div>').join('')+'</div>'
const note=x=>'<p class="note">'+x+'</p>'
const bars=(n,l)=>'<div class="bars">'+n.map((v,i)=>'<div class="segment" style="flex-grow:'+v+';flex-basis:0;animation-delay:'+(.15+i*.12)+'s">'+v+' мин<br>'+l[i]+'</div>').join('')+'</div>'
function table(rows){return '<div class="scroll"><table>'+rows.map((r,i)=>{let t=i?'td':'th';return (i===0?'<thead>':i===1?'</thead><tbody>':'')+'<tr class="'+(r[0].startsWith('1.5.2')?'focus':'')+'">'+r.map(v=>'<'+t+' class="'+(['R','A'].includes(v)?v:'')+'">'+v+'</'+t+'>').join('')+'</tr>'}).join('')+'</tbody></table></div>'}
const jobs='Паспорт пилота|Формы контроля|Заявки кандидатов|Список тьюторов|Сценарии встреч|Допуск тьюторов|Пакет сообщений|График и анонсы|Встречи и памятки|Журнал качества|Сводка метрик|Отчёт и сертификаты'.split('|').map((x,i)=>'1.'+(1+(i>>1))+'.'+(1+i%2)+'  '+x)
const roles=['Руководитель проекта','Координатор тьюторов','Коммуникатор','Администратор','Аналитик']
const raci=['RCICC AIC-C','CAIRICIC--','IACIRII--C','ARICCIIC--','IACRRICC--','ARICIIСC--','CAICRICCC-','IARIRICCR-','IAIICIRIC-','ICRAIIR---','ACIRIIII--','RCRICAII-C'].map(r=>r.replace(' ','').replace('С','C'))
function gantt(){
let w=[0,1,1,2,1,3,2,4,5,5,8,9],x=i=>315+87*w[i],y=i=>55+i*29,end=i=>x(i)+87*([8,9].includes(i)?3:1)-18
let g='<div class="scroll"><svg class="gantt" viewBox="0 0 1180 452"><text x="0" y="23">Пакет работ</text><text x="239" y="23">Ведёт</text>'
'02.08 09.08 16.08 23.08 30.08 06.09 13.09 20.09 27.09 04.10'.split(' ').forEach((d,i)=>g+='<rect x="'+(306+i*87)+'" y="35" width="86" height="355" fill="'+(i%2?'#eaf3fb':'#e0f3f5')+'"/><text x="'+(325+i*87)+'" y="23">'+d+'</text>')
jobs.forEach((v,i)=>g+='<text x="0" y="'+(y(i)+5)+'">'+v+'</text><text x="242" y="'+(y(i)+5)+'">'+'РП Ан Ком Зам Ан Зам Ком Адм Тьют Адм Ан РП'.split(' ')[i]+'</text><rect class="task" rx="4" style="animation-delay:'+i*.07+'s" x="'+x(i)+'" y="'+(y(i)-8)+'" width="'+(end(i)-x(i))+'" height="16" fill="'+([1,4,6].includes(i)?'#36b5b4':'#6664c4')+'"/>')
for(let [i,j] of [[0,1],[0,2],[0,4],[1,6],[2,3],[3,5],[4,5],[5,7],[6,7],[7,8],[7,9],[8,10],[9,10],[10,11]])g+='<path d="M'+end(i)+' '+y(i)+' H'+(x(j)-9)+' V'+y(j)+' H'+x(j)+' l-5 -4 m5 4 l-5 4" stroke="#486b88" stroke-width="1.6" fill="none"/>'
;[5,7,9,11].forEach((i,k)=>g+='<path fill="#124765" d="M'+end(i)+' 392 l7 7 -7 7 -7 -7Z"/><text text-anchor="end" x="'+(end(i)+10)+'" y="425">'+['27.08','03.09','24.09','08.10'][k]+'</text>')
return g+'</svg></div>'}
const slides=[
['Тьюторский десант','<div class="kicker">Кейс 04 &nbsp; / &nbsp; Этап 01</div><h1>Тьюторский<br><em>десант</em></h1><p>Программа адаптации первокурсников<br>СибГУТИ силами старшекурсников</p>'+art()],
['Границы пилота',cols(['4 × 25','Сто первокурсников из четырёх групп ИВТ'],['4 + 2','Четыре основных тьютора и два резервных'],['12 встреч','По три практикума для каждой группы'])+note('<b>Заказчик — дирекция института.</b> Центр карьеры консультирует по сертификатам. Программу организуют пять человек. Наставники участвуют добровольно.')+note('Учебная модель  ·  2 августа — 8 октября 2027 года')],
['Как поймём, что цель достигнута','<p>Цель по SMART к 8 октября 2027 года для четырёх групп ИВТ</p><div class="list">'+[70,60].map((n,i)=>'<div><div class="meterline"><b>≥ '+n+' из 100</b>'+(i?'Решат самостоятельно минимум 4 из 5 задач':'Посетят хотя бы одну встречу')+'</div><div class="meter"><div style="width:'+n+'%;background:'+(i?'#8681d9':'#2cb2b8')+'"></div></div></div>').join('')+'</div>'+note('Плановые показатели считаем от всех 100 студентов. Тест доступен и тем, кто изучал только памятки.')],
['Как отберём наставников',cols(['≥ 10 заявок','Ориентир набора со 2–4 курсов'],['≥ 3 из 4','Проверка источника обязательна'],['6 человек','Отбираем с учётом свободных окон'])+note('<b>На собеседовании</b> кандидат проверяет источник, объясняет действия по шагам, уточняет, всё ли понятно, и знает, к кому направить сложный вопрос.')+note('Работа без оплаты. За подтверждённый вклад выдаём сертификат и описание опыта для резюме.')],
['Обучение и допуск','<p>90 минут общей подготовки</p>'+bars([20,15,45,10],['Источники','Показ','Практика в тройках','Разбор'])+note('В двух тройках каждые 15 минут меняются роли тьютора, студента и наблюдателя.')+note('<b>Отдельный зачёт после занятия — 4 из 4.</b> После разбора ошибок возможна повторная попытка.')],
['Что происходит за 15 минут',cols(['6–10 сен','Расписание и замены'],['13–17 сен','Маршрут по корпусу'],['20–24 сен','Обращение за помощью'])+bars([2,4,6,3],['Вопросы','Пример','Практика','Разбор'])+note('Каждый резервный тьютор страхует две группы. Предлагаем засчитывать замену или проверку двух памяток.')],
['Кто с кем договаривается',table([['Участники','Задача','Как взаимодействуем'],['Дирекция','Утверждает рамки и результат','Статус по пятницам, отчёт'],['Центр карьеры','Консультирует по сертификатам','До объявления набора'],['Команда проекта','Следит за сроками и качеством','Сверки по понедельникам и пятницам'],['Куратор и староста','Проверяют материалы и доступ к группе','Согласование и чат'],['Тьюторы','Ведут встречи','Обучение и разборы'],['Первокурсники','Выбирают формат участия','Встречи, чат и отзывы']])],
['Как пригласить группу','<blockquote>«В понедельник, 6 сентября, в большое окно встречаемся у входа в учебный корпус. За 15 минут разберёмся, где проверить замену пары и как найти аудиторию. Можно прийти со своим вопросом. Если не успеваешь, памятку оставим здесь».</blockquote>'+cols(['За 2–3 дня','Анонс первой встречи'],['За сутки','Напоминание старосты'],['В день встречи','Памятка и форма вопросов'])+note('До 3 сентября закрепляем общий график в четырёх чатах.')],
['Что делаем при сбое',table([['Ситуация','Действие','Что проверим'],['Сутки без подтверждения','Связаться с куратором','Анонс закреплён'],['Тьютор занят','Назначить замену, обновить график','Староста подтвердил замену'],['У группы нет окна','Отправить задание, перенести встречу','Согласована новая дата']])+note('Публикацию проверяем в чате, посещение — в журнале, навыки — в тесте.')],
['Из чего состоит проект','<div class="scroll"><div class="tree"><div class="root">1.0 Тьюторский десант</div><div class="branches">'+['Планирование','Отбор','Подготовка','Информирование','Проведение','Завершение'].map((a,i)=>'<div class="branch"><b>1.'+(i+1)+' '+a+'</b><span>'+jobs[i*2]+'</span><span>'+jobs[i*2+1]+'</span></div>').join('')+'</div></div></div>'+note('Иерархическая структура работ (ИСР) объединяет 6 блоков и 12 пакетов работ.')],
['Кто выполняет и кто принимает',table([['Пакет работ','РП','Зам','Адм','Ан','Ком','Дир','Тьют','Кур','Ст','ЦК'],...jobs.map((x,i)=>[x,...raci[i]])])+note('<b>RACI</b> &nbsp; R выполняет · A принимает · C консультирует · I получает информацию · «-» не участвует')+note('РП — руководитель, Зам — координатор, Адм — администратор, Ан — аналитик, Ком — коммуникатор, Дир — дирекция, Тьют — тьюторы, Кур — куратор, Ст — староста, ЦК — центр карьеры.')],
['Десять недель до приёмки',gantt()+note('<b>Диаграмма Ганта · 50 рабочих дней · 166 чел.-ч</b> &nbsp; <b style="color:#5954ae">■ Критический путь</b> &nbsp; <b style="color:teal">■ Резерв 5 дней</b>')+note('Вехи по порядку — допуск, график, конец встреч и приёмка. Базовый план 2027 года, выполнение 0%.')],
['Что проверяем до и после','<p>До первого разбора и после третьей встречи — две формы по 5 минут</p>'+table([['Ситуация','За что даём один балл'],['Расписание','Верно указаны время и аудитория'],['Перенос пары','Выбран проверенный источник изменения'],['Навигация','Найден маршрут по схеме корпуса'],['Пропуск занятия','Выбран адресат и составлен вопрос об отработке'],['Сбой сервиса','Указан канал поддержки, ошибка описана без пароля']])+note('Успешный результат — 4 или 5 баллов. Ключи заранее проверяет куратор.')],
['Как считаем результат','<p>Условный пример с тремя индивидуальными кодами</p>'+table([['Код','Визиты','До','После','В охвате','Успех ≥ 4','В динамике'],['А','3','2','4','Да','Да','Да'],['Б','0','—','5','Нет','Да','Нет'],['В','1','3','—','Да','Нет','Нет']])+note('<b>Итого</b> &nbsp; 2 посетителя, 2 успешных результата и 1 пара анкет. У студента А изменение составило +2 балла. Учитываем только первую полную попытку по каждой форме.')],
['Что получит дирекция',cols(['12 встреч','Журнал и отзывы участников'],['4 наблюдения','По одному в каждой группе'],['8 октября','Приёмка отчёта дирекцией'])+note('<b>В отчёте</b> — охват, баллы, пропуски, отзывы, рекомендации и реестр сертификатов. Без контрольной группы нельзя объяснить весь рост результатов программой.')+'<p><b>Расширить пилот или доработать программу?</b></p>']]
let current=-1
function render(n){
 n=Math.min(14,Math.max(0,n));if(n===current)return
 const prev=current;current=n;let [title,content]=slides[n]
 main.innerHTML='<section class="'+(!n?'hero':n===10||n===11?'dense':'')+'" style="--offset:'+(prev>n?-42:42)+'px">'+(n?'<div class="kicker">'+roles[Math.floor(n/3)]+'</div><h2>'+title+'</h2>':'')+content+'</section>'
 main.scrollTop=0;main.querySelectorAll('tbody tr,.cols>div,.branch,.list>div').forEach((el,i)=>el.style.setProperty('--i',i))
 $('#num').innerHTML='<b>'+String(n+1).padStart(2,'0')+'</b> &nbsp;/&nbsp; 15'
 $('#prev').disabled=!n;$('#next').disabled=n===14
 Array.from($('#progress').children).forEach((b,i)=>b.classList.toggle('on',i<=n))
 Array.from($('#links').children).forEach((b,i)=>b.classList.toggle('here',i===n))
 history.replaceState(null,'','#'+(n+1))
}
slides.forEach(([a],i)=>{for(let k of ['#links','#progress']){let b=document.createElement('button');b.title=a;b.setAttribute('aria-label',(i+1)+' '+a);if(k==='#links')b.innerHTML='<b>'+String(i+1).padStart(2,'0')+'</b> '+a;b.onclick=()=>{dialog.close();render(i)};$(k).append(b)}})
$('#menu').onclick=()=>dialog.showModal();$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
$('#prev').onclick=()=>render(current-1);$('#next').onclick=()=>render(current+1)
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{document.body.classList.toggle('compact')}}
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return
 if(e.code==='KeyM'){dialog.open?dialog.close():dialog.showModal();return}
 if(dialog.open)return
 if(e.code==='Escape')document.body.classList.remove('compact')
 if(e.code==='KeyF')$('#full').click()
 const keys={Space:current+1,ArrowRight:current+1,ArrowLeft:current-1,PageDown:current+1,PageUp:current-1,Home:0,End:14}
 if(e.code in keys){e.preventDefault();render(keys[e.code])}
})
let start
main.ontouchstart=e=>{start=e.target.closest('.scroll,.bars')?.scrollWidth>main.clientWidth*.89?null:e.touches[0]}
main.ontouchend=e=>{if(!start)return;let p=e.changedTouches[0],dx=start.clientX-p.clientX;if(Math.abs(dx)>Math.max(52,1.4*Math.abs(p.clientY-start.clientY)))render(current+Math.sign(dx))}
onhashchange=()=>render((parseInt(location.hash.slice(1))||1)-1);onhashchange()
