
  // ---------- background stars ----------
  const stage = document.getElementById('stage');
  const starCount = 70;
  for(let i=0;i<starCount;i++){
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random()*2 + 1;
    s.style.width = size+'px';
    s.style.height = size+'px';
    s.style.left = Math.random()*100+'%';
    s.style.top = Math.random()*100+'%';
    s.style.animationDelay = (Math.random()*3.5)+'s';
    stage.appendChild(s);
  }

  // ---------- constellation drawing ----------
  const svg = document.getElementById('constellation');
  const ns = "http://www.w3.org/2000/svg";
  const w = window.innerWidth, h = window.innerHeight;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

  // two anchor points: "her" (left) and "you" (right), plus points added as she progresses
  const points = [
    {x: w*0.22, y: h*0.30, label: 'M'},
    {x: w*0.30, y: h*0.62, label: ''},
    {x: w*0.55, y: h*0.75, label: ''},
    {x: w*0.72, y: h*0.40, label: ''},
    {x: w*0.78, y: h*0.24, label: 'tú'}
  ];

  function drawPoint(p, delay){
    const c = document.createElementNS(ns, 'circle');
    c.setAttribute('cx', p.x);
    c.setAttribute('cy', p.y);
    c.setAttribute('r', 4.5);
    c.setAttribute('fill', '#e8c468');
    c.style.opacity = 0;
    c.style.transition = `opacity 0.8s ease ${delay}ms`;
    svg.appendChild(c);
    requestAnimationFrame(()=> c.style.opacity = 1);
    return c;
  }

  function drawLine(p1, p2, delay){
    const line = document.createElementNS(ns, 'line');
    line.setAttribute('x1', p1.x);
    line.setAttribute('y1', p1.y);
    line.setAttribute('x2', p1.x);
    line.setAttribute('y2', p1.y);
    line.setAttribute('stroke', '#c9b8ff');
    line.setAttribute('stroke-width', '1');
    line.setAttribute('opacity', '0.55');
    svg.appendChild(line);
    setTimeout(()=>{
      line.style.transition = 'x2 1s ease, y2 1s ease';
      line.setAttribute('x2', p2.x);
      line.setAttribute('y2', p2.y);
    }, delay);
  }

  // ---------- message sequence ----------
  const steps = [
    {
      msg: "Hace unos días, en medio de tantos perfiles, apareciste tú.",
      btn: "Sigue tocando ✦"
    },
    {
      msg: "No nos hemos visto en persona todavía, pero desde que empezamos a hablar, algo se sintió distinto, como si mi alma hubiera encontrado una luz en ti .",
      btn: "Una estrella más ✦"
    },
    {
      msg: "Cada mensaje tuyo ha sido como un destello de alegría en mi día, y cada vez que leo tus palabras, siento que nos acercamos un poquito más y mas a esa conexión que nos une.",
      btn: "Casi llegamos ✦"
    },
    {
      msg: "espero que llegue a medellin para hacerte todo los cumplidos que te hecho, por que me gustaria verte y pasar un buen rato contigo ❤️.",
      btn: "Última estrella ✦"
    }
  ];

  let step = 0;
  const msgEl = document.getElementById('msg');
  const btnEl = document.getElementById('mainBtn');
  const dots = document.querySelectorAll('.dot');
  const eyebrow = document.getElementById('eyebrow');
  const titleEl = document.getElementById('title');

  // draw first point immediately
  drawPoint(points[0], 200);

  function updateDots(){
    dots.forEach((d,i)=> d.classList.toggle('active', i <= step));
  }

  function showMessage(text){
    msgEl.classList.remove('show');
    setTimeout(()=>{
      msgEl.textContent = text;
      msgEl.classList.add('show');
    }, 250);
  }

  showMessage("Toca la estrella para empezar");

  btnEl.addEventListener('click', () => {
    if(step === 0){
      eyebrow.textContent = 'un mensaje para';
      titleEl.textContent = 'Mariana';
    }

    if(step < steps.length){
      const s = steps[step];
      showMessage(s.msg);
      btnEl.textContent = '✦ ' + s.btn;

      // draw next point + connecting line
      const p1 = points[step];
      const p2 = points[step+1];
      drawPoint(p2, 400);
      drawLine(p1, p2, 300);

      step++;
      updateDots();
    } else {
      // final step
      finalScreen();
    }
  });

  function finalScreen(){
    btnEl.classList.add('hidden');
    document.getElementById('yesno').classList.remove('hidden');
    document.getElementById('signature').classList.remove('hidden');
    document.getElementById('dots').classList.add('hidden');
    eyebrow.textContent = 'una última cosa';
    titleEl.textContent = '✦';
    showMessage("Preciosa,\nDesde que empezamos a hablar no he podido sacarte de mi cabeza. Me encanta tu forma de ser, esa risa y cómo me contestas. La verdad me tienes interesado de verdad y quiero conocerte más, no solo por chat.\nQuiero ser esa persona que te quite el aburrimiento y te haga sonreír todos los días.¿Me das la oportunidad de demostrártelo? 😌");
  }

  document.getElementById('yesBtn').addEventListener('click', () => {
    // heart burst
    for(let i=0;i<18;i++){
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.textContent = ['✦','♡','✧'][Math.floor(Math.random()*3)];
      heart.style.left = (45 + Math.random()*10) + '%';
      heart.style.bottom = '20%';
      heart.style.color = ['#c9b8ff','#ffb4a2','#e8c468'][Math.floor(Math.random()*3)];
      heart.style.animationDelay = (Math.random()*0.5)+'s';
      stage.appendChild(heart);
      setTimeout(()=> heart.remove(), 3200);
    }
    showMessage("Espero que este mensaje te haga sonreír como vos me haces sonreír a mí. No veo la hora de conocerte más y demostrarte que esto va en serio. TE QUIERO MARIANA ❤️");
    document.getElementById('yesno').classList.add('hidden');
    document.getElementById('replayBtn').classList.remove('hidden');
  });

  document.getElementById('replayBtn').addEventListener('click', () => {
    location.reload();
  });
