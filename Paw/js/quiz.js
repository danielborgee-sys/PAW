/**
 * PAW - Quiz Module
 * Personalized breed recommendation quiz
 */

const Quiz = {
    currentQuestion: 0,
    answers: {},
    allBreeds: [],

    questions: [
        {
            id: 'housing',
            text: 'Hva slags bolig har du?',
            options: [
                { text: 'Leilighet', icon: '🏢', value: 'apartment' },
                { text: 'Hus med hage', icon: '🏠', value: 'house' },
                { text: 'Gård eller stort areal', icon: '🌳', value: 'large_property' }
            ]
        },
        {
            id: 'activity',
            text: 'Hva er ditt aktivitetsnivå?',
            options: [
                { text: 'Sofakos', icon: '🛋️', value: 'low' },
                { text: 'Daglige turer', icon: '🚶', value: 'moderate' },
                { text: 'Aktiv livsstil', icon: '🏃', value: 'active' },
                { text: 'Ekstremsport', icon: '⛰️', value: 'extreme' }
            ]
        },
        {
            id: 'experience',
            text: 'Hva er din erfaring med hunder?',
            options: [
                { text: 'Aldri hatt hund', icon: '❓', value: 'none' },
                { text: 'Hatt hund som barn', icon: '👨‍👧', value: 'childhood' },
                { text: 'Erfaren hundeeier', icon: '👨‍🌾', value: 'experienced' }
            ]
        },
        {
            id: 'family',
            text: 'Hva slags familie har du?',
            options: [
                { text: 'Bor alene', icon: '🧑', value: 'single' },
                { text: 'Par uten barn', icon: '👨‍👩', value: 'couple' },
                { text: 'Familie med små barn', icon: '👨‍👩‍👧', value: 'small_children' },
                { text: 'Familie med store barn', icon: '👨‍👩‍👧‍👦', value: 'teenagers' }
            ]
        },
        {
            id: 'time',
            text: 'Hvor mye tid kan du gi hunden daglig?',
            options: [
                { text: '1-2 timer', icon: '⏱️', value: 'limited' },
                { text: '3-4 timer', icon: '⏰', value: 'moderate' },
                { text: '5+ timer', icon: '⏳', value: 'plenty' }
            ]
        },
        {
            id: 'size',
            text: 'Hvilken størrelse foretrekker du?',
            options: [
                { text: 'Liten (under 10kg)', icon: '🐶', value: 'small' },
                { text: 'Mellomstor (10-25kg)', icon: '🐕', value: 'medium' },
                { text: 'Stor (25kg+)', icon: '🦴', value: 'large' },
                { text: 'Størrelse spiller ingen rolle', icon: '❓', value: 'any' }
            ]
        },
        {
            id: 'grooming',
            text: 'Hvor mye pelspleie ønsker du?',
            options: [
                { text: 'Minst mulig stell', icon: '🛁', value: 'minimal' },
                { text: 'Litt børsting er ok', icon: '💇', value: 'moderate' },
                { text: 'Liker å stelle hunden', icon: '✨', value: 'high' }
            ]
        },
        {
            id: 'noise',
            text: 'Hva mener du om hundebjeff?',
            options: [
                { text: 'Vil ha stille hund', icon: '🤫', value: 'quiet' },
                { text: 'Litt bjeffing er ok', icon: '🔔', value: 'moderate' },
                { text: 'Bryr meg ikke', icon: '🎺', value: 'any' }
            ]
        },
        {
            id: 'purpose',
            text: 'Hva er formålet med hunden?',
            options: [
                { text: 'Familiehund', icon: '👨‍👩‍👧‍👦', value: 'family' },
                { text: 'Treningspartner', icon: '🏋️', value: 'training' },
                { text: 'Vakthund', icon: '🛡️', value: 'guard' },
                { text: 'Terapi/selskap', icon: '💝', value: 'therapy' }
            ]
        },
        {
            id: 'priority',
            text: 'Hva er viktigst for deg?',
            options: [
                { text: 'Lett å trene', icon: '🧠', value: 'trainable' },
                { text: 'God med barn', icon: '👧', value: 'children_friendly' },
                { text: 'Lojal og beskyttende', icon: '🛡️', value: 'loyal' },
                { text: 'Leken og morsom', icon: '🎮', value: 'playful' }
            ]
        }
    ],

    init: async function() {
        // Load all breeds
        try {
            const response = await fetch('data/breeds.json');
            const data = await response.json();
            this.allBreeds = data.breeds;
        } catch (error) {
            console.error('Feil ved lasting av raser:', error);
        }

        document.getElementById('totalQuestions').textContent = this.questions.length;
        this.showQuestion();

        // Event listeners
        document.getElementById('nextBtn').addEventListener('click', () => this.nextQuestion());
        document.getElementById('prevBtn').addEventListener('click', () => this.prevQuestion());
        document.getElementById('retakeBtn').addEventListener('click', () => this.retakeQuiz());
        document.getElementById('shareBtn').addEventListener('click', () => this.shareResults());
    },

    showQuestion: function() {
        const question = this.questions[this.currentQuestion];
        const total = this.questions.length;

        // Update progress
        document.getElementById('currentQuestion').textContent = this.currentQuestion + 1;
        const progress = ((this.currentQuestion + 1) / total) * 100;
        document.getElementById('progressBar').style.width = progress + '%';
        document.getElementById('progressPercent').textContent = Math.round(progress) + '%';

        // Update question text
        document.getElementById('questionText').textContent = question.text;

        // Render answer options
        const container = document.getElementById('answersContainer');
        container.innerHTML = question.options.map(option => `
            <div class="answer-option bg-white border-2 rounded-lg p-4 cursor-pointer" style="border-color: #E0E0E0;" onclick="Quiz.selectAnswer('${question.id}', '${option.value}', this)">
                <div class="flex items-center gap-4">
                    <span class="text-3xl">${option.icon}</span>
                    <span class="text-lg font-medium" style="color: #1B3A5C;">${option.text}</span>
                </div>
            </div>
        `).join('');

        // Highlight previously selected option
        if (this.answers[question.id]) {
            const selected = Array.from(document.querySelectorAll('.answer-option')).find(el =>
                el.getAttribute('onclick').includes(`'${this.answers[question.id]}'`)
            );
            if (selected) {
                this.selectAnswer(question.id, this.answers[question.id], selected);
            }
        }

        // Update button states
        document.getElementById('prevBtn').disabled = this.currentQuestion === 0;
        document.getElementById('prevBtn').style.opacity = this.currentQuestion === 0 ? '0.5' : '1';
        document.getElementById('nextBtn').textContent = this.currentQuestion === total - 1 ? 'Se resultater' : 'Neste';
        document.getElementById('nextBtn').style.backgroundColor = this.currentQuestion === total - 1 ? '#E8364F' : '#2E75B6';
    },

    selectAnswer: function(questionId, value, element) {
        // Remove previous selection
        document.querySelectorAll('.answer-option').forEach(el => {
            el.classList.remove('selected');
            el.style.borderColor = '#E0E0E0';
            el.style.backgroundColor = 'white';
            el.style.color = '#1B3A5C';
        });

        // Add selection to current element
        element.classList.add('selected');
        element.style.borderColor = '#2E75B6';

        // Store answer
        this.answers[questionId] = value;
    },

    nextQuestion: function() {
        const currentQ = this.questions[this.currentQuestion];
        if (!this.answers[currentQ.id]) {
            alert('Vennligst velg et svar før du fortsetter');
            return;
        }

        if (this.currentQuestion < this.questions.length - 1) {
            this.currentQuestion++;
            this.showQuestion();
        } else {
            this.showResults();
        }
    },

    prevQuestion: function() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.showQuestion();
        }
    },

    showResults: function() {
        const results = this.calculateResults();

        document.getElementById('quizSection').classList.add('hidden');
        document.getElementById('resultsSection').classList.remove('hidden');

        // Display results
        const resultsContainer = document.getElementById('resultsContainer');
        resultsContainer.innerHTML = results.map((result, idx) => `
            <a href="breed.html?id=${result.breed.id}" class="block bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6 hover:shadow-lg transition">
                <div class="flex items-start gap-4">
                    <span class="text-4xl">${result.breed.emoji}</span>
                    <div class="flex-1">
                        <div class="flex justify-between items-start mb-2">
                            <h3 class="text-xl font-bold" style="color: #1B3A5C;">${result.breed.name}</h3>
                            <span class="text-2xl font-bold" style="color: #2E75B6;">${result.matchPercentage}%</span>
                        </div>
                        <p class="text-gray-700 mb-3">${result.breed.shortDescription}</p>
                        <div class="flex flex-wrap gap-2">
                            ${result.breed.temperament.slice(0, 3).map(trait => `
                                <span class="px-2 py-1 rounded text-xs font-medium text-white" style="background-color: #2E75B6;">
                                    ${trait}
                                </span>
                            `).join('')}
                        </div>
                        <p class="text-sm text-gray-600 mt-3">Klikk for full guide →</p>
                    </div>
                </div>
            </a>
        `).join('');

        // Save quiz result if logged in
        const user = JSON.parse(localStorage.getItem('pawUser') || '{}');
        if (user.uid) {
            userProfile.saveQuizResult(user.uid, {
                topBreed: results[0].breed,
                allResults: results,
                answers: this.answers
            });
        }

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    calculateResults: function() {
        const scoreMap = {};

        // Initialize all breeds with 0 score
        this.allBreeds.forEach(breed => {
            scoreMap[breed.id] = 0;
        });

        // Scoring algorithm based on answers
        const weights = {
            'apartment': { energyMax: 2, groomingMax: 3, barkingMax: 2 },
            'house': { energyMax: 3, groomingMax: 3 },
            'large_property': { energyMax: 5, groomingMax: 4 },

            'low': { energyMax: 2 },
            'moderate': { energyMax: 3 },
            'active': { energyMax: 4 },
            'extreme': { energyMax: 5 },

            'none': { trainingMin: 1 }, // Need easy breeds
            'childhood': { trainingMin: 2 },
            'experienced': { trainingMax: 5 }, // Can handle any

            'small': { weightMax: 15 },
            'medium': { weightMin: 8, weightMax: 30 },
            'large': { weightMin: 20 },
            'any': {},

            'minimal': { groomingMax: 2 },
            'moderate': { groomingMax: 3 },
            'high': { groomingMax: 5 },

            'quiet': { barkingMax: 2 },
            'moderate': { barkingMax: 3 },

            'family': { familyMin: 4, temperament: ['Vennlig', 'Lojalitet'] },
            'children_friendly': { familyMin: 4 },
            'guard': { temperament: ['Lojalitet', 'Beskyttende'] },
            'trainable': { trainingMax: 3 },
            'playful': { temperament: ['Leken'] }
        };

        // Score each breed based on answers
        this.allBreeds.forEach(breed => {
            let score = 0;

            for (const [questionId, answer] of Object.entries(this.answers)) {
                const criteria = weights[answer] || {};

                // Energy level matching
                if (criteria.energyMax !== undefined && breed.energyLevel <= criteria.energyMax) {
                    score += 20;
                }
                if (criteria.energyMin !== undefined && breed.energyLevel >= criteria.energyMin) {
                    score += 20;
                }

                // Family friendliness
                if (criteria.familyMin !== undefined && breed.familyFriendly >= criteria.familyMin) {
                    score += 20;
                }

                // Training difficulty
                if (criteria.trainingMax !== undefined && breed.trainingDifficulty <= criteria.trainingMax) {
                    score += 15;
                }
                if (criteria.trainingMin !== undefined && breed.trainingDifficulty >= criteria.trainingMin) {
                    score += 15;
                }

                // Grooming needs
                if (criteria.groomingMax !== undefined && breed.groomingNeeds <= criteria.groomingMax) {
                    score += 10;
                }

                // Barking tendency
                if (criteria.barkingMax !== undefined && breed.barkingTendency <= criteria.barkingMax) {
                    score += 10;
                }

                // Temperament matching
                if (criteria.temperament) {
                    const matches = criteria.temperament.filter(t =>
                        breed.temperament.includes(t)
                    ).length;
                    score += matches * 15;
                }
            }

            scoreMap[breed.id] = score;
        });

        // Get top 3 breeds
        const results = Object.entries(scoreMap)
            .map(([breedId, score]) => ({
                breed: this.allBreeds.find(b => b.id === breedId),
                score: score
            }))
            .filter(r => r.breed)
            .sort((a, b) => b.score - a.score)
            .slice(0, 3)
            .map((result, idx) => ({
                rank: idx + 1,
                breed: result.breed,
                score: result.score,
                matchPercentage: Math.round((result.score / 320) * 100) // Normalize to percentage
            }));

        return results;
    },

    retakeQuiz: function() {
        this.currentQuestion = 0;
        this.answers = {};
        document.getElementById('quizSection').classList.remove('hidden');
        document.getElementById('resultsSection').classList.add('hidden');
        this.showQuestion();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    shareResults: function() {
        const results = this.calculateResults();
        const topBreed = results[0].breed;
        const text = `Jeg tok PAW-quizen og fikk ${topBreed.name} som beste match! Sjekk selv: ${window.location.href}`;

        utils.shareOnSocial('facebook', text);
    }
};

// Initialize quiz when page loads
document.addEventListener('DOMContentLoaded', () => {
    Quiz.init();
});
