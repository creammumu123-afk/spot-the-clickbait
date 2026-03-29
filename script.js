const correctSound = new Audio('เสียงถูก.mp3'); 

const allQuestions = [
    { text: "3 ขั้นตอนหน้าขาวเนียนใส", image: "รูป3ขั้นตอนหน้าขาว.PNG", answer: true, explain: "ใช้คำจูงใจและปกปิดเนื้อหา เป็นลักษณะของ Clickbait" },
    { text: "เปิด 3 ขั้นตอนการลงทะเบียนรับเงินคืนประกันไฟฟ้า", image: "รูป3ขั้นตอนลงทะเบียน.PNG", answer: false, explain: "บอกเนื้อหาชัดเจน ไม่ได้ล่อให้คลิกด้วยความสงสัย" },
    { text: "ชาวเน็ตแห่แชร์! วิธีรวยทางลัด ทำได้จริงไม่จกตา", image: "รูป3ทางลัดรวยไว้.PNG", answer: true, explain: "ใช้คำดึงดูดและอ้างกระแสสังคม เป็น Clickbait" },
    { text: "8 วิธีรับมือเมื่ออุณหภูมิร่างกายสูงเกินไปในช่วงหน้าร้อน", image: "รูป8วิธีอุณหภูมิสูง.webp", answer: false, explain: "เป็นการให้ข้อมูลที่เป็นประโยชน์ ไม่มีการปิดบังเนื้อหา" },
    { text: "เตือนภัย มิจฉาชีพส่ง SMS ปลอมระบาด อย่ากด!", image: "รูปsmsปลอม.PNG", answer: false, explain: "ข่าวแจ้งเตือนภัยที่มีเนื้อหาชัดเจนเพื่อป้องกันมิจฉาชีพ" },
    { text: "มท. แจ้งข่าวประชาสัมพันธ์ มาตรการช่วยเหลือประชาชน", image: "รูปกระทรวงมหาดไทย.PNG", answer: false, explain: "เป็นการประชาสัมพันธ์ข่าวสารราชการที่เป็นข้อเท็จจริง" },
    { text: "ช็อก! 3 อาหารอันตราย กินแล้วเสี่ยงเป็นมะเร็งปอด", image: "รูปช็อก3อาหาร.webp", answer: true, explain: "ใช้คำรุนแรงกระตุ้นอารมณ์และปกปิดข้อมูลเพื่อล่อให้คลิก" },
    { text: "เช็กด่วน! ใครที่มีอาการแบบนี้ระวังเป็นโรคร้ายไม่รู้ตัว", image: "รูปเช็กด่วน.webp", answer: true, explain: "ใช้คำว่า 'เช็กด่วน' และสร้างความกลัวเพื่อให้คนกังวลจนต้องกดดู" },
    { text: "ช็อกทั้งวงาร! ดาราดังซุ่มแต่งงานเงียบ?", image: "รูปดารา.PNG", answer: true, explain: "ใช้เทคนิค Curiosity Gap เพื่อให้คนอยากรู้เรื่องส่วนตัว" },
    { text: "ทริคคืนชีพข้าวเย็นให้กลับมานุ่มเหมือนหุงใหม่ใน 1 นาที", image: "รูปทริคคืนชีพข้าวเย็น.webp", answer: false, explain: "บอกเคล็ดลับที่มีประโยชน์ชัดเจน ไม่ได้ปิดบังข้อมูล" },
    { text: "ตะลึง! พบเจอนกยักษ์ตัวเป็นๆ กลางถนน ไม่เชื่อสายตา!", image: "รูปนกยักต์ตัวเป็นๆ.webp", answer: true, explain: "ใช้คำเว่อร์เกินจริงเพื่อเรียกร้องความสนใจ" },
    { text: "นาทีเฉียดตาย! นักท่องเที่ยวผวาเจองูเลื้อยผ่านคอ ณ ห้องพักโรงแรม", image: "รูปนาทีเฉียดตาย.PNG", answer: false, explain: "รายงานเหตุการณ์อุบัติเหตุตามข้อเท็จจริง" },
    { text: "อวสานอาหารเย็น! เจอสิ่งนี้ในจานข้าว แทบอ้วก!!", image: "รูปเมนูขนลุก.PNG", answer: true, explain: "ใช้คำรุนแรงและปิดบัง 'สิ่งนี้' เพื่อเพิ่มยอดคลิก" },
    { text: "คุณจะไม่เชื่อแน่! แค่กินสิ่งนี้พุงยุบทันทีใน 1 คืน", image: "รูปลดพุง.PNG", answer: true, explain: "อวดอ้างสรรพคุณเกินจริง เป็น Clickbait สายสุขภาพ" },
    { text: "วิธีล้างมือที่ถูกต้อง 6 ขั้นตอน เพื่อป้องกันเชื้อโรค", image: "รูปวีธีล้างมือ.PNG", answer: false, explain: "แนะนำสุขอนามัยที่เป็นประโยชน์ต่อสาธารณะ" },
    { text: "กรมอุตุฯ ประกาศเตือน ฝนตกหนักหลายพื้นที่", image: "รูปอุตุเตือน.PNG", answer: false, explain: "แจ้งเตือนภัยธรรมชาติที่เป็นข้อเท็จจริง" }
];

