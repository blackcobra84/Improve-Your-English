document.addEventListener('DOMContentLoaded', () => {
    console.log('Enhanced English Workout App - Starting initialization...');
    
    // Application Data - Using the provided data structure
    const appData = {
        vocabularyWords: [
            {"word": "Versatile", "meaning": "Able to adapt or be adapted to many different functions or activities.", "example": "A smartphone is a very versatile device.", "difficulty": "intermediate", "pronunciation": "VUR-suh-tl", "phonetic": "/ˈvɜːrsətaɪl/"},
            {"word": "Resilient", "meaning": "Able to withstand or recover quickly from difficult conditions.", "example": "She is a resilient individual who has overcome many challenges.", "difficulty": "intermediate", "pronunciation": "ri-ZIL-yuhnt", "phonetic": "/rɪˈzɪljənt/"},
            {"word": "Elaborate", "meaning": "Involving many carefully arranged parts or details.", "example": "He gave a very elaborate explanation of the project.", "difficulty": "intermediate", "pronunciation": "ih-LAB-er-it", "phonetic": "/ɪˈlæbərət/"},
            {"word": "Ubiquitous", "meaning": "Present, appearing, or found everywhere.", "example": "Coffee shops are ubiquitous in the city.", "difficulty": "advanced", "pronunciation": "yoo-BIK-wi-tuhs", "phonetic": "/juːˈbɪkwɪtəs/"},
            {"word": "Serendipity", "meaning": "The occurrence of events by chance in a happy way.", "example": "Finding that book was pure serendipity.", "difficulty": "advanced", "pronunciation": "ser-uhn-DIP-i-tee", "phonetic": "/ˌserənˈdɪpəti/"},
            {"word": "Meticulous", "meaning": "Showing great attention to detail; very careful and precise.", "example": "She has a meticulous approach to her work.", "difficulty": "intermediate", "pronunciation": "muh-TIK-yuh-luhs", "phonetic": "/mɪˈtɪkjələs/"}
        ],
        grammarExercises: [
            {
                "id": 1,
                "type": "sentence-building",
                "instruction": "Arrange these words to make a correct sentence:",
                "words": ["always", "She", "coffee", "drinks", "morning", "in", "the"],
                "correctAnswer": "She always drinks coffee in the morning.",
                "difficulty": "beginner"
            },
            {
                "id": 2,
                "type": "sentence-building", 
                "instruction": "Create a correct sentence:",
                "words": ["studying", "have", "English", "been", "years", "for", "I", "three"],
                "correctAnswer": "I have been studying English for three years.",
                "difficulty": "intermediate"
            },
            {
                "id": 3,
                "type": "sentence-building",
                "instruction": "Form a proper question:",
                "words": ["you", "where", "do", "live", "?"],
                "correctAnswer": "Where do you live?",
                "difficulty": "beginner"
            }
        ],
        speakingPrompts: [
            {"topic": "Describe your favorite hobby and why you enjoy it", "difficulty": "beginner", "timeLimit": 60},
            {"topic": "Talk about a memorable trip you've taken", "difficulty": "beginner", "timeLimit": 60},
            {"topic": "Explain a skill you'd like to learn and your reasons", "difficulty": "intermediate", "timeLimit": 90},
            {"topic": "Discuss the pros and cons of social media", "difficulty": "intermediate", "timeLimit": 90},
            {"topic": "Argue for or against remote work being the future", "difficulty": "advanced", "timeLimit": 120},
            {"topic": "Analyze the impact of artificial intelligence on society", "difficulty": "advanced", "timeLimit": 120}
        ],
        readingPassages: [
            {
                "id": 1,
                "title": "The Benefits of Learning Languages",
                "text": "Learning multiple languages offers incredible benefits for both personal and professional development. Research shows that bilingual and multilingual individuals often have enhanced cognitive abilities, including better problem-solving skills, improved memory, and greater mental flexibility. In today's globalized world, speaking multiple languages opens doors to new career opportunities and allows for deeper cultural understanding. Many employers value multilingual employees because they can communicate with diverse clients and understand different market perspectives.",
                "questions": [
                    {
                        "question": "According to the passage, what are two cognitive benefits of learning languages?",
                        "options": ["Better problem-solving and improved memory", "Faster reading and better writing", "Enhanced listening and speaking skills"],
                        "correct": 0
                    },
                    {
                        "question": "Why do employers value multilingual employees?",
                        "options": ["They work faster than others", "They can communicate with diverse clients", "They require less training"],
                        "correct": 1
                    }
                ]
            },
            {
                "id": 2,
                "title": "The Power of Daily Habits",
                "text": "Small daily habits can lead to remarkable transformations over time. Whether it's reading for 15 minutes, exercising for 20 minutes, or practicing a skill for half an hour, consistency is more powerful than intensity. The key to building lasting habits is to start small and gradually increase the difficulty. Many successful people attribute their achievements not to single dramatic actions, but to the accumulation of small, consistent efforts over months and years.",
                "questions": [
                    {
                        "question": "What does the passage say is more powerful than intensity?",
                        "options": ["Consistency", "Speed", "Complexity"],
                        "correct": 0
                    },
                    {
                        "question": "How do successful people typically achieve their goals?",
                        "options": ["Through single dramatic actions", "By accumulating small, consistent efforts", "By working extremely long hours"],
                        "correct": 1
                    }
                ]
            }
        ],
        idioms: [
            {"idiom": "Break a leg", "meaning": "Good luck", "context": "Used to wish someone success, especially before a performance", "example": "Break a leg in your presentation today!"},
            {"idiom": "Hit the books", "meaning": "Study hard", "context": "Used when someone needs to study intensively", "example": "I need to hit the books for my exam tomorrow."},
            {"idiom": "The ball is in your court", "meaning": "It's your decision/responsibility", "context": "Used when the next move depends on someone else", "example": "I've given you all the information, now the ball is in your court."},
            {"idiom": "Piece of cake", "meaning": "Very easy", "context": "Used to describe something simple", "example": "The exam was a piece of cake."}
        ],
        tongueTwisters: [
            "She sells seashells by the seashore",
            "How much wood would a woodchuck chuck if a woodchuck could chuck wood?",
            "Peter Piper picked a peck of pickled peppers",
            "Red leather, yellow leather",
            "Unique New York, Unique New York"
        ]
    };

    // Application State
    let currentState = {
        activeSection: 'home',
        activeTab: 'sentence',
        currentWordIndex: 0,
        currentGrammarIndex: 0,
        currentReadingIndex: 0,
        currentIdiomIndex: 0,
        speakingTimer: null,
        speakingTimeLeft: 60,
        readingStartTime: null,
        selectedMatchItem: null,
        selectedIdiomItem: null,
        progress: {
            vocab: { completed: 0, total: 4 },
            grammar: { completed: 0, total: 4 },
            speaking: { completed: 0, total: 4 },
            reading: { completed: 0, total: 4 }
        },
        scores: {
            webScore: 0,
            targetScore: 0,
            idiomScore: 0,
            matchScore: 0
        }
    };

    // Utility Functions
    function getRandomItem(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    function showFeedback(element, message, type = 'info') {
        if (!element) {
            console.error('Feedback element not found');
            return;
        }
        element.innerHTML = message;
        element.className = `feedback-area ${type}`;
        element.classList.remove('hidden');
        
        // Auto-hide feedback after 5 seconds
        setTimeout(() => {
            element.classList.add('hidden');
        }, 5000);
    }

    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--color-success);
            color: var(--color-btn-primary-text, white);
            padding: var(--space-12) var(--space-16);
            border-radius: var(--radius-base);
            box-shadow: var(--shadow-lg);
            z-index: 1001;
            animation: slideInRight 0.5s ease-out;
            max-width: 300px;
            word-wrap: break-word;
        `;
        
        // Add slide animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease-out forwards';
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 500);
        }, 3000);
    }

    function updateProgress(section, increment = 1) {
        if (!currentState.progress[section]) return;
        
        currentState.progress[section].completed = Math.min(
            currentState.progress[section].total,
            currentState.progress[section].completed + increment
        );
        
        const progressPercentage = (currentState.progress[section].completed / currentState.progress[section].total) * 100;
        
        // Update progress bar
        const progressElement = document.getElementById(`${section}Progress`);
        const textElement = document.getElementById(`${section}Text`);
        
        if (progressElement) {
            progressElement.style.width = `${progressPercentage}%`;
        }
        
        if (textElement) {
            textElement.textContent = `${currentState.progress[section].completed}/${currentState.progress[section].total} completed`;
        }
        
        console.log(`Progress updated: ${section} - ${progressPercentage}%`);
        showNotification(`🎉 Progress updated! ${section} section: ${Math.round(progressPercentage)}%`);
    }

    // FIXED Navigation System
    function showSection(sectionId) {
        console.log('Navigating to section:', sectionId);
        
        try {
            // Handle home/hero section
            if (sectionId === 'home') {
                showHome();
                return;
            }
            
            // Hide hero and progress sections when showing practice sections
            const heroSection = document.getElementById('heroSection');
            const progressSection = document.getElementById('progressSection');
            
            if (heroSection) {
                heroSection.style.display = 'none';
            }
            if (progressSection) {
                progressSection.style.display = 'none';
            }
            
            // Hide all practice sections
            const allSections = document.querySelectorAll('.section');
            allSections.forEach(section => {
                section.classList.add('hidden');
            });
            
            // Show target section
            const targetSection = document.getElementById(`${sectionId}-section`);
            if (targetSection) {
                targetSection.classList.remove('hidden');
                currentState.activeSection = sectionId;
                
                // Initialize section content
                setTimeout(() => initializeSectionContent(sectionId), 100);
                
                console.log(`Successfully showing section: ${sectionId}`);
            } else {
                console.error(`Section not found: ${sectionId}-section`);
                showHome();
            }
            
            // Update navigation
            updateNavigation(sectionId);
            
        } catch (error) {
            console.error('Error navigating to section:', error);
            showHome();
        }
    }

    function showHome() {
        console.log('Showing home');
        
        // Show hero and progress sections
        const heroSection = document.getElementById('heroSection');
        const progressSection = document.getElementById('progressSection');
        
        if (heroSection) heroSection.style.display = 'block';
        if (progressSection) progressSection.style.display = 'block';
        
        // Hide all practice sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.add('hidden');
        });
        
        currentState.activeSection = 'home';
        updateNavigation('home');
    }

    function updateNavigation(activeSection) {
        // Update nav buttons
        document.querySelectorAll('.nav__item').forEach(item => {
            item.classList.remove('active');
        });
        
        if (activeSection !== 'home') {
            const activeNavItem = document.querySelector(`[data-section="${activeSection}"]`);
            if (activeNavItem) {
                activeNavItem.classList.add('active');
            }
        }
    }

    function initializeSectionContent(sectionId) {
        console.log('Initializing content for section:', sectionId);
        switch (sectionId) {
            case 'vocab':
                loadVocabularyWord();
                switchTab('sentence'); // Default to first tab
                break;
            case 'grammar':
                loadGrammarExercise();
                break;
            case 'speaking':
                loadSpeakingTopic();
                loadNewTongueTwister();
                break;
            case 'reading':
                loadReadingPassage();
                break;
            case 'games':
                initializeGames();
                break;
        }
    }

    // FIXED Tab System
    function switchTab(tabName) {
        console.log('Switching to tab:', tabName);
        
        currentState.activeTab = tabName;
        
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.tab === tabName) {
                btn.classList.add('active');
            }
        });
        
        // Update tab content - hide all, show selected
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.add('hidden');
        });
        
        const targetContent = document.getElementById(`${tabName}-tab`);
        if (targetContent) {
            targetContent.classList.remove('hidden');
            console.log(`Tab switched to: ${tabName}`);
        } else {
            console.error(`Tab content not found: ${tabName}-tab`);
        }
    }

    // Vocabulary Section Functions - FIXED
    function loadVocabularyWord(index = currentState.currentWordIndex) {
        const word = appData.vocabularyWords[index];
        if (!word) {
            console.error('Word not found at index:', index);
            return;
        }

        console.log('Loading vocabulary word:', word.word);

        // Update word display elements
        updateElement('currentWord', word.word);
        updateElement('wordPhonetic', word.phonetic);
        updateElement('wordMeaning', word.meaning);
        updateElement('wordExample', `"${word.example}"`);
        updateElement('quizQuestion', `What does "${word.word}" mean?`);
        
        // Clear inputs and feedback
        const sentenceInput = document.getElementById('sentenceInput');
        if (sentenceInput) sentenceInput.value = '';
        
        // Hide all feedback
        hideAllFeedback();
        
        // Update quiz options
        updateQuizOptions(word);
        
        // Reset match game
        resetMatchGame();
    }

    function updateElement(id, content) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = content;
        } else {
            console.warn(`Element not found: ${id}`);
        }
    }

    function hideAllFeedback() {
        const feedbacks = ['sentenceFeedback', 'quizFeedback', 'matchFeedback', 'grammarFeedback', 'readingFeedback'];
        feedbacks.forEach(id => {
            const element = document.getElementById(id);
            if (element) element.classList.add('hidden');
        });
    }

    function updateQuizOptions(word) {
        const options = document.querySelectorAll('.quiz-option');
        if (options.length < 4) return;
        
        const correctAnswer = word.meaning;
        const wrongAnswers = [
            "Very expensive and luxury item",
            "Difficult to understand concept", 
            "Made of multiple bright colors"
        ];
        
        // Set correct answer to first option
        options[0].textContent = correctAnswer;
        options[0].dataset.correct = 'true';
        
        // Set wrong answers
        for (let i = 1; i < Math.min(4, wrongAnswers.length + 1); i++) {
            options[i].textContent = wrongAnswers[i-1];
            options[i].dataset.correct = 'false';
        }
        
        // Shuffle options visually
        const parent = options[0].parentNode;
        const optionsArray = Array.from(options);
        
        for (let i = optionsArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [optionsArray[i], optionsArray[j]] = [optionsArray[j], optionsArray[i]];
        }
        
        // Reset styles and reattach
        optionsArray.forEach(option => {
            option.className = 'quiz-option';
            parent.appendChild(option);
        });
    }

    function resetMatchGame() {
        const words = appData.vocabularyWords.slice(0, 3);
        const wordElements = document.querySelectorAll('#matchWords .match-item');
        const meaningElements = document.querySelectorAll('#matchMeanings .match-item');
        
        words.forEach((word, index) => {
            if (wordElements[index]) {
                wordElements[index].textContent = word.word;
                wordElements[index].dataset.word = word.word.toLowerCase();
            }
            if (meaningElements[index]) {
                const shortMeaning = word.meaning.length > 25 
                    ? word.meaning.substring(0, 25) + '...' 
                    : word.meaning;
                meaningElements[index].textContent = shortMeaning;
                meaningElements[index].dataset.meaning = word.word.toLowerCase();
            }
        });
        
        // Reset all match items
        document.querySelectorAll('.match-item').forEach(item => {
            item.className = 'match-item';
        });
        
        currentState.selectedMatchItem = null;
        currentState.scores.matchScore = 0;
        updateElement('matchScore', '0');
    }

    // FIXED Vocabulary Functions
    function checkSentence() {
        console.log('Checking sentence...');
        const input = document.getElementById('sentenceInput');
        const feedback = document.getElementById('sentenceFeedback');
        
        if (!input || !feedback) {
            console.error('Input or feedback element not found');
            return;
        }
        
        const sentence = input.value.trim();
        const currentWord = appData.vocabularyWords[currentState.currentWordIndex].word;
        
        if (!sentence) {
            showFeedback(feedback, '⚠️ Please write a sentence first.', 'error');
            return;
        }
        
        if (sentence.toLowerCase().includes(currentWord.toLowerCase())) {
            showFeedback(feedback, `🎉 Excellent! You used "${currentWord}" correctly in your sentence!`, 'success');
            updateProgress('vocab');
        } else {
            showFeedback(feedback, `❌ Don't forget to include the word "${currentWord}" in your sentence. Try again!`, 'warning');
        }
    }

    function checkQuizAnswer(selectedOption) {
        console.log('Checking quiz answer...');
        if (!selectedOption) return;
        
        const isCorrect = selectedOption.dataset.correct === 'true';
        const feedback = document.getElementById('quizFeedback');
        const options = document.querySelectorAll('.quiz-option');
        
        // Disable all options and show results
        options.forEach(option => {
            option.style.pointerEvents = 'none';
            if (option.dataset.correct === 'true') {
                option.classList.add('correct');
            } else if (option === selectedOption && !isCorrect) {
                option.classList.add('wrong');
            }
        });
        
        if (isCorrect) {
            showFeedback(feedback, '🎉 Correct! Well done!', 'success');
            updateProgress('vocab');
        } else {
            showFeedback(feedback, '❌ Not correct. The right answer is highlighted in green.', 'error');
        }
        
        // Re-enable options after 3 seconds
        setTimeout(() => {
            options.forEach(option => {
                option.style.pointerEvents = 'auto';
                option.classList.remove('correct', 'wrong');
            });
        }, 3000);
    }

    function selectMatchItem(item) {
        if (item.classList.contains('matched')) return;
        
        if (currentState.selectedMatchItem) {
            const word1 = currentState.selectedMatchItem.dataset.word || currentState.selectedMatchItem.dataset.meaning;
            const word2 = item.dataset.word || item.dataset.meaning;
            
            if (word1 === word2 && currentState.selectedMatchItem !== item) {
                // Correct match
                currentState.selectedMatchItem.classList.add('matched');
                item.classList.add('matched');
                currentState.scores.matchScore++;
                
                updateElement('matchScore', currentState.scores.matchScore.toString());
                
                if (currentState.scores.matchScore === 3) {
                    const feedback = document.getElementById('matchFeedback');
                    showFeedback(feedback, '🎉 Perfect! You matched all words correctly!', 'success');
                    updateProgress('vocab');
                }
            }
            
            currentState.selectedMatchItem.classList.remove('selected');
            currentState.selectedMatchItem = null;
        } else {
            currentState.selectedMatchItem = item;
            item.classList.add('selected');
        }
    }

    // Grammar Section - FIXED
    function loadGrammarExercise(index = currentState.currentGrammarIndex) {
        const exercise = appData.grammarExercises[index];
        if (!exercise) {
            console.error('Exercise not found at index:', index);
            return;
        }

        console.log('Loading grammar exercise:', exercise.id);

        updateElement('exerciseInstruction', exercise.instruction);
        
        const wordBank = document.getElementById('wordBank');
        const dropZone = document.getElementById('sentenceDropZone');
        
        if (wordBank && dropZone) {
            // Clear existing content
            wordBank.innerHTML = '';
            dropZone.innerHTML = '<div class="drop-placeholder">Drop words here to build your sentence</div>';
            
            // Create draggable words
            exercise.words.forEach(word => {
                const wordElement = document.createElement('div');
                wordElement.className = 'draggable-word';
                wordElement.textContent = word;
                wordElement.draggable = true;
                
                // Add event listeners
                wordElement.addEventListener('dragstart', (e) => {
                    e.dataTransfer.setData('text/plain', word);
                    wordElement.classList.add('dragging');
                });
                
                wordElement.addEventListener('dragend', () => {
                    wordElement.classList.remove('dragging');
                });
                
                // Mobile touch support
                wordElement.addEventListener('click', () => {
                    addWordToSentence(word);
                    wordElement.remove();
                });
                
                wordBank.appendChild(wordElement);
            });
            
            setupDropZone(dropZone);
        }
        
        hideAllFeedback();
    }

    function setupDropZone(dropZone) {
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('drag-over');
        });
        
        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('drag-over');
        });
        
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            const word = e.dataTransfer.getData('text/plain');
            dropZone.classList.remove('drag-over');
            addWordToSentence(word);
            
            // Remove dragged word from bank
            const draggedElement = document.querySelector('.draggable-word.dragging');
            if (draggedElement) {
                draggedElement.remove();
            }
        });
    }

    function addWordToSentence(word) {
        const dropZone = document.getElementById('sentenceDropZone');
        if (!dropZone) return;
        
        const placeholder = dropZone.querySelector('.drop-placeholder');
        if (placeholder) placeholder.remove();
        
        const wordElement = document.createElement('div');
        wordElement.className = 'draggable-word';
        wordElement.textContent = word;
        wordElement.addEventListener('click', () => returnWordToBank(wordElement, word));
        
        dropZone.appendChild(wordElement);
    }

    function returnWordToBank(wordElement, word) {
        const wordBank = document.getElementById('wordBank');
        const dropZone = document.getElementById('sentenceDropZone');
        
        if (!wordBank) return;
        
        // Create new word element for bank
        const newWordElement = document.createElement('div');
        newWordElement.className = 'draggable-word';
        newWordElement.textContent = word;
        newWordElement.draggable = true;
        
        // Add drag events
        newWordElement.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', word);
            newWordElement.classList.add('dragging');
        });
        
        newWordElement.addEventListener('dragend', () => {
            newWordElement.classList.remove('dragging');
        });
        
        newWordElement.addEventListener('click', () => {
            addWordToSentence(word);
            newWordElement.remove();
        });
        
        wordBank.appendChild(newWordElement);
        wordElement.remove();
        
        // Add placeholder if drop zone is empty
        if (dropZone && dropZone.children.length === 0) {
            dropZone.innerHTML = '<div class="drop-placeholder">Drop words here to build your sentence</div>';
        }
    }

    function checkGrammarAnswer() {
        console.log('Checking grammar answer...');
        const dropZone = document.getElementById('sentenceDropZone');
        const feedback = document.getElementById('grammarFeedback');
        
        if (!dropZone || !feedback) return;
        
        const words = Array.from(dropZone.querySelectorAll('.draggable-word')).map(el => el.textContent);
        const userSentence = words.join(' ');
        const exercise = appData.grammarExercises[currentState.currentGrammarIndex];
        const correctAnswer = exercise.correctAnswer;
        
        const normalizeText = (text) => text.toLowerCase().replace(/[^\w\s]/g, '').trim();
        
        if (normalizeText(userSentence) === normalizeText(correctAnswer)) {
            showFeedback(feedback, '🎉 Excellent! Your sentence is correct!', 'success');
            updateProgress('grammar');
        } else {
            showFeedback(feedback, `❌ Not quite right. The correct answer is: "${correctAnswer}"`, 'error');
        }
    }

    // Speaking Section - FIXED
    function loadSpeakingTopic() {
        const topic = getRandomItem(appData.speakingPrompts);
        
        updateElement('speakingTopic', topic.topic);
        updateElement('speakingTips', `💡 Tips: ${getDifficultyTips(topic.difficulty)}`);
        
        // Update difficulty buttons
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.level === topic.difficulty) {
                btn.classList.add('active');
                currentState.speakingTimeLeft = topic.timeLimit;
            }
        });
        
        updateTimerDisplay();
    }

    function getDifficultyTips(difficulty) {
        const tips = {
            beginner: 'Keep it simple and personal. Share your experiences.',
            intermediate: 'Include examples and details. Organize your thoughts.',
            advanced: 'Analyze different perspectives. Use complex vocabulary.'
        };
        return tips[difficulty] || tips.beginner;
    }

    function updateTimerDisplay() {
        const minutes = Math.floor(currentState.speakingTimeLeft / 60);
        const seconds = currentState.speakingTimeLeft % 60;
        updateElement('timerDisplay', `${minutes}:${seconds.toString().padStart(2, '0')}`);
    }

    function startSpeakingTimer() {
        console.log('Starting speaking timer...');
        const timerBtn = document.getElementById('startTimer');
        const timerFill = document.getElementById('timerFill');
        
        if (!timerBtn || currentState.speakingTimer) return;
        
        timerBtn.textContent = '🎤 Speaking...';
        timerBtn.disabled = true;
        timerBtn.classList.add('pulse');
        
        const totalTime = currentState.speakingTimeLeft;
        
        currentState.speakingTimer = setInterval(() => {
            currentState.speakingTimeLeft--;
            updateTimerDisplay();
            
            const progress = ((totalTime - currentState.speakingTimeLeft) / totalTime) * 100;
            if (timerFill) timerFill.style.width = `${progress}%`;
            
            if (currentState.speakingTimeLeft <= 0) {
                clearInterval(currentState.speakingTimer);
                currentState.speakingTimer = null;
                
                timerBtn.textContent = '🎉 Great Job!';
                timerBtn.classList.remove('pulse');
                
                setTimeout(() => {
                    timerBtn.textContent = '🎤 Start Speaking';
                    timerBtn.disabled = false;
                    currentState.speakingTimeLeft = totalTime;
                    if (timerFill) timerFill.style.width = '100%';
                    updateTimerDisplay();
                }, 3000);
                
                updateProgress('speaking');
            }
        }, 1000);
    }

    function loadNewTongueTwister() {
        const twister = getRandomItem(appData.tongueTwisters);
        updateElement('tongueTwister', `"${twister}"`);
    }

    // Reading Section - FIXED
    function loadReadingPassage(index = currentState.currentReadingIndex) {
        const passage = appData.readingPassages[index];
        if (!passage) return;

        console.log('Loading reading passage:', passage.title);

        updateElement('passageTitle', passage.title);
        updateElement('passageText', passage.text);
        
        const wordCount = passage.text.split(/\s+/).length;
        updateElement('wordCount', wordCount.toString());
        updateElement('estTime', `${Math.ceil(wordCount / 200)} min`);
        updateElement('textLevel', 'Intermediate');
        
        // Load questions
        if (passage.questions.length > 0) {
            updateElement('question1Text', passage.questions[0].question);
            updateReadingOptions(passage.questions[0]);
        }
        
        if (passage.questions.length > 1) {
            updateElement('question2Text', passage.questions[1].question || 'Write a short summary of the main idea.');
        }
        
        // Reset form
        resetReadingForm();
        
        // Start reading timer
        currentState.readingStartTime = Date.now();
        startReadingTimer();
    }

    function updateReadingOptions(question) {
        const options = document.querySelectorAll('#question1Options .radio-label span');
        if (question.options && options.length >= question.options.length) {
            question.options.forEach((option, index) => {
                if (options[index]) {
                    options[index].textContent = option;
                }
            });
        }
    }

    function resetReadingForm() {
        document.querySelectorAll('input[name="q1"]').forEach(radio => {
            radio.checked = false;
        });
        
        const openAnswer = document.getElementById('openAnswer');
        if (openAnswer) openAnswer.value = '';
        
        hideAllFeedback();
    }

    function startReadingTimer() {
        const timerElement = document.getElementById('readingTimer');
        if (!timerElement) return;
        
        const updateTimer = () => {
            if (currentState.readingStartTime) {
                const elapsed = Math.floor((Date.now() - currentState.readingStartTime) / 1000);
                const minutes = Math.floor(elapsed / 60);
                const seconds = elapsed % 60;
                timerElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            }
        };
        
        updateTimer();
        const timerInterval = setInterval(updateTimer, 1000);
        currentState.readingTimer = timerInterval;
    }

    function checkReadingAnswers() {
        console.log('Checking reading answers...');
        const passage = appData.readingPassages[currentState.currentReadingIndex];
        const feedback = document.getElementById('readingFeedback');
        
        if (!passage || !feedback) return;
        
        let score = 0;
        const totalQuestions = passage.questions.length;
        
        // Check multiple choice
        const q1Answer = document.querySelector('input[name="q1"]:checked');
        if (q1Answer && passage.questions[0]) {
            const selectedIndex = Array.from(document.querySelectorAll('input[name="q1"]')).indexOf(q1Answer);
            if (selectedIndex === passage.questions[0].correct) {
                score++;
            }
        }
        
        // Check open answer (give credit for attempting)
        const openAnswer = document.getElementById('openAnswer');
        if (openAnswer && openAnswer.value.trim().length > 10) {
            score++;
        }
        
        const percentage = Math.round((score / totalQuestions) * 100);
        let message = `📊 Score: ${score}/${totalQuestions} (${percentage}%)`;
        let type = 'info';
        
        if (percentage >= 80) {
            message += ' 🎉 Excellent comprehension!';
            type = 'success';
            updateProgress('reading');
        } else if (percentage >= 50) {
            message += ' 👍 Good effort! Keep practicing.';
            type = 'warning';
        } else {
            message += ' 📚 Try reading more carefully.';
            type = 'error';
        }
        
        showFeedback(feedback, message, type);
    }

    // Games Section - FIXED
    function initializeGames() {
        console.log('Initializing games...');
        currentState.scores = { webScore: 0, targetScore: 0, idiomScore: 0 };
        updateGameScores();
        setupWordTargetGame();
        setupIdiomGame();
    }

    function updateGameScores() {
        updateElement('webScore', currentState.scores.webScore.toString());
        updateElement('targetScore', `${currentState.scores.targetScore}/3`);
        updateElement('idiomScore', currentState.scores.idiomScore.toString());
    }

    function addWordToWeb() {
        const input = document.getElementById('wordInput');
        const connections = document.getElementById('webConnections');
        
        if (!input || !connections) return;
        
        const word = input.value.trim();
        if (!word) return;
        
        const wordElement = document.createElement('div');
        wordElement.className = 'web-word';
        wordElement.textContent = word;
        wordElement.style.position = 'absolute';
        
        const angle = Math.random() * 2 * Math.PI;
        const radius = 60 + Math.random() * 40;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        
        wordElement.style.left = `calc(50% + ${x}px)`;
        wordElement.style.top = `calc(50% + ${y}px)`;
        wordElement.style.transform = 'translate(-50%, -50%)';
        
        connections.appendChild(wordElement);
        
        currentState.scores.webScore++;
        updateElement('webScore', currentState.scores.webScore.toString());
        input.value = '';
        
        if (currentState.scores.webScore >= 5) {
            updateProgress('vocab');
        }
    }

    function setupWordTargetGame() {
        const targetWords = document.querySelectorAll('.target-word');
        targetWords.forEach(word => {
            word.addEventListener('click', () => {
                if (word.classList.contains('correct') || word.classList.contains('wrong')) return;
                
                const isCorrect = word.dataset.correct === 'true';
                word.classList.add(isCorrect ? 'correct' : 'wrong');
                
                if (isCorrect) {
                    currentState.scores.targetScore++;
                    updateElement('targetScore', `${currentState.scores.targetScore}/3`);
                    
                    if (currentState.scores.targetScore === 3) {
                        setTimeout(() => {
                            showNotification('🎉 Perfect! You found all the correct answers!');
                            updateProgress('vocab');
                        }, 500);
                    }
                }
            });
        });
    }

    function setupIdiomGame() {
        const idiomCards = document.querySelectorAll('.idiom-card-game');
        idiomCards.forEach(card => {
            card.addEventListener('click', () => selectIdiomCard(card));
        });
        
        loadRandomIdiom();
    }

    function loadRandomIdiom() {
        const idiom = getRandomItem(appData.idioms);
        const display = document.getElementById('currentIdiom');
        
        if (display) {
            const idiomText = display.querySelector('.idiom-text');
            const idiomMeaning = display.querySelector('.idiom-meaning');
            
            if (idiomText) idiomText.textContent = `"${idiom.idiom}"`;
            if (idiomMeaning) idiomMeaning.textContent = idiom.meaning;
        }
    }

    function selectIdiomCard(card) {
        if (card.classList.contains('matched')) return;
        
        if (currentState.selectedIdiomItem) {
            const idiom1 = currentState.selectedIdiomItem.dataset.idiom || currentState.selectedIdiomItem.dataset.meaning;
            const idiom2 = card.dataset.idiom || card.dataset.meaning;
            
            if (idiom1 === idiom2 && currentState.selectedIdiomItem !== card) {
                currentState.selectedIdiomItem.classList.add('matched');
                card.classList.add('matched');
                currentState.scores.idiomScore++;
                
                updateElement('idiomScore', currentState.scores.idiomScore.toString());
                updateProgress('vocab');
            }
            
            currentState.selectedIdiomItem.classList.remove('selected');
            currentState.selectedIdiomItem = null;
        } else {
            currentState.selectedIdiomItem = card;
            card.classList.add('selected');
        }
    }

    // Modal Functions
    function showModal(title, content) {
        const modal = document.getElementById('helpModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        
        if (modal && modalTitle && modalBody) {
            modalTitle.textContent = title;
            modalBody.innerHTML = content;
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }

    function hideModal() {
        const modal = document.getElementById('helpModal');
        if (modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }

    // Theme Functions
    function toggleTheme() {
        const body = document.body;
        const themeToggle = document.getElementById('themeToggle');
        
        if (!body || !themeToggle) return;
        
        const currentTheme = body.dataset.colorScheme || 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.dataset.colorScheme = newTheme;
        themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    }

    // Mobile menu functions
    function toggleMobileMenu() {
        const nav = document.querySelector('.nav');
        const toggle = document.getElementById('mobileMenuToggle');
        
        if (nav && toggle) {
            nav.classList.toggle('mobile-open');
            toggle.classList.toggle('active');
        }
    }

    // Counter animation
    function animateCounters() {
        const counters = document.querySelectorAll('.stat__number[data-target]');
        counters.forEach(counter => {
            const target = parseInt(counter.dataset.target);
            let current = 0;
            const increment = target / 100;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            updateCounter();
        });
    }

    // Event Listeners Setup - FIXED AND COMPREHENSIVE
    function setupEventListeners() {
        console.log('Setting up comprehensive event listeners...');

        try {
            // Navigation - Multiple ways to trigger
            const setupNavigation = () => {
                // Logo home button
                const logo = document.getElementById('logoHome');
                if (logo) {
                    logo.addEventListener('click', () => showSection('home'));
                    logo.style.cursor = 'pointer';
                }

                // Main navigation buttons
                document.querySelectorAll('.nav__item[data-section]').forEach(item => {
                    const section = item.dataset.section;
                    item.addEventListener('click', (e) => {
                        e.preventDefault();
                        console.log('Nav item clicked:', section);
                        showSection(section);
                    });
                });

                // Hero action buttons
                document.querySelectorAll('[data-section]:not(.nav__item)').forEach(btn => {
                    const section = btn.dataset.section;
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        console.log('Action button clicked:', section);
                        showSection(section);
                    });
                });

                // Mobile menu
                const mobileToggle = document.getElementById('mobileMenuToggle');
                if (mobileToggle) {
                    mobileToggle.addEventListener('click', toggleMobileMenu);
                }
            };

            // Vocabulary Section Events
            const setupVocabularyEvents = () => {
                // Tab buttons
                document.querySelectorAll('.tab-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        const tab = btn.dataset.tab;
                        console.log('Tab clicked:', tab);
                        switchTab(tab);
                    });
                });

                // Vocabulary action buttons
                const vocabularyButtons = [
                    { id: 'checkSentence', handler: checkSentence },
                    { id: 'getHint', handler: () => {
                        const feedback = document.getElementById('sentenceFeedback');
                        const word = appData.vocabularyWords[currentState.currentWordIndex];
                        showFeedback(feedback, `💡 Hint: Try describing something that is ${word.meaning.toLowerCase().substring(0, 30)}...`, 'info');
                    }},
                    { id: 'aiHelp', handler: () => {
                        const word = appData.vocabularyWords[currentState.currentWordIndex];
                        showModal('AI Writing Help', `
                            <div style="text-align: left;">
                                <h4>Writing tips for "${word.word}":</h4>
                                <ul>
                                    <li>Start with a simple subject</li>
                                    <li>Use the word naturally in context</li>
                                    <li>Add details to make it interesting</li>
                                    <li>Check that your sentence makes sense</li>
                                </ul>
                                <p><strong>Example:</strong> "The new smartphone is very ${word.word.toLowerCase()} because it can..."</p>
                            </div>
                        `);
                    }},
                    { id: 'pronuncieBtn', handler: () => {
                        const btn = document.getElementById('pronounceBtn');
                        if (btn) {
                            btn.style.transform = 'scale(1.2)';
                            setTimeout(() => btn.style.transform = 'scale(1)', 200);
                        }
                        // Speech synthesis if available
                        if ('speechSynthesis' in window) {
                            const word = appData.vocabularyWords[currentState.currentWordIndex].word;
                            const utterance = new SpeechSynthesisUtterance(word);
                            utterance.rate = 0.8;
                            speechSynthesis.speak(utterance);
                        }
                    }},
                    { id: 'newWord', handler: () => {
                        currentState.currentWordIndex = (currentState.currentWordIndex + 1) % appData.vocabularyWords.length;
                        loadVocabularyWord();
                    }},
                    { id: 'addToCollection', handler: () => {
                        const word = appData.vocabularyWords[currentState.currentWordIndex];
                        showNotification(`📝 "${word.word}" added to your collection!`);
                    }}
                ];

                vocabularyButtons.forEach(({ id, handler }) => {
                    const element = document.getElementById(id);
                    if (element) {
                        element.addEventListener('click', (e) => {
                            e.preventDefault();
                            console.log('Vocabulary button clicked:', id);
                            handler();
                        });
                    }
                });

                // Quiz options
                document.querySelectorAll('.quiz-option').forEach(option => {
                    option.addEventListener('click', (e) => {
                        e.preventDefault();
                        console.log('Quiz option clicked');
                        checkQuizAnswer(option);
                    });
                });

                // Match items
                document.querySelectorAll('.match-item').forEach(item => {
                    item.addEventListener('click', (e) => {
                        e.preventDefault();
                        console.log('Match item clicked');
                        selectMatchItem(item);
                    });
                });

                // Sentence input enter key
                const sentenceInput = document.getElementById('sentenceInput');
                if (sentenceInput) {
                    sentenceInput.addEventListener('keypress', (e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            checkSentence();
                        }
                    });
                }
            };

            // Grammar Section Events
            const setupGrammarEvents = () => {
                const grammarButtons = [
                    { id: 'checkGrammar', handler: checkGrammarAnswer },
                    { id: 'resetGrammar', handler: () => loadGrammarExercise(currentState.currentGrammarIndex) },
                    { id: 'nextGrammar', handler: () => {
                        currentState.currentGrammarIndex = (currentState.currentGrammarIndex + 1) % appData.grammarExercises.length;
                        loadGrammarExercise();
                    }}
                ];

                grammarButtons.forEach(({ id, handler }) => {
                    const element = document.getElementById(id);
                    if (element) {
                        element.addEventListener('click', (e) => {
                            e.preventDefault();
                            console.log('Grammar button clicked:', id);
                            handler();
                        });
                    }
                });
            };

            // Speaking Section Events
            const setupSpeakingEvents = () => {
                const speakingButtons = [
                    { id: 'startTimer', handler: startSpeakingTimer },
                    { id: 'newTopic', handler: loadSpeakingTopic },
                    { id: 'newTongue', handler: loadNewTongueTwister },
                    { id: 'recordTips', handler: () => {
                        showModal('Recording Tips', `
                            <div style="text-align: left;">
                                <h4>📱 How to Practice Speaking:</h4>
                                <ul>
                                    <li>🎤 Find a quiet space to practice</li>
                                    <li>📱 Use your phone's voice recorder app</li>
                                    <li>🗣️ Speak clearly and at a natural pace</li>
                                    <li>⏱️ Don't worry about filling the entire time</li>
                                    <li>🔄 Practice the same topic multiple times</li>
                                    <li>🎯 Focus on fluency over perfection</li>
                                </ul>
                            </div>
                        `);
                    }},
                    { id: 'practicePhases', handler: () => {
                        showModal('Useful Speaking Phrases', `
                            <div style="text-align: left;">
                                <h4>🗣️ Helpful Phrases for Speaking:</h4>
                                <p><strong>Starting:</strong> "Let me think about this...", "In my opinion..."</p>
                                <p><strong>Continuing:</strong> "Another point is...", "What's more..."</p>
                                <p><strong>Concluding:</strong> "To sum up...", "In conclusion..."</p>
                            </div>
                        `);
                    }}
                ];

                speakingButtons.forEach(({ id, handler }) => {
                    const element = document.getElementById(id);
                    if (element) {
                        element.addEventListener('click', (e) => {
                            e.preventDefault();
                            console.log('Speaking button clicked:', id);
                            handler();
                        });
                    }
                });

                // Difficulty buttons
                document.querySelectorAll('.difficulty-btn').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.preventDefault();
                        const level = btn.dataset.level;
                        const time = parseInt(btn.dataset.time);
                        
                        document.querySelectorAll('.difficulty-btn').forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                        
                        currentState.speakingTimeLeft = time;
                        updateTimerDisplay();
                    });
                });
            };

            // Reading Section Events
            const setupReadingEvents = () => {
                const readingButtons = [
                    { id: 'checkReading', handler: checkReadingAnswers },
                    { id: 'newPassage', handler: () => {
                        currentState.currentReadingIndex = (currentState.currentReadingIndex + 1) % appData.readingPassages.length;
                        loadReadingPassage();
                    }},
                    { id: 'highlightMode', handler: () => {
                        showModal('Reading Tips', `
                            <div style="text-align: left;">
                                <h4>🖍️ Active Reading Strategies:</h4>
                                <ul>
                                    <li>🔍 Scan first: Read the questions before the passage</li>
                                    <li>📝 Take notes: Write key points as you read</li>
                                    <li>🎯 Look for keywords: Find words that match the questions</li>
                                    <li>💡 Understand context: Don't just memorize, understand meaning</li>
                                </ul>
                            </div>
                        `);
                    }}
                ];

                readingButtons.forEach(({ id, handler }) => {
                    const element = document.getElementById(id);
                    if (element) {
                        element.addEventListener('click', (e) => {
                            e.preventDefault();
                            console.log('Reading button clicked:', id);
                            handler();
                        });
                    }
                });
            };

            // Games Section Events
            const setupGamesEvents = () => {
                // Word web
                const addWordBtn = document.getElementById('addWord');
                const wordInput = document.getElementById('wordInput');
                
                if (addWordBtn) {
                    addWordBtn.addEventListener('click', (e) => {
                        e.preventDefault();
                        console.log('Add word button clicked');
                        addWordToWeb();
                    });
                }
                
                if (wordInput) {
                    wordInput.addEventListener('keypress', (e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            addWordToWeb();
                        }
                    });
                }

                // Other game buttons
                const gameButtons = [
                    { id: 'newTargetGame', handler: () => {
                        document.querySelectorAll('.target-word').forEach(word => {
                            word.classList.remove('correct', 'wrong');
                        });
                        currentState.scores.targetScore = 0;
                        updateGameScores();
                        showNotification('🎮 New game started!');
                    }},
                    { id: 'newIdiom', handler: () => {
                        document.querySelectorAll('.idiom-card-game').forEach(card => {
                            card.classList.remove('matched', 'selected');
                        });
                        currentState.selectedIdiomItem = null;
                        currentState.scores.idiomScore = 0;
                        updateGameScores();
                        loadRandomIdiom();
                    }}
                ];

                gameButtons.forEach(({ id, handler }) => {
                    const element = document.getElementById(id);
                    if (element) {
                        element.addEventListener('click', (e) => {
                            e.preventDefault();
                            console.log('Game button clicked:', id);
                            handler();
                        });
                    }
                });
            };

            // Modal and Theme Events
            const setupModalAndThemeEvents = () => {
                // Modal close
                const closeModalBtn = document.getElementById('closeModal');
                if (closeModalBtn) {
                    closeModalBtn.addEventListener('click', hideModal);
                }

                const modalOverlay = document.querySelector('.modal-overlay');
                if (modalOverlay) {
                    modalOverlay.addEventListener('click', hideModal);
                }

                // ESC key to close modal
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape') {
                        hideModal();
                    }
                });

                // Theme toggle
                const themeToggle = document.getElementById('themeToggle');
                if (themeToggle) {
                    themeToggle.addEventListener('click', toggleTheme);
                }
            };

            // Progress view button
            const viewProgressBtn = document.getElementById('viewProgress');
            if (viewProgressBtn) {
                viewProgressBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    // Scroll to progress section
                    const progressSection = document.getElementById('progressSection');
                    if (progressSection) {
                        progressSection.scrollIntoView({ behavior: 'smooth' });
                    }
                });
            }

            // Execute all setup functions
            setupNavigation();
            setupVocabularyEvents();
            setupGrammarEvents();
            setupSpeakingEvents();
            setupReadingEvents();
            setupGamesEvents();
            setupModalAndThemeEvents();

            console.log('✅ All event listeners setup completed successfully!');
            
        } catch (error) {
            console.error('❌ Error setting up event listeners:', error);
        }
    }

    // Initialize Application
    function initializeApp() {
        console.log('🚀 Initializing Enhanced English Workout App...');
        
        try {
            // Setup all event listeners first
            setupEventListeners();
            
            // Show home by default
            showHome();
            
            // Animate counters after delay
            setTimeout(animateCounters, 500);
            
            // Add loaded class
            setTimeout(() => {
                document.body.classList.add('loaded');
            }, 100);
            
            console.log('✅ App initialized successfully!');
            
        } catch (error) {
            console.error('❌ Critical error during app initialization:', error);
            
            // Show user-friendly error
            document.body.innerHTML = `
                <div style="display: flex; align-items: center; justify-content: center; height: 100vh; flex-direction: column; text-align: center; padding: 20px; font-family: system-ui;">
                    <h2 style="color: #c0152f; margin-bottom: 16px;">⚠️ Application Error</h2>
                    <p style="color: #626c71; margin-bottom: 16px;">Sorry, there was a problem loading the application.</p>
                    <button onclick="location.reload()" style="background: #218085; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-size: 16px;">
                        🔄 Reload Page
                    </button>
                </div>
            `;
        }
    }

    // Start the application
    initializeApp();

    // Export for debugging
    window.EnglishWorkoutApp = {
        showSection,
        currentState,
        appData,
        checkSentence,
        switchTab
    };
});