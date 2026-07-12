'use client';
import { useState } from 'react';

const places = [
  {name:'Архыз', text:'Современная курортная инфраструктура, трансфер и площадки для камерных и средних мероприятий.'},
  {name:'Домбай', text:'Легендарная горная панорама, отели и насыщенная программа восстановления после конференции.'},
  {name:'Другой регион', text:'Если запросу нужен больший зал или иная логистика, предложим подходящую альтернативу.'}
];

export default function Home(){
  const [sent,setSent]=useState(false);
  function submit(e){e.preventDefault();setSent(true);}
  return <main>
    <section className="hero">
      <nav><a className="brand" href="#top"><span>▲</span> ВЫСОТА МЕДИЦИНЫ</a><div className="links"><a href="#format">Формат</a><a href="#places">Локации</a><a href="#brief">Обсудить проект</a></div></nav>
      <div className="heroShade" />
      <div className="heroContent" id="top"><div className="eyebrow">Медицинские конференции · Кавказ</div><h1>Решения рождаются<br/>на другой высоте</h1><p>Организуем профессиональные медицинские события в горах — с сильной деловой программой, продуманной логистикой и восстановлением на природе.</p><div className="actions"><a className="primary" href="#brief">Рассказать о конференции <span>↗</span></a><a className="secondary" href="#format">Как это работает ↓</a></div></div>
      <div className="heroFoot"><span>Домбай</span><i/><span>Архыз</span><i/><span>Карачаево-Черкесия</span></div>
    </section>

    <section className="intro" id="format"><div className="kicker">Не просто смена декораций</div><h2>Конференция, после которой<br/>становится легче дышать</h2><p className="lead">Мы соединяем профессиональную среду и оздоровительный потенциал Кавказа. Днём — доклады, дискуссии и встречи. После — треккинг, маршруты с гидом и знакомство с регионом.</p><div className="features">
      <article><b>01</b><h3>Деловая часть</h3><p>Подбираем зал, оборудование, проживание, питание и трансфер под формат события.</p></article>
      <article><b>02</b><h3>Горная программа</h3><p>Проектируем безопасный треккинг и познавательные маршруты с учётом состава группы.</p></article>
      <article><b>03</b><h3>Один координатор</h3><p>Проверяем реализуемость, собираем подрядчиков и ведём проект от брифа до отъезда.</p></article>
    </div></section>

    <section className="places" id="places"><div><div className="kicker light">География возможностей</div><h2>Локация следует<br/>за задачей</h2></div><div className="placeList">{places.map((p,i)=><article key={p.name}><span>0{i+1}</span><div><h3>{p.name}</h3><p>{p.text}</p></div><b>↗</b></article>)}</div></section>

    <section className="quote"><p>«Сначала определим масштаб и требования. Если выбранная площадка не подходит, честно скажем об этом и предложим рабочий вариант».</p><span>— Принцип работы команды</span></section>

    <section className="brief" id="brief"><div className="briefCopy"><div className="kicker">Первый шаг</div><h2>Расскажите о вашей конференции</h2><p>Короткого брифа достаточно, чтобы мы оценили площадки, логистику и предложили следующий шаг.</p><ul><li>Ответим по реализуемости формата</li><li>Предложим локацию под масштаб</li><li>Обозначим, какие данные нужны для расчёта</li></ul></div>
      {sent ? <div className="success"><div>✓</div><h3>Бриф принят</h3><p>Спасибо. Мы изучим параметры события и свяжемся с вами, чтобы уточнить детали.</p><button onClick={()=>setSent(false)}>Отправить другой бриф</button></div> : <form onSubmit={submit}><div className="row"><label>Имя и организация<input required name="name" placeholder="Например, Анна · Клиника Мед+"/></label><label>Рабочая почта<input required type="email" name="email" placeholder="name@company.ru"/></label></div><div className="row"><label>Планируемое число участников<select name="size" defaultValue=""><option value="" disabled>Выберите диапазон</option><option>до 50</option><option>50–150</option><option>150–300</option><option>300–500</option><option>более 500</option></select></label><label>Предпочтительная локация<select name="place" defaultValue=""><option value="" disabled>Пока не определились</option><option>Архыз</option><option>Домбай</option><option>Другая</option></select></label></div><label>Что вы хотите провести?<textarea required name="message" placeholder="Формат, предполагаемые даты, длительность, требования к залу и программе…"/></label><label className="check"><input required type="checkbox"/> <span>Согласен на обработку данных для ответа на заявку</span></label><button className="submit">Отправить бриф <span>↗</span></button></form>}
    </section>
    <footer><a className="brand" href="#top"><span>▲</span> ВЫСОТА МЕДИЦИНЫ</a><p>Медицинские события там, где работа встречается с восстановлением.</p><a href="#brief">Обсудить проект ↗</a></footer>
  </main>
}
