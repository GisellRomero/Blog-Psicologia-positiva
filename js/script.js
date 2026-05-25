/* ===========================================
   PSICOLOGÍA POSITIVA — Interactividad
   =========================================== */

// ===== DATA =====
const permaData = {
    P: {
        title: 'P — Positive Emotions',
        desc: 'Emociones positivas: alegría, gratitud, serenidad, interés, esperanza, orgullo, diversión, inspiración, asombro y amor. Son combustible psicológico que amplía nuestro repertorio de pensamiento y acción (Fredrickson, 2001).',
        sport: 'En el deporte: rituales post-victoria, celebración de pequeños logros, cultura de reconocimiento. Un vestuario emocionalmente positivo construye recursos para futuros desafíos.',
        color: '#fa709a'
    },
    E: {
        title: 'E — Engagement (Flujo)',
        desc: 'Compromiso o flujo: la experiencia de estar plenamente absorbido en una actividad desafiante que pone a prueba las propias habilidades. Concepto desarrollado por Csikszentmihalyi (1990).',
        sport: 'En el deporte: diseñar entrenamientos donde el desafío iguale a la habilidad del atleta. El flow predice rendimiento óptimo y disfrute sostenido en la práctica deportiva.',
        color: '#f5576c'
    },
    R: {
        title: 'R — Relationships',
        desc: 'Relaciones positivas: los vínculos sociales significativos que nutren el bienestar. El ser humano es constitutivamente social, y el florecimiento ocurre en el contexto de relaciones con otros.',
        sport: 'En el deporte: cohesión del equipo, relación entrenador-atleta, vínculos con la comunidad. Las relaciones positivas son el predictor más robusto del compromiso a largo plazo en organizaciones deportivas.',
        color: '#4facfe'
    },
    M: {
        title: 'M — Meaning (Sentido)',
        desc: 'Pertenecer y servir a algo que va más allá del yo individual. Tomado en parte de Viktor Frankl, este elemento conecta con la necesidad humana de propósito y trascendencia.',
        sport: 'En el deporte: conectar el esfuerzo del atleta con valores más grandes (representar a la comunidad, inspirar a otros, dejar un legado). El sentido sostiene la motivación cuando las recompensas externas fallan.',
        color: '#43e97b'
    },
    A: {
        title: 'A — Accomplishment (Logro)',
        desc: 'La búsqueda de metas y el logro por sí mismo, independientemente de si produce emociones positivas. Reconoce que las personas valoran logros incluso cuando no maximizan placer.',
        sport: 'En el deporte: establecimiento de metas SMART, reconocimiento de hitos de proceso (no solo resultados), cultura del progreso continuo. El logro percibido alimenta la autoeficacia.',
        color: '#667eea'
    }
};

const viaData = {
    sabiduria: {
        title: 'Sabiduría y conocimiento',
        desc: 'Fortalezas cognitivas que implican adquirir y usar el conocimiento.',
        strengths: ['Creatividad', 'Curiosidad', 'Apertura mental', 'Amor por el aprendizaje', 'Perspectiva']
    },
    coraje: {
        title: 'Coraje',
        desc: 'Fortalezas emocionales que implican la voluntad de alcanzar metas frente a la oposición externa o interna.',
        strengths: ['Valentía', 'Persistencia', 'Integridad', 'Vitalidad']
    },
    humanidad: {
        title: 'Humanidad',
        desc: 'Fortalezas interpersonales que implican cuidar y hacerse amigo de otros.',
        strengths: ['Amor', 'Bondad', 'Inteligencia social']
    },
    justicia: {
        title: 'Justicia',
        desc: 'Fortalezas cívicas que subyacen a una vida comunitaria saludable.',
        strengths: ['Ciudadanía', 'Imparcialidad', 'Liderazgo']
    },
    templanza: {
        title: 'Templanza',
        desc: 'Fortalezas que protegen contra los excesos.',
        strengths: ['Perdón', 'Humildad', 'Prudencia', 'Autorregulación']
    },
    trascendencia: {
        title: 'Trascendencia',
        desc: 'Fortalezas que forjan conexiones con el universo más amplio y proporcionan significado.',
        strengths: ['Apreciación de la belleza', 'Gratitud', 'Esperanza', 'Humor', 'Espiritualidad']
    }
};

