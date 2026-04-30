/**
 * Medical Storytelling Interactive Website Logic
 * Theme: Intraoperative Bronchospasm & EtCO2
 */

const quizData = [
    {
        question: "潮氣末二氧化碳分壓（End-tidal CO2, PETCO2）測量儀可以偵測病患吐氣末端氣體中二氧化碳分壓來進行呼吸監測。下列何者最不可能是手術麻醉期間突發性潮氣末二氧化碳分壓銳減的病因？",
        options: ["(A) 呼吸管脫落", "(B) 過度換氣", "(C) 心輸出量突減", "(D) 呼吸道阻塞"],
        answer: 1, // B
        explanation: "正確答案為 (B)。「過度換氣」通常導致 EtCO2 逐漸下降，而非「突發性銳減」。(A) 呼吸管脫落、(C) 心輸出量驟降、(D) 嚴重的氣道阻塞或肺栓塞，都較容易引起 EtCO2 的快速下降。"
    },
    {
        question: "下列全身麻醉劑中，何者的化學結構類似 phencyclidine（PCP），容易引起惡夢及類神經異常現象？",
        options: ["(A) Propofol", "(B) Fentanyl", "(C) Etomidate", "(D) Ketamine"],
        answer: 3, // D
        explanation: "正確答案為 (D)。Ketamine 在化學結構上是 PCP 的衍生物，具有分離性麻醉 (Dissociative Anesthesia) 的特性，臨床上常見副作用包括惡夢及譫妄 (Emergence delirium)。"
    },
    {
        question: "你正為一位成年病患急救，若能維持呼氣末之二氧化碳分壓（PETCO2）處於以下何種數值，表示心肺復甦術品質「無法」接受？",
        options: ["(A) > 20 mmHg", "(B) 15 mmHg", "(C) 12 mmHg", "(D) < 10 mmHg"],
        answer: 3, // D
        explanation: "正確答案為 (D)。PETCO2 應維持在 10-20 mmHg 以上才表示 CPR 品質可以接受；若低於 10 mmHg，通常代表按壓深度或頻率不足，或心輸出量極低。"
    },
    {
        question: "Beta-adrenergic blocking agents 眼藥水如 0.5% Timolol maleate，常用於降低眼壓，但病人有下列何種疾病時絕對不能使用（major contraindication）？",
        options: ["(A) 腦中風", "(B) 氣喘", "(C) 高血壓", "(D) 糖尿病"],
        answer: 1, // B
        explanation: "正確答案為 (B)。Beta-blocker（如 Timolol）會抑制支氣管上的 β2 受器，導致平滑肌收縮，對於有氣喘 (Asthma) 或支氣管痙攣病史的病人是絕對禁忌。"
    }
];

// Initialize Quiz
const quizContainer = document.getElementById('quiz-container');
quizData.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'quiz-card';
    card.innerHTML = `
        <div class="question-text">
            <h3>問題 ${index + 1}</h3>
            <p>${item.question}</p>
        </div>
        <div class="options-list" id="q${index}-options">
            ${item.options.map((opt, i) => `
                <button class="option-btn" onclick="selectOption(${index}, ${i})">${opt}</button>
            `).join('')}
        </div>
        <div class="explanation-box" id="q${index}-exp">
            <strong>✅ 詳解與答案：</strong><br>
            ${item.explanation}
        </div>
    `;
    quizContainer.appendChild(card);
});

let userAnswers = new Array(quizData.length).fill(null);

window.selectOption = (qIdx, oIdx) => {
    userAnswers[qIdx] = oIdx;
    const btns = document.getElementById(`q${qIdx}-options`).querySelectorAll('.option-btn');
    btns.forEach((btn, i) => {
        btn.classList.toggle('selected', i === oIdx);
    });
};

document.getElementById('submit-quiz').addEventListener('click', () => {
    quizData.forEach((item, index) => {
        const expBox = document.getElementById(`q${index}-exp`);
        expBox.style.display = 'block';
        const btns = document.getElementById(`q${index}-options`).querySelectorAll('.option-btn');
        btns.forEach((btn, i) => {
            if (i === item.answer) {
                btn.style.background = '#2ecc71';
                btn.style.color = '#000';
            }
            if (userAnswers[index] === i && i !== item.answer) {
                btn.style.background = '#ff4d4d';
                btn.style.color = '#fff';
            }
        });
    });
    // Smooth scroll to top of quiz to see results
    document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
});

// Scrollytelling Intersection Observer
const options = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const step = parseInt(entry.target.dataset.step);
            updateVisuals(step);
            entry.target.classList.add('active');
        } else {
            entry.target.classList.remove('active');
        }
    });
}, options);

document.querySelectorAll('.step').forEach(step => {
    observer.observe(step);
});

function updateVisuals(step) {
    const visuals = document.querySelectorAll('.visual-content');
    visuals.forEach(v => v.classList.remove('active'));

    if (step === 0) {
        document.getElementById('visual-hero').classList.add('active');
    } else if (step === 1 || step === 2) {
        document.getElementById('visual-monitor').classList.add('active');
        animateMonitor(step);
    } else if (step === 3) {
        document.getElementById('visual-anatomy').classList.add('active');
    }
}

function animateMonitor(step) {
    const path = document.getElementById('waveform-path');
    const spo2 = document.getElementById('spo2-val');
    const etco2 = document.getElementById('etco2-val');

    if (step === 1) {
        // Normal to Shark-fin transition
        // Path d: M (Move) L (Line) Q (Quadratic Curve for the slope)
        path.setAttribute('d', 'M 0 150 L 50 150 L 120 50 Q 150 50 200 150 L 300 150 L 370 50 Q 400 50 450 150 L 550 150'); 
        spo2.innerText = "92";
        etco2.innerText = "42";
        spo2.classList.remove('critical');
    } else if (step === 2) {
        // Critical stage
        spo2.innerText = "82";
        etco2.innerText = "48";
        spo2.classList.add('critical');
    }
}