let gameQuestions = [];
let current = 0;
let score = 0;
let userAnswers = [];

function playSound(type) {
    if (type === 'correct') {
        correctSound.currentTime = 0;
        correctSound.play().catch(e => console.log("Audio failed"));
    } else {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(110, audioCtx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.4);
        osc.start(); osc.stop(audioCtx.currentTime + 0.4);
    }
}

function createBgSymbols() {
    const bg = document.getElementById('bg-symbols');
    if(!bg) return;
    for (let i = 0; i < 15; i++) {
        const span = document.createElement('span');
        span.innerText = '?'; span.className = 'floating-q';
        span.style.left = Math.random() * 100 + 'vw';
        span.style.animationDuration = (Math.random() * 3 + 2) + 's';
        span.style.animationDelay = Math.random() * 5 + 's';
        bg.appendChild(span);
    }
}
createBgSymbols();

function startGame() {
    current = 0; score = 0; userAnswers = [];
    gameQuestions = [...allQuestions].sort(() => Math.random() - 0.5).slice(0, 10);
    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");
    showQuestion();
}

function showQuestion() {
    const q = gameQuestions[current];
    const questionText = document.getElementById("question-text");
    const qImage = document.getElementById("quiz-image");

    document.getElementById("current-idx").innerText = current + 1;
    
    questionText.innerText = q.text;
    questionText.classList.remove("fade-in-text");
    void questionText.offsetWidth; 
    questionText.classList.add("fade-in-text");
    
    if (q.image) {
        qImage.src = q.image;
        // ลบการซ่อนรูปภาพออก
        qImage.style.display = "block";
        qImage.classList.remove("fade-in-text");
        void qImage.offsetWidth;
        qImage.classList.add("fade-in-text");
    }
    
    document.getElementById("choices-area").classList.remove("hidden");
    document.getElementById("feedback-area").classList.add("hidden");
    document.getElementById("progress-fill").style.width = ((current + 1) / 10) * 100 + "%";
}

function answer(choice) {
    const q = gameQuestions[current];
    const isCorrect = (choice === q.answer);
    document.getElementById("choices-area").classList.add("hidden");
    document.getElementById("feedback-area").classList.remove("hidden");
    userAnswers.push({ text: q.text, correct: isCorrect });

    const pill = document.getElementById("status-pill");
    if (isCorrect) {
        score++; playSound('correct');
        pill.innerText = "✔ ถูกต้อง!";
        pill.style.background = "var(--success-green)";
        confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 } });
    } else {
        playSound('wrong');
        pill.innerText = "❌ ผิดไปนิดนะ";
        pill.style.background = "var(--error-red)";
    }
    document.getElementById("explain-text").innerText = q.explain;
}

function nextQuestion() {
    current++;
    if (current < 10) showQuestion();
    else endGame();
}

function endGame() {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");
    document.getElementById("total-score").innerText = score;
    const rankName = document.getElementById("rank-name");
    if (score === 10) rankName.innerText = "เซียนส่องคลิกเบต 🏆";
    else if (score >= 7) rankName.innerText = "นักสืบสายตาเทพ 🕵️‍♂️";
    else if (score >= 4) rankName.innerText = "นักสืบฝึกหัด 🔍";
    else rankName.innerText = "มือใหม่หัดส่อง 🐣";
    
    document.getElementById("answer-summary").innerHTML = userAnswers.map((ans, i) => `
        <div class="summary-item">
            <span>${ans.correct ? '✅' : '❌'}</span> ข้อ ${i+1}: ${ans.text}
        </div>
    `).join('');
}

function restartGame() { startGame(); }