const quizQuestions = [
    {
        q: '¿Quién es considerado el fundador formal de la psicología positiva?',
        options: ['Sigmund Freud', 'Martin Seligman', 'Carl Rogers', 'Viktor Frankl'],
        correct: 1,
        explain: 'Martin Seligman propuso este nuevo enfoque en 1998 cuando asumió la presidencia de la APA.'
    },
    {
        q: 'El modelo PERMA NO incluye uno de los siguientes elementos:',
        options: ['Emociones positivas', 'Relaciones', 'Riqueza', 'Sentido'],
        correct: 2,
        explain: 'PERMA: Positive emotions, Engagement, Relationships, Meaning, Accomplishment. La riqueza no es un componente.'
    },
    {
        q: 'Según Lyubomirsky et al. (2005), ¿qué porcentaje de la felicidad depende de actividades intencionales?',
        options: ['10%', '25%', '40%', '50%'],
        correct: 2,
        explain: 'El 40% depende de actividades intencionales; 50% genética y 10% circunstancias. Este es el margen que la psicología positiva busca potenciar.'
    },
    {
        q: 'El estado de "flow" ocurre cuando:',
        options: [
            'La tarea es muy fácil',
            'El desafío supera ampliamente la habilidad',
            'El nivel de desafío iguala al de habilidad',
            'No hay metas claras'
        ],
        correct: 2,
        explain: 'Csikszentmihalyi describió el flow como el balance entre desafío y habilidad. Si el desafío es muy alto, hay ansiedad; si es muy bajo, aburrimiento.'
    },
    {
        q: 'La clasificación VIA contiene:',
        options: ['12 fortalezas en 3 virtudes', '24 fortalezas en 6 virtudes', '32 fortalezas en 8 virtudes', '50 fortalezas'],
        correct: 1,
        explain: 'Peterson y Seligman (2004) clasificaron 24 fortalezas del carácter en 6 virtudes universales.'
    },
    {
        q: '¿Cuál de estas intervenciones tiene mayor impacto sostenido en bienestar según Seligman et al. (2005)?',
        options: ['Pensar positivo', 'Carta y visita de gratitud', 'Ver televisión', 'Comprar regalos'],
        correct: 1,
        explain: 'La carta de gratitud leída en persona produce uno de los mayores incrementos de bienestar, con efectos que perduran semanas.'
    },
    {
        q: 'La psicología positiva se diferencia del "pensamiento positivo" porque:',
        options: [
            'Es más simple',
            'Ignora la ciencia',
            'Es una ciencia rigurosa basada en evidencia',
            'Sólo aplica a deportistas'
        ],
        correct: 2,
        explain: 'Seligman critica explícitamente el pensamiento positivo simplista. La psicología positiva es una subdisciplina científica con métodos empíricos.'
    }
];

// ===== UTILIDADES =====
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

// ===== NAVEGACIÓN =====
const navToggle = $('#navToggle');
const navMenu = $('#navMenu');
const navbar = $('#navbar');
const scrollProgress = $('#scrollProgress');
const topBtn = $('#topBtn');

navToggle?.addEventListener('click', () => navMenu.classList.toggle('open'));
$$('.nav-menu a').forEach(a => a.addEventListener('click', () => navMenu.classList.remove('open')));

window.addEventListener('scroll', () => {
    const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    scrollProgress.style.width = scrolled + '%';
    if (window.scrollY > 80) {
        navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.06)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    topBtn.classList.toggle('show', window.scrollY > 500);
});

topBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== HERO STATS — contadores =====
const animateCounter = (el) => {
    const target = parseInt(el.dataset.target);
    const duration = 1500;
    const startTime = performance.now();
    const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
};

const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            animateCounter(e.target);
            statObserver.unobserve(e.target);
        }
    });
}, { threshold: 0.5 });
$$('.stat-number').forEach(s => statObserver.observe(s));

// ===== REVEAL ON SCROLL =====
const revealEls = $$('.section-header, .rep-card, .form-card, .timeline-item, .resource-block, .download-card, .quote-card');
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            revealObserver.unobserve(e.target);
        }
    });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

// ===== TABS CONCEPTOS =====
$$('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const idx = btn.dataset.tab;
        $$('.tab-btn').forEach(b => b.classList.remove('active'));
        $$('.tab-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        $(`.tab-panel[data-panel="${idx}"]`).classList.add('active');
    });
});

// ===== PERMA INTERACTIVO =====
const permaInfo = $('#permaInfo');
const renderPerma = (key) => {
    const d = permaData[key];
    permaInfo.innerHTML = `
        <h3><span class="perma-letter" style="background:${d.color}">${key}</span>${d.title.replace(/^[A-Z]\s—\s/, '')}</h3>
        <p>${d.desc}</p>
        <div class="sport-context">
            <strong>🏃 Aplicación deportiva: </strong>${d.sport.replace('En el deporte: ', '')}
        </div>
    `;
};
renderPerma('P');
$$('.perma-petal').forEach(btn => {
    btn.addEventListener('click', () => {
        $$('.perma-petal').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderPerma(btn.dataset.perma);
    });
});

