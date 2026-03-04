document.addEventListener('DOMContentLoaded',()=>{
  // mobile menu toggle
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.site-nav');
 
  toggle && toggle.addEventListener('click',()=>{
    nav.classList.toggle('open');
    const isOpen = nav.classList.contains('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // set current year
  const yearEl=document.getElementById('year');
  yearEl && (yearEl.textContent=new Date().getFullYear());

  // compute next service highlight
  const events=[
    {day:0,name:'Sunday Service',time:'10:00'},
    {day:2,name:'Discipleship Classes',time:'18:00'},
    {day:3,name:'Youth (Online)',time:'18:00'},
    {day:4,name:'Deliverance Service',time:'18:00'}
  ];

  function getNextService(){
    const now=new Date();
    const today=now.getDay();
    // find first event today or later in week
    for(let offset=0;offset<7;offset++){
      const d=(today+offset)%7;
      const ev=events.find(e=>e.day===d);
      if(ev){
        const displayDay=new Date(now.getFullYear(),now.getMonth(),now.getDate()+offset);
        return {ev,displayDay};
      }
    }
    return null;
  }

  const next=getNextService();
  const ns=document.getElementById('nextService');
  if(next && ns){
    const opts={weekday:'long',month:'short',day:'numeric'};
    ns.textContent=`Next: ${next.ev.name} — ${next.displayDay.toLocaleDateString(undefined,opts)} at ${next.ev.time}`;
  }

  // highlight today's events in schedule
  const mapDayName={0:'sun',1:'mon',2:'tue',3:'wed',4:'thu',5:'fri',6:'sat'};
  const todayEl = document.querySelector(`[data-day="${mapDayName[new Date().getDay()]}"]`);
  if(todayEl) todayEl.classList.add('highlight');
});
// fade-in on scroll
const revealEls = document.querySelectorAll('.reveal');

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      io.unobserve(entry.target); // animate once, then stop watching
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => io.observe(el));