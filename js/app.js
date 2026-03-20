document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const screens = {
        start: document.getElementById('start-screen'),
        question: document.getElementById('question-screen'),
        result: document.getElementById('result-screen')
    };
    
    // Start Screen
    const startBtn = document.getElementById('start-btn');
    
    // Question Screen
    const optionsContainer = document.getElementById('options-container');
    const questionText = document.getElementById('question-text');
    const currentQSpan = document.getElementById('current-q');
    const totalQSpan = document.getElementById('total-q');
    const progressFill = document.getElementById('progress-fill');
    
    // Result Screen
    const restartBtn = document.getElementById('restart-btn');
    const secondaryList = document.getElementById('secondary-list');
    
    // --- State ---
    let currentQuestionIndex = 0;
    let scores = {}; // { 'int_general': 5, 'surg_gastro': -2, ... }
    
    // --- Initialization ---
    // パーティクルエフェクトの初期化
    initParticles();
    
    function initScores() {
        scores = {};
        specialtiesData.forEach(sp => {
            scores[sp.id] = 0;
        });
    }

    // --- Screen Transition ---
    function showScreen(screenName) {
        Object.values(screens).forEach(s => s.classList.remove('active'));
        
        // 少し遅延を入れてからアクティブにする（トランジション効果のため）
        setTimeout(() => {
            screens[screenName].classList.add('active');
        }, 50);
    }

    // --- Event Listeners ---
    
    // 診断スタート
    startBtn.addEventListener('click', () => {
        initScores();
        currentQuestionIndex = 0;
        totalQSpan.textContent = questionsData.length;
        renderQuestion();
        showScreen('question');
    });

    // 質問回答
    optionsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-option');
        // ボタン以外がクリックされた場合は無視
        if (!btn) return;
        // 連続クリック防止
        if (btn.classList.contains('disabled')) return;
        
        const value = parseInt(btn.dataset.value, 10);
        const currentQ = questionsData[currentQuestionIndex];
        
        // 一時的に全ボタンを無効化
        const allBtns = optionsContainer.querySelectorAll('.btn-option');
        allBtns.forEach(b => b.classList.add('disabled'));
        
        // スコア加算
        specialtiesData.forEach(sp => {
            if (sp.scores[currentQ.id]) {
                scores[sp.id] += sp.scores[currentQ.id] * value;
            }
        });
        
        currentQuestionIndex++;
        
        // 視覚的フィードバック（ボタン沈み込み）
        btn.style.transform = 'scale(0.95)';
        btn.style.background = 'rgba(255,255,255,0.15)';
        
        setTimeout(() => {
            btn.style.transform = '';
            btn.style.background = '';
            allBtns.forEach(b => b.classList.remove('disabled'));
            
            if (currentQuestionIndex >= questionsData.length) {
                calculateResult();
            } else {
                renderQuestion();
            }
        }, 250);
    });

    // リスタート
    restartBtn.addEventListener('click', () => {
        showScreen('start');
    });

    // --- Core Functions ---
    
    function renderQuestion() {
        const q = questionsData[currentQuestionIndex];
        
        // テキストアニメーションのリセット（再トリガー）
        const qBox = questionText.parentElement;
        qBox.classList.remove('fade-in-right');
        void qBox.offsetWidth; // リフローを強制
        qBox.classList.add('fade-in-right');
        
        // オプションアニメーションのリセット
        optionsContainer.classList.remove('fade-in-up');
        void optionsContainer.offsetWidth; // リフローを強制
        optionsContainer.classList.add('fade-in-up');
        
        // コンテンツ更新
        questionText.textContent = q.text;
        currentQSpan.textContent = currentQuestionIndex + 1;
        
        // プログレスバー更新
        // 開始前の0%を防ぎ、少しだけ進んでいる状態を見せる
        const progress = (currentQuestionIndex / questionsData.length) * 100;
        progressFill.style.width = currentQuestionIndex === 0 ? '5%' : `${progress}%`;
    }

    function calculateResult() {
        // プログレスバーを100%にする
        progressFill.style.width = '100%';
        
        setTimeout(() => {
            // スコアに基づいて診療科をソート (降順)
            const sortedSpecialties = [...specialtiesData].sort((a, b) => scores[b.id] - scores[a.id]);
            
            // 上位4つを取得
            const topResult = sortedSpecialties[0];
            const runnersUp = sortedSpecialties.slice(1, 4);
            
            // スコアの最大値を決定（バーの相対的な長さ計算用）
            // 最大値が1以下の場合は最低限1とする
            const maxScore = Math.max(scores[topResult.id], 1);
            
            // メイン結果のレンダリング
            document.getElementById('result-icon').textContent = topResult.icon;
            document.getElementById('result-category').textContent = topResult.category;
            document.getElementById('result-title').textContent = topResult.name;
            document.getElementById('result-desc').textContent = topResult.description;
            
            // マッチ度（プログレスバー）の設定
            // 満点に近いほど95%、そこから相対的に計算
            const topMatchPercent = Math.min(95, Math.max(40, (scores[topResult.id] / maxScore) * 95));
            document.getElementById('result-score-fill').style.width = `${topMatchPercent}%`;
            
            // サブ結果のレンダリング
            secondaryList.innerHTML = '';
            runnersUp.forEach((sp, index) => {
                // アニメーションのディレイを設定
                const delay = 0.4 + (index * 0.1);
                
                secondaryList.innerHTML += `
                    <div class="secondary-item fade-in-up" style="animation-delay: ${delay}s">
                        <div class="secondary-item-icon">${sp.icon}</div>
                        <div class="secondary-item-info">
                            <p>${sp.category}</p>
                            <h5>${sp.name}</h5>
                        </div>
                    </div>
                `;
            });
            
            showScreen('result');
        }, 600);
    }
    
    // --- Optional: Particles Background ---
    function initParticles() {
        const container = document.getElementById('particles');
        if (!container) return;
        
        // ランダムな位置に小さな光る星(パーティクル)を配置
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = Math.random() * 3 + 1 + 'px';
            particle.style.height = particle.style.width;
            particle.style.background = 'white';
            particle.style.borderRadius = '50%';
            particle.style.left = Math.random() * 100 + 'vw';
            particle.style.top = Math.random() * 100 + 'vh';
            particle.style.opacity = Math.random() * 0.5 + 0.1;
            particle.style.boxShadow = '0 0 10px white';
            
            // ランダムなアニメーション
            const duration = Math.random() * 3 + 2;
            particle.animate([
                { opacity: Math.random() * 0.2, transform: 'scale(0.8)' },
                { opacity: Math.random() * 0.8 + 0.2, transform: 'scale(1.2)' },
                { opacity: Math.random() * 0.2, transform: 'scale(0.8)' }
            ], {
                duration: duration * 1000,
                iterations: Infinity,
                direction: 'alternate',
                easing: 'ease-in-out'
            });
            
            container.appendChild(particle);
        }
    }
});