// ===== COMPETENCIAS BARRAS =====
const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            $$('.bar-fill').forEach(b => {
                b.style.width = b.dataset.value + '%';
            });
            barObserver.disconnect();
        }
    });
}, { threshold: 0.3 });
const barWrap = $('.competencies');
if (barWrap) barObserver.observe(barWrap);

// ===== FLOW TOOL =====
const skillRange = $('#skillRange');
const challengeRange = $('#challengeRange');
const skillVal = $('#skillVal');
const challengeVal = $('#challengeVal');
const flowDot = $('#flowDot');
const flowState = $('#flowState');

const updateFlow = () => {
    const skill = parseInt(skillRange.value);
    const challenge = parseInt(challengeRange.value);
    skillVal.textContent = skill;
    challengeVal.textContent = challenge;

    // Posición en SVG (0..100 → 50..380 X, 350..20 Y)
    const x = 50 + (skill / 100) * 330;
    const y = 350 - (challenge / 100) * 330;
    flowDot.setAttribute('cx', x);
    flowDot.setAttribute('cy', y);

    // Determinar estado
    const diff = challenge - skill;
    let state, desc, color;
    if (Math.abs(diff) <= 15 && skill > 25 && challenge > 25) {
        state = '✨ FLOW';
        desc = 'El deportista está en zona óptima: completamente absorbido en la tarea. Es aquí donde aparece el rendimiento máximo y el aprendizaje más profundo.';
        color = '#43e97b';
    } else if (diff > 15) {
        state = '😰 Ansiedad';
        desc = 'El desafío supera la habilidad. Como administrador deportivo: simplifica la tarea o entrena más la habilidad antes de exponer al atleta.';
        color = '#fa709a';
    } else if (diff < -15) {
        state = '😴 Aburrimiento';
        desc = 'La tarea es demasiado fácil. Aumenta el nivel de desafío o introduce nuevos elementos para mantener el compromiso del atleta.';
        color = '#667eea';
    } else {
        state = '⚖️ Apatía / Equilibrio bajo';
        desc = 'Ni desafío ni habilidad suficientes. Necesario activar al deportista con metas más significativas.';
        color = '#718096';
    }
    flowState.innerHTML = `
        <strong>Estado: </strong><span style="color:${color}">${state}</span>
        <p>${desc}</p>
    `;
    flowDot.setAttribute('fill', color);
};
skillRange?.addEventListener('input', updateFlow);
challengeRange?.addEventListener('input', updateFlow);
updateFlow();

// ===== VIA STRENGTHS =====
const viaStrengths = $('#viaStrengths');
const renderVia = (key) => {
    const v = viaData[key];
    viaStrengths.innerHTML = `
        <h4>${v.title}</h4>
        <p>${v.desc}</p>
        <ul class="strength-list">
            ${v.strengths.map(s => `<li>${s}</li>`).join('')}
        </ul>
    `;
};
renderVia('sabiduria');
$$('.virtue-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        $$('.virtue-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderVia(btn.dataset.virtue);
    });
});

// ===== QUIZ =====
const quizContent = $('#quizContent');
const quizBar = $('#quizBar');
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

const renderQuiz = () => {
    if (quizIndex >= quizQuestions.length) {
        renderQuizResult();
        return;
    }
    const q = quizQuestions[quizIndex];
    quizBar.style.width = ((quizIndex / quizQuestions.length) * 100) + '%';
    quizAnswered = false;
    quizContent.innerHTML = `
        <p class="quiz-question">
            <span class="quiz-question-num">${quizIndex + 1}/${quizQuestions.length}.</span>${q.q}
        </p>
        <div class="quiz-options">
            ${q.options.map((opt, i) => `
                <button class="quiz-option" data-i="${i}">${opt}</button>
            `).join('')}
        </div>
    `;
    $$('.quiz-option', quizContent).forEach(btn => {
        btn.addEventListener('click', () => handleQuizAnswer(btn, q));
    });
};

