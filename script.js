// Garantir que o script rode após o carregamento total
document.addEventListener("DOMContentLoaded", function() {

    let current = 0;
    const chapters = document.querySelectorAll('.chapter');

    // DATAS
    const dateMeeting = new Date('2025-06-07T18:00:00');
    const dateDating = new Date('2025-10-18T13:30:00');

    // FUNÇÕES DE NAVEGAÇÃO (Globais para o HTML acessar)
    window.nextPage = function() {
        if (current < chapters.length - 1) {
            document.body.classList.remove('silence-active');
            document.getElementById('main-nav').style.opacity = "1";
            current++;
            updatePage();
        }
    };

    window.prevPage = function() {
        if (current > 0) {
            current--;
            updatePage();
        }
    };

    function updatePage() {
        chapters.forEach((c, i) => c.classList.toggle('active', i === current));
        
        const prog = ((current + 1) / chapters.length) * 100;
        document.getElementById('progressBar').style.width = prog + '%';
        document.getElementById('progressText').innerText = `Capítulo ${current + 1} de 9`;

        document.getElementById('prevBtn').style.visibility = (current === 0) ? 'hidden' : 'visible';
        
        const locks = [5, 6, 7]; 
        document.getElementById('nextBtn').style.visibility = (current === chapters.length - 1 || locks.includes(current)) ? 'hidden' : 'visible';

        if(current === 4) startCounters();
        if(current === 6) startQuiz();
        spawnHearts(15);
    }

    // CORAÇÕES
    window.spawnHearts = function(n) {
        const container = document.getElementById('heart-container');
        for(let i=0; i<n; i++){
            const h = document.createElement('div');
            h.className = 'heart';
            h.innerHTML = '❤️';
            h.style.left = Math.random() * 100 + 'vw';
            h.style.fontSize = Math.random() * 20 + 15 + 'px';
            h.style.animationDuration = Math.random() * 3 + 2 + 's';
            container.appendChild(h);
            setTimeout(() => h.remove(), 5000);
        }
    };

    // CONTADORES
    function startCounters() {
        const run = () => {
            const now = new Date();
            document.getElementById('timer-meeting').innerHTML = `<span class="val">${timeString(now - dateMeeting)}</span>`;
            document.getElementById('timer-dating').innerHTML = `<span class="val">${timeString(now - dateDating)}</span>`;
            const prog = Math.min(((now - dateDating) / (365*24*60*60*1000)) * 100, 100);
            document.getElementById('yearFill').style.width = prog + '%';
        };
        setInterval(run, 1000); run();
    }

    function timeString(ms) {
        const d = Math.floor(ms / 86400000);
        const h = Math.floor((ms % 86400000) / 3600000);
        const m = Math.floor((ms % 3600000) / 60000);
        const s = Math.floor((ms % 60000) / 1000);
        return `${d}d ${h}h ${m}m ${s}s`;
    }

    // CAPÍTULO 6 - SILÊNCIO
    window.startSilenceExperience = function() {
        document.body.classList.add('silence-active');
        document.getElementById('silence-init').classList.add('hidden');
        document.getElementById('main-nav').style.opacity = "0";
        spawnHearts(60);
        setTimeout(() => {
            document.getElementById('silence-msg-box').classList.remove('hidden');
        }, 1000);
    };

    // CAPÍTULO 7 - QUIZ
    const quizData = [
        { q: "Qual é minha cor favorita?", o: ["Vinho", "Rosa", "Azul"], a: 1 },
        { q: "Onde foi nosso primeiro encontro?", o: ["Croma Burguer", "Shopping", "Praça"], a: 0 },
        { q: "Qual roupa usei no nosso 1º encontro?", o: ["Vestido preto e jaqueta", "Roupa preta e jaqueta jeans", "Blusa rosa e jaqueta"], a: 1 }
    ];
    let step = 0;

    function startQuiz() {
        const q = quizData[step];
        document.getElementById('quiz-question').innerText = q.q;
        const box = document.getElementById('quiz-options');
        box.innerHTML = '';
        q.o.forEach((opt, i) => {
            const b = document.createElement('button');
            b.className = 'btn-main';
            b.innerText = opt;
            b.onclick = () => {
                if(i === q.a) {
                    step++;
                    if(step < quizData.length) startQuiz();
                    else { box.innerHTML = "<h4>Acertou tudo! ❤️</h4>"; setTimeout(nextPage, 1500); }
                } else { b.style.background = 'black'; setTimeout(() => b.style.background = '', 500); }
            };
            box.appendChild(b);
        });
    }

    // CAPÍTULO 8 - BOTÃO FUJÃO
    const btnNo = document.getElementById('flee-btn');
    btnNo.addEventListener('mouseover', () => {
        btnNo.style.position = 'fixed';
        btnNo.style.left = Math.random() * 80 + 'vw';
        btnNo.style.top = Math.random() * 80 + 'vh';
    });

    window.finalSequence = function() { spawnHearts(100); nextPage(); };

    // Inicializar primeira página
    updatePage();
});