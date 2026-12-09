// --- INICIALIZAÇÃO APÓS O CARREGAMENTO DA PÁGINA ---
document.addEventListener('DOMContentLoaded', () => {

    // --- ELEMENTOS DO DOM ---
    const selectionScreen = document.getElementById('selection-screen');
    const testScreen = document.getElementById('test-screen');
    const resultsScreen = document.getElementById('results-screen');
    const backToSelectionBtn = document.getElementById('back-to-selection');
    const nextQuestionBtn = document.getElementById('next-question');
    const prevQuestionBtn = document.getElementById('prev-question');
    const finishTestBtn = document.getElementById('finish-test');
    const restartTestBtn = document.getElementById('restart-test');
    const returnToMainMenuBtn = document.getElementById('return-to-main-menu');
    const randomTestBtn = document.getElementById('random-test-btn');


    // --- ESTADO DA APLICAÇÃO ---
    let currentTestData = null;
    let currentTopicTitle = '';
    let currentQuestionIndex = 0;
    let userAnswers = [];
    let timerInterval = null;

    // --- ESTRUTURA DE DADOS COM CATEGORIAS (REORGANIZADA) ---
    const categories = [
        {
            category: "Tecnologia, Sociedade e Futuro",
            tests: [
                { title: "The Impact of Artificial Intelligence on the Job Market", file: "test_1.json" },
                { title: "The Spread of Misinformation in the Digital Age", file: "test_4.json" },
                { title: "Data Privacy in the Era of Big Data", file: "test_5.json" },
                { title: "Remote Work and the Future of the Corporate World", file: "test_7.json" },
                { title: "The Future of Academia: Trends and Transformations", file: "test_18.json" },
                { title: "Bridging the Gap: From Academia to Industry Careers", file: "test_25.json" },
                { title: "The Role of Digital Technologies in Modern Research", file: "test_27.json" },
                { title: "The Ethics of Artificial Intelligence in Research", file: "test_30.json" },
                { title: "The Future of Higher Education: Challenges and Innovations", file: "test_40.json" },
                { title: "The Evolving Role of the Modern University: Balancing Tradition and Innovation", file: "test_50.json" }
            ]
        },
        {
            category: "Ciência, Ética e Sustentabilidade",
            tests: [
                { title: "Sustainability and Global Climate Change", file: "test_2.json" },
                { title: "Global Food Security Challenges", file: "test_8.json" },
                { title: "The Ethics of Genetic Editing Technologies", file: "test_9.json" },
                { title: "The Pillars of Scientific Integrity: Methodology, Ethics, and Funding", file: "test_12.json" },
                { title: "Understanding and Avoiding Plagiarism in Academia", file: "test_19.json" },
                { title: "Research Ethics: Principles and Practices", file: "test_33.json" },
                { title: "Evaluating Scholarly Impact: Metrics and Their Controversies", file: "test_39.json" },
                { title: "The Ethics of Authorship and Contribution in Collaborative Research", file: "test_41.json" },
                { title: "The Importance of Peer Review in Academic Publishing", file: "test_43.json" },
                { title: "Research Data Management: Principles and Practices", file: "test_49.json" }
            ]
        },
        {
            category: "Ambiente Académico e Estruturas",
            tests: [
                { title: "Mental Health in the Academic Environment", file: "test_3.json" },
                { title: "The Role of Public Universities in Societal Development", file: "test_6.json" },
                { title: "Emotional Well-being in the Academic Environment", file: "test_13.json" },
                { title: "The Modern Academic Environment: Pressures and Support Systems", file: "test_20.json" },
                { title: "The Peer Review Process: Gatekeeping in Academic Publishing", file: "test_21.json" },
                { title: "The Academic Publication Process: From Manuscript to Journal Article", file: "test_22.json" },
                { title: "The Lifecycle of Academic Publishing: From Manuscript to Impact", file: "test_23.json" },
                { title: "The University as a Social Institution: Responsibilities and Public Engagement", file: "test_28.json" },
                { title: "The Role of Ethics Committees in Research Oversight", file: "test_46.json" },
                { title: "The University Library: From Book Repository to Digital Hub", file: "test_48.json" }
            ]
        },
        {
            category: "Cultura, Comunicação e Sociedade",
            tests: [
                { title: "Cultural Heritage and its Preservation in a Globalized World", file: "test_10.json" },
                { title: "The Role of Conferences and Networking in Academic Life", file: "test_26.json" },
                { title: "The Evolution of Scholarly Communication: From Print to Digital", file: "test_32.json" },
                { title: "The Researcher's Role in Society: From Lab to Public Sphere", file: "test_37.json" }
            ]
        },
        {
            category: "Ferramentas e Competências do Investigador",
            tests: [
                { title: "Navigating the Challenges of Academic Research", file: "test_11.json" },
                { title: "The Development and Management of a Research Project", file: "test_14.json" },
                { title: "Transversality and Interdisciplinary Collaboration in Research", file: "test_15.json" },
                { title: "Overcoming Common Difficulties in Academic Research", file: "test_16.json" },
                { title: "Academic Challenges and the Importance of a Supportive Environment", file: "test_17.json" },
                { title: "The Literature Review: Building on the Shoulders of Giants", file: "test_29.json" },
                { title: "Academic Writing: Crafting a Scholarly Argument", file: "test_31.json" },
                { title: "The Role of Data Visualization in Scientific Communication", file: "test_36.json" },
                { title: "Essential Skills for the Modern Researcher", file: "test_38.json" },
                { title: "Structuring a Research Paper: From Introduction to Conclusion", file: "test_42.json" },
                { title: "Qualitative vs. Quantitative Research: Choosing the Right Approach", file: "test_44.json" },
                { title: "From Hypothesis to Conclusion: The Scientific Method in Practice", file: "test_45.json" },
                { title: "The Role of Peer Mentorship in Academic Development", file: "test_47.json" }
            ]
        }
    ];

    // --- FUNÇÕES ---

    function showScreen(screenName) {
        selectionScreen.classList.add('hidden');
        testScreen.classList.add('hidden');
        resultsScreen.classList.add('hidden');
        document.getElementById(`${screenName}-screen`).classList.remove('hidden');
    }
    
    function populateTestList() {
        const testListContainer = document.getElementById('test-list');
        if (!testListContainer) return;
        testListContainer.innerHTML = '';

        categories.forEach(category => {
            const categoryWrapper = document.createElement('div');
            categoryWrapper.className = 'bg-white rounded-xl shadow-md border border-gray-200';

            const categoryButton = document.createElement('button');
            categoryButton.className = 'category-toggle-btn w-full text-left p-4 flex justify-between items-center font-bold text-xl text-gray-800 hover:bg-gray-50';
            categoryButton.innerHTML = `
                <span>${category.category}</span>
                <span class="accordion-arrow text-indigo-500 text-2xl">&rsaquo;</span>
            `;
            
            const categoryGrid = document.createElement('div');
            categoryGrid.className = 'test-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 border-t border-gray-200';

            category.tests.forEach(test => {
                const testCard = document.createElement('div');
                testCard.className = 'test-card bg-gray-50 p-6 rounded-lg hover:bg-white cursor-pointer';
                testCard.innerHTML = `<h3 class="font-semibold text-gray-900">${test.title}</h3>`;
                testCard.addEventListener('click', () => loadAndStartTest(test));
                categoryGrid.appendChild(testCard);
            });

            categoryButton.addEventListener('click', () => {
                const arrow = categoryButton.querySelector('.accordion-arrow');
                arrow.classList.toggle('open');
                categoryGrid.classList.toggle('open');
            });

            categoryWrapper.appendChild(categoryButton);
            categoryWrapper.appendChild(categoryGrid);
            testListContainer.appendChild(categoryWrapper);
        });
    }

    async function loadAndStartTest(topic) {
        showScreen('test');
        const testTitleEl = document.getElementById('test-title');
        const textContentEl = document.getElementById('test-text-content');
        const questionContainerEl = document.getElementById('question-container');

        testTitleEl.textContent = 'A carregar...';
        textContentEl.innerHTML = '<p class="text-center p-8">A carregar o texto do teste...</p>';
        questionContainerEl.innerHTML = '<p class="text-center p-8">A carregar as questões...</p>';

        try {
            const response = await fetch(`data/${topic.file}`);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            currentTestData = await response.json();
            currentTopicTitle = topic.title;
            startTest();
        } catch (error) {
            console.error("Erro ao carregar o teste:", error);
            alert("Ocorreu um erro ao carregar o teste. Verifique se o ficheiro existe na pasta 'data' e se está a usar um servidor local (como o Live Server do VS Code).");
            goToMainMenu();
        }
    }

    function startTest() {
        currentQuestionIndex = 0;
        userAnswers = new Array(currentTestData.questions.length).fill(null);
        document.getElementById('test-title').textContent = currentTopicTitle;
        document.getElementById('test-text-content').innerHTML = currentTestData.text;
        document.getElementById('total-questions').textContent = currentTestData.questions.length;
        renderQuestion();
        startTimer();
    }
    
    function startTimer() {
        let time = 3600;
        const timerEl = document.getElementById('timer');
        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            time--;
            const minutes = Math.floor(time / 60).toString().padStart(2, '0');
            const seconds = (time % 60).toString().padStart(2, '0');
            timerEl.textContent = `${minutes}:${seconds}`;
            if (time <= 0) {
                clearInterval(timerInterval);
                finishTest();
            }
        }, 1000);
    }

    function renderQuestion() {
        const questionData = currentTestData.questions[currentQuestionIndex];
        const questionContainer = document.getElementById('question-container');
        document.getElementById('question-number').textContent = currentQuestionIndex + 1;
        
        let optionsHtml = '';
        if (questionData.type === 'mcq') {
            optionsHtml = questionData.options.map((option, index) => `
                <label class="flex items-center p-3 my-2 rounded-lg border border-gray-200 hover:bg-indigo-50 cursor-pointer transition-colors duration-200">
                    <input type="radio" name="option" value="${index}" class="form-radio-custom" ${userAnswers[currentQuestionIndex] === index ? 'checked' : ''}>
                    <span class="ml-4 text-gray-700">${option}</span>
                </label>
            `).join('');
        } else {
             optionsHtml = `
                <label class="flex items-center p-3 my-2 rounded-lg border border-gray-200 hover:bg-indigo-50 cursor-pointer transition-colors duration-200">
                    <input type="radio" name="option" value="0" class="form-radio-custom" ${userAnswers[currentQuestionIndex] === 0 ? 'checked' : ''}>
                    <span class="ml-4 text-gray-700">True</span>
                </label>
                <label class="flex items-center p-3 my-2 rounded-lg border border-gray-200 hover:bg-indigo-50 cursor-pointer transition-colors duration-200">
                    <input type="radio" name="option" value="1" class="form-radio-custom" ${userAnswers[currentQuestionIndex] === 1 ? 'checked' : ''}>
                    <span class="ml-4 text-gray-700">False</span>
                </label>
             `;
        }

        questionContainer.innerHTML = `<p class="text-lg font-medium mb-4">${questionData.question}</p><div class="space-y-2">${optionsHtml}</div>`;
        updateNavigationButtons();
        
        document.querySelectorAll('input[name="option"]').forEach(input => {
            input.addEventListener('change', (event) => {
                userAnswers[currentQuestionIndex] = parseInt(event.target.value);
            });
        });
    }

    function updateNavigationButtons() {
        prevQuestionBtn.disabled = currentQuestionIndex === 0;
        const isLastQuestion = currentQuestionIndex === currentTestData.questions.length - 1;
        nextQuestionBtn.classList.toggle('hidden', isLastQuestion);
        finishTestBtn.classList.toggle('hidden', !isLastQuestion);
    }

    function finishTest() {
        clearInterval(timerInterval);
        
        let mcqCorrect = 0;
        let tfCorrect = 0;
        const totalMcq = currentTestData.questions.filter(q => q.type === 'mcq').length;
        const totalTf = currentTestData.questions.filter(q => q.type === 'tf').length;

        const resultsDetails = document.getElementById('results-details');
        resultsDetails.innerHTML = '';

        currentTestData.questions.forEach((q, index) => {
            const userAnswer = userAnswers[index];
            const correctAnswer = q.answer;
            const isCorrect = userAnswer === correctAnswer;
            
            if (isCorrect) {
                if (q.type === 'mcq') mcqCorrect++;
                else if (q.type === 'tf') tfCorrect++;
            }

            const resultItem = document.createElement('div');
            resultItem.className = `p-4 rounded-lg border ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`;
            const options = q.type === 'mcq' ? q.options : ['True', 'False'];
            const userAnswerText = userAnswer !== null ? options[userAnswer] : "Não respondida";
            const correctAnswerText = options[correctAnswer];

            resultItem.innerHTML = `<p class="font-semibold">${index + 1}. ${q.question}</p><p class="mt-2 text-sm">Sua resposta: <span class="font-bold ${isCorrect ? 'text-green-700' : 'text-red-700'}">${userAnswerText}</span></p>${!isCorrect ? `<p class="text-sm">Resposta correta: <span class="font-bold text-green-700">${correctAnswerText}</span></p>` : ''}<div class="mt-2"><button class="toggle-justification-btn text-sm text-indigo-600 hover:underline">Ver Justificativa</button><p class="justification-text hidden mt-2 text-sm bg-gray-100 p-2 rounded">${q.justification}</p></div>`;
            resultsDetails.appendChild(resultItem);
        });
        
        resultsDetails.querySelectorAll('.toggle-justification-btn').forEach(button => {
            button.addEventListener('click', () => {
                const justificationText = button.nextElementSibling;
                justificationText.classList.toggle('hidden');
            });
        });

        const mcqScore = totalMcq > 0 ? (mcqCorrect / totalMcq) * 60 : 0;
        const tfScore = totalTf > 0 ? (tfCorrect / totalTf) * 40 : 0;
        const totalScore = Math.round(mcqScore + tfScore);

        document.getElementById('results-summary').textContent = `Teste: ${currentTopicTitle}`;
        document.getElementById('final-score').textContent = `Pontuação Final: ${totalScore}%`;
        
        const scoreBreakdownEl = document.getElementById('score-breakdown');
        scoreBreakdownEl.innerHTML = `
            <p><strong>Múltipla Escolha:</strong> ${mcqCorrect} de ${totalMcq} corretas (${mcqScore.toFixed(1)} de 60 pontos)</p>
            <p><strong>Verdadeiro/Falso:</strong> ${tfCorrect} de ${totalTf} corretas (${tfScore.toFixed(1)} de 40 pontos)</p>
        `;
        
        showScreen('results');
    }
    
    function goToMainMenu() {
        clearInterval(timerInterval);
        showScreen('selection');
    }
    
    function startRandomTest() {
        const allTests = categories.flatMap(category => category.tests);
        const randomIndex = Math.floor(Math.random() * allTests.length);
        const randomTest = allTests[randomIndex];
        loadAndStartTest(randomTest);
    }

    // --- EVENT LISTENERS ---
    backToSelectionBtn.addEventListener('click', goToMainMenu);
    returnToMainMenuBtn.addEventListener('click', goToMainMenu);
    
    nextQuestionBtn.addEventListener('click', () => {
        if (currentTestData && currentQuestionIndex < currentTestData.questions.length - 1) {
            currentQuestionIndex++;
            renderQuestion();
        }
    });

    prevQuestionBtn.addEventListener('click', () => {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            renderQuestion();
        }
    });

    finishTestBtn.addEventListener('click', finishTest);

    restartTestBtn.addEventListener('click', () => {
        const testToRestart = categories.flatMap(c => c.tests).find(t => t.title === currentTopicTitle);
        if (testToRestart) {
            loadAndStartTest(testToRestart);
        }
    });
    
    randomTestBtn.addEventListener('click', startRandomTest);

    // --- INICIALIZAÇÃO DA APLICAÇÃO ---
    populateTestList();

});