const handleQuizAnswer = (btn, q) => {
    if (quizAnswered) return;
    quizAnswered = true;
    const chosen = parseInt(btn.dataset.i);
    if (chosen === q.correct) {
        btn.classList.add('correct');
        quizScore++;
    } else {
        btn.classList.add('wrong');
        $$(`.quiz-option`, quizContent)[q.correct].classList.add('correct');
    }
    $$('.quiz-option', quizContent).forEach(b => b.disabled = true);
    const exp = document.createElement('div');
    exp.className = 'quiz-explanation';
    exp.innerHTML = `<strong>💡 </strong>${q.explain}`;
    quizContent.appendChild(exp);
    const next = document.createElement('button');
    next.className = 'quiz-next';
    next.textContent = quizIndex === quizQuestions.length - 1 ? 'Ver resultados →' : 'Siguiente pregunta →';
    next.addEventListener('click', () => { quizIndex++; renderQuiz(); });
    quizContent.appendChild(next);
};

const renderQuizResult = () => {
    quizBar.style.width = '100%';
    const pct = Math.round((quizScore / quizQuestions.length) * 100);
    let msg;
    if (pct === 100) msg = '🌟 ¡Excelente! Dominas los conceptos clave de la psicología positiva.';
    else if (pct >= 70) msg = '👏 ¡Muy bien! Tienes una buena base. Revisa los temas que fallaste.';
    else if (pct >= 50) msg = '💪 Vas por buen camino. Te recomendamos releer los conceptos principales.';
    else msg = '📚 Buen comienzo. Repasa los conceptos en las secciones anteriores y vuelve a intentarlo.';

    quizContent.innerHTML = `
        <div class="quiz-result">
            <div class="score">${quizScore}/${quizQuestions.length}</div>
            <h3>${pct}% correctas</h3>
            <p>${msg}</p>
            <button class="quiz-next" id="restartQuiz">Reiniciar quiz</button>
        </div>
    `;
    $('#restartQuiz').addEventListener('click', () => {
        quizIndex = 0;
        quizScore = 0;
        renderQuiz();
    });
};

renderQuiz();

// ===== FAQ =====
$$('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
        const item = q.parentElement;
        const isOpen = item.classList.contains('open');
        $$('.faq-item').forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
    });
});

// ===== PREGUNTAS — almacenamiento local =====
const STORAGE_KEY = 'psicologia_positiva_preguntas';
const questionForm = $('#questionForm');
const questionsContainer = $('#questionsContainer');

const loadQuestions = () => {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch { return []; }
};
const saveQuestions = (qs) => localStorage.setItem(STORAGE_KEY, JSON.stringify(qs));

const renderQuestions = () => {
    const qs = loadQuestions();
    if (qs.length === 0) {
        questionsContainer.innerHTML = '<p class="empty-state">Aún no hay preguntas. ¡Sé el primero en preguntar!</p>';
        return;
    }
    questionsContainer.innerHTML = qs.map((q, i) => `
        <div class="question-item">
            <div class="question-meta">
                <div>
                    <span class="question-author">${escapeHtml(q.name)}</span>
                    ${q.role ? `<span class="question-role">${escapeHtml(q.role)}</span>` : ''}
                </div>
                <span class="question-date">${q.date}</span>
            </div>
            <p class="question-text">${escapeHtml(q.text)}</p>
            <a href="#" class="question-delete" data-i="${i}">Eliminar</a>
        </div>
    `).join('');
    $$('.question-delete').forEach(a => {
        a.addEventListener('click', (e) => {
            e.preventDefault();
            const idx = parseInt(a.dataset.i);
            const qs = loadQuestions();
            qs.splice(idx, 1);
            saveQuestions(qs);
            renderQuestions();
        });
    });
};

const escapeHtml = (s) => {
    const d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
};

questionForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#qName').value.trim();
    const role = $('#qRole').value.trim();
    const text = $('#qText').value.trim();
    if (!name || !text) return;
    const qs = loadQuestions();
    qs.unshift({
        name, role, text,
        date: new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' })
    });
    saveQuestions(qs);
    questionForm.reset();
    renderQuestions();
    questionsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

renderQuestions();

// ===== DESCARGAS — generación de plantillas en texto =====
const downloadFile = (filename, content) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
};

$('#dlGratitud')?.querySelector('button').addEventListener('click', () => {
    const content = `DIARIO DE GRATITUD — DEPORTISTA
=====================================
Nombre: ____________________________
Fecha:  ____________________________
Disciplina: ________________________

INSTRUCCIONES
Cada noche, antes de dormir, escribe 3-5 cosas por las que te sientes
agradecido hoy en relación con tu práctica deportiva, tu equipo o tu vida.

Hoy estoy agradecido por:

1) ______________________________________________________________
   ______________________________________________________________

2) ______________________________________________________________
   ______________________________________________________________

3) ______________________________________________________________
   ______________________________________________________________

4) ______________________________________________________________
   ______________________________________________________________

5) ______________________________________________________________
   ______________________________________________________________

REFLEXIÓN FINAL
¿Qué emoción me genera revisar esta lista?
______________________________________________________________
______________________________________________________________

Basado en Emmons & McCullough (2003).
`;
    downloadFile('diario_de_gratitud.txt', content);
});

$('#dlPerma')?.querySelector('button').addEventListener('click', () => {
    const content = `AUTOEVALUACIÓN PERMA — BIENESTAR DEPORTIVO
==============================================
Nombre del deportista: _______________________
Fecha de aplicación:   _______________________

INSTRUCCIONES
Califica de 0 a 10 cada afirmación según tu experiencia en las últimas 2 semanas.

P — EMOCIONES POSITIVAS
- Experimento alegría durante mis entrenamientos.         [   /10]
- Siento orgullo por mi proceso.                          [   /10]
- Hay gratitud en mi día a día deportivo.                 [   /10]

E — COMPROMISO / FLOW
- Pierdo la noción del tiempo cuando entreno.             [   /10]
- Mis entrenamientos me desafían en mi nivel.             [   /10]
- Me siento absorbido por la actividad.                   [   /10]

R — RELACIONES
- Tengo vínculos significativos en mi equipo.             [   /10]
- Confío en mi entrenador / cuerpo técnico.               [   /10]
- Me siento valorado por los demás.                       [   /10]

M — SENTIDO
- Mi práctica deportiva tiene un propósito mayor.         [   /10]
- Sé por qué hago lo que hago.                            [   /10]
- Aporto algo a otros con mi deporte.                     [   /10]

A — LOGRO
- Me he marcado metas claras este ciclo.                  [   /10]
- He logrado avances visibles.                            [   /10]
- Reconozco mi progreso, no solo los resultados.          [   /10]

PUNTAJE POR DIMENSIÓN (promedio):
P: ___   E: ___   R: ___   M: ___   A: ___

DIMENSIÓN A FORTALECER: ______________________
PLAN DE ACCIÓN:
________________________________________________
________________________________________________

Basado en Seligman (2011). Adaptado al contexto de administración deportiva.
`;
    downloadFile('autoevaluacion_perma.txt', content);
});

$('#dlPlan')?.querySelector('button').addEventListener('click', () => {
    const content = `PLAN DE INTERVENCIÓN POSITIVA — 7 DÍAS
==========================================
Equipo / atleta: _______________________
Administrador: _________________________
Fecha de inicio: _______________________

OBJETIVO
Aplicar las 7 técnicas de Intervención de Psicología Positiva (IPP) durante
una semana en el contexto de la administración deportiva.

DÍA 1 — DIARIO DE GRATITUD
Actividad: cada miembro escribe 3 cosas por las que está agradecido
del entrenamiento de hoy. Tiempo: 5 min al final de la sesión.
Indicador: nº de participantes que completan el ejercicio.

DÍA 2 — CARTA DE GRATITUD
Actividad: cada deportista escribe una carta a alguien que ha influido
positivamente en su carrera (entrenador, padre, compañero).
Recomendar leerla en persona durante la semana.

DÍA 3 — TRES COSAS BUENAS
Actividad: bitácora individual con 3 cosas buenas del día y sus causas.
Sostener durante el resto de la semana.

DÍA 4 — USO NOVEDOSO DE FORTALEZAS
Actividad: aplicar test VIA (viacharacter.org). Cada atleta usa una de
sus 5 fortalezas principales en una situación nueva del entrenamiento.

DÍA 5 — MINDFULNESS Y SABOREO
Actividad: 10 min de respiración consciente antes del entrenamiento.
Ejercicio de saboreo: prolongar conscientemente una experiencia positiva
durante 60 segundos.

DÍA 6 — METAS DE CRECIMIENTO
Actividad: revisar metas y reformularlas en términos de proceso, no de
resultado. Vincular cada meta con un valor personal.

DÍA 7 — BONDAD Y ALTRUISMO
Actividad: cada miembro realiza un acto inesperado de bondad hacia un
compañero de equipo. Cierre grupal con reflexión sobre la experiencia.

EVALUACIÓN
- Aplicar PERMA antes y después de los 7 días.
- Comparar puntajes.
- Identificar dimensiones con mayor cambio.

Basado en Seligman et al. (2005); Lyubomirsky et al. (2005).
`;
    downloadFile('plan_intervencion_7dias.txt', content);
});

console.log('%c✦ Psicología Positiva + Deporte ✦', 'font-size:16px; font-weight:bold; color:#667eea;');
console.log('Blog académico cargado correctamente.');
