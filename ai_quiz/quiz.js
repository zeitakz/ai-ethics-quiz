// ==================== AI ETHICS QUIZ - MAIN LOGIC ====================

// ==================== STATE MANAGEMENT ====================
let currentQuestionIndex = 0;
let userAnswers = [];
let randomizedQuestions = []; // Store questions with randomized answers

// ==================== DOM ELEMENTS ====================
const welcomeScreen = document.getElementById('welcome-screen');
const questionScreen = document.getElementById('question-screen');
const loadingScreen = document.getElementById('loading-screen');
const emailGateScreen = document.getElementById('email-gate-screen');
const resultsScreen = document.getElementById('results-screen');

const startBtn = document.getElementById('start-btn');
const retakeBtn = document.getElementById('retake-btn');
const skipBtn = document.getElementById('skip-btn');

const questionCounter = document.getElementById('question-counter');
const progressFill = document.getElementById('progress-fill');
const scenario = document.getElementById('scenario');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const sliderContainer = document.getElementById('slider-container');

const slider = document.getElementById('slider');
const sliderValue = document.getElementById('slider-value');
const sliderNextBtn = document.getElementById('slider-next-btn');
const labelLeft = document.getElementById('label-left');
const labelCenter = document.getElementById('label-center');
const labelRight = document.getElementById('label-right');

const profileName = document.getElementById('profile-name');
const profileTagline = document.getElementById('profile-tagline');
const profileDescription = document.getElementById('profile-description');
const traitsList = document.getElementById('traits-list');
const recommendationText = document.getElementById('recommendation-text');

const emailForm = document.getElementById('email-form');
const emailInput = document.getElementById('email-input');
const emailFeedback = document.getElementById('email-feedback');

const gateEmailForm = document.getElementById('gate-email-form');
const gateEmailInput = document.getElementById('gate-email-input');
const gateEmailFeedback = document.getElementById('gate-email-feedback');

// ==================== EVENT LISTENERS ====================
startBtn.addEventListener('click', startQuiz);
retakeBtn.addEventListener('click', resetQuiz);
skipBtn.addEventListener('click', skipToResults);
sliderNextBtn.addEventListener('click', handleSliderNext);
slider.addEventListener('input', updateSliderValue);
emailForm.addEventListener('submit', handleEmailSubmit);
gateEmailForm.addEventListener('submit', handleGateEmailSubmit);

// ==================== RANDOMIZATION ====================

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function randomizeAnswers(questions) {
    return questions.map(question => {
        // Only randomize multiple-choice questions, not slider
        if (question.type === 'multiple-choice' && question.answers) {
            return {
                ...question,
                answers: shuffleArray(question.answers)
            };
        }
        return question;
    });
}

// ==================== QUIZ FLOW ====================

function startQuiz() {
    currentQuestionIndex = 0;
    userAnswers = [];

    // Randomize answer order for multiple-choice questions (only once)
    if (randomizedQuestions.length === 0) {
        randomizedQuestions = randomizeAnswers(QUIZ_DATA.questions);
    }

    showScreen(questionScreen);
    loadQuestion();
}

function resetQuiz() {
    currentQuestionIndex = 0;
    userAnswers = [];
    emailFeedback.textContent = '';
    emailInput.value = '';
    showScreen(welcomeScreen);
}

function showScreen(screen) {
    welcomeScreen.classList.remove('active');
    questionScreen.classList.remove('active');
    loadingScreen.classList.remove('active');
    emailGateScreen.classList.remove('active');
    resultsScreen.classList.remove('active');
    screen.classList.add('active');
}

// ==================== QUESTION RENDERING ====================

function loadQuestion() {
    const question = randomizedQuestions[currentQuestionIndex];
    const totalQuestions = randomizedQuestions.length;

    // Update progress
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${totalQuestions}`;
    const progressPercent = ((currentQuestionIndex + 1) / totalQuestions) * 100;
    progressFill.style.width = `${progressPercent}%`;

    // Clear previous content
    answersContainer.innerHTML = '';
    sliderContainer.style.display = 'none';
    answersContainer.style.display = 'none';

    // Render based on question type
    if (question.type === 'multiple-choice') {
        renderMultipleChoice(question);
    } else if (question.type === 'slider') {
        renderSlider(question);
    }
}

function renderMultipleChoice(question) {
    // Hide scenario (not used in this quiz)
    scenario.style.display = 'none';

    questionText.textContent = question.question;
    answersContainer.style.display = 'flex';

    // Create answer buttons (already randomized)
    question.answers.forEach((answer) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer.text;
        button.addEventListener('click', () => handleAnswerClick(answer));
        answersContainer.appendChild(button);
    });
}

function renderSlider(question) {
    scenario.style.display = 'none';
    questionText.textContent = question.question;
    sliderContainer.style.display = 'block';

    // Set slider attributes
    slider.min = question.min;
    slider.max = question.max;
    slider.value = question.default;

    // Set labels
    labelLeft.textContent = question.labels.left;
    labelCenter.textContent = question.labels.center;
    labelRight.textContent = question.labels.right;

    // Update slider value display
    sliderValue.textContent = question.default;
}

// ==================== ANSWER HANDLING ====================

function handleAnswerClick(answer) {
    // Save answer
    userAnswers.push(answer);

    // Move to next question or show loading screen
    currentQuestionIndex++;
    if (currentQuestionIndex < randomizedQuestions.length) {
        loadQuestion();
    } else {
        showLoadingThenGate();
    }
}

function handleSliderNext() {
    const question = randomizedQuestions[currentQuestionIndex];
    const value = parseInt(slider.value);

    // Find which profile this value maps to
    const matchedScoring = question.scoring.find(
        s => value >= s.range[0] && value <= s.range[1]
    );

    // Save answer with value and matched profile
    userAnswers.push({
        value: value,
        matchedProfile: matchedScoring.profile
    });

    // Move to next question or show loading screen
    currentQuestionIndex++;
    if (currentQuestionIndex < randomizedQuestions.length) {
        loadQuestion();
    } else {
        showLoadingThenGate();
    }
}

function showLoadingThenGate() {
    // Show loading screen
    showScreen(loadingScreen);

    // Wait 1.5 seconds, then show email gate
    setTimeout(() => {
        showScreen(emailGateScreen);
    }, 1500);
}

function skipToResults() {
    showResults();
}

async function handleGateEmailSubmit(e) {
    e.preventDefault();

    const email = gateEmailInput.value.trim();
    if (!email) {
        showGateEmailFeedback('Please enter a valid email address.', 'error');
        return;
    }

    // Get current profile for metadata
    const result = calculateProfile(userAnswers);
    const profileKey = result.primary;

    try {
        showGateEmailFeedback('Subscribing...', '');

        // Submit to Substack
        const success = await submitToSubstack(email, profileKey);

        if (success) {
            showGateEmailFeedback('Thanks for subscribing!', 'success');
            // Wait a moment, then show results
            setTimeout(() => {
                showResults();
            }, 1000);
        } else {
            showGateEmailFeedback('Something went wrong. Showing results anyway...', 'error');
            setTimeout(() => {
                showResults();
            }, 2000);
        }
    } catch (error) {
        console.error('Email submission error:', error);
        showGateEmailFeedback('Unable to subscribe. Showing results...', 'error');
        setTimeout(() => {
            showResults();
        }, 2000);
    }
}

function showGateEmailFeedback(message, type) {
    gateEmailFeedback.textContent = message;
    gateEmailFeedback.className = 'email-feedback';
    if (type) {
        gateEmailFeedback.classList.add(type);
    }
}

function updateSliderValue() {
    sliderValue.textContent = slider.value;
}

// ==================== SCORING ALGORITHM ====================

function calculateProfile(answers) {
    const scores = {};

    // Initialize all profile scores to 0
    Object.keys(QUIZ_DATA.profiles).forEach(profile => {
        scores[profile] = 0;
    });

    // Calculate scores from each answer
    answers.forEach((answer, index) => {
        const question = randomizedQuestions[index];

        if (question.type === 'multiple-choice') {
            // Point accumulation from selected answer
            Object.entries(answer.profiles).forEach(([profile, points]) => {
                scores[profile] += points;
            });
        } else if (question.type === 'slider') {
            // Slider assigns strong weight to matched profile
            const sliderWeight = 5; // Give slider question strong influence
            scores[answer.matchedProfile] += sliderWeight;
        }
    });

    // Find profile with highest score
    const sortedProfiles = Object.entries(scores)
        .sort((a, b) => b[1] - a[1]);

    // Handle ties: use Question 4 as tiebreaker
    let primaryProfile = sortedProfiles[0][0];

    if (sortedProfiles.length > 1 && sortedProfiles[0][1] === sortedProfiles[1][1]) {
        // There's a tie - use Question 4 (index 3) as tiebreaker
        const question4Answer = answers[3];
        if (question4Answer && question4Answer.profiles) {
            const question4Profile = Object.keys(question4Answer.profiles)[0];
            // If Question 4's profile is among the tied profiles, use it
            const tiedProfiles = sortedProfiles
                .filter(p => p[1] === sortedProfiles[0][1])
                .map(p => p[0]);
            if (tiedProfiles.includes(question4Profile)) {
                primaryProfile = question4Profile;
            }
        }
    }

    return {
        primary: primaryProfile,
        scores: scores,
        sortedProfiles: sortedProfiles
    };
}

// ==================== RESULTS DISPLAY ====================

function showResults() {
    const result = calculateProfile(userAnswers);
    const profile = QUIZ_DATA.profiles[result.primary];

    // Display profile information
    profileName.textContent = profile.name;
    profileTagline.textContent = profile.tagline;
    profileDescription.textContent = profile.description;

    // Display traits
    traitsList.innerHTML = '';
    profile.traits.forEach(trait => {
        const badge = document.createElement('span');
        badge.className = 'trait-badge';
        badge.textContent = trait;
        traitsList.appendChild(badge);
    });

    // Display recommendation
    recommendationText.textContent = profile.recommendation;

    // Show results screen
    showScreen(resultsScreen);

    // Log scores for debugging (optional - remove in production)
    console.log('Quiz Results:', {
        profile: result.primary,
        scores: result.scores,
        answers: userAnswers
    });
}

// ==================== EMAIL OPT-IN ====================

async function handleEmailSubmit(e) {
    e.preventDefault();

    const email = emailInput.value.trim();
    if (!email) {
        showEmailFeedback('Please enter a valid email address.', 'error');
        return;
    }

    // Get current profile for metadata
    const result = calculateProfile(userAnswers);
    const profileKey = result.primary;

    try {
        showEmailFeedback('Subscribing...', '');

        // Submit to Substack
        const success = await submitToSubstack(email, profileKey);

        if (success) {
            showEmailFeedback('Thanks for subscribing! Check your inbox.', 'success');
            emailInput.value = '';
        } else {
            showEmailFeedback('Something went wrong. Please try again.', 'error');
        }
    } catch (error) {
        console.error('Email submission error:', error);
        showEmailFeedback('Unable to subscribe. Please try again later.', 'error');
    }
}

function showEmailFeedback(message, type) {
    emailFeedback.textContent = message;
    emailFeedback.className = 'email-feedback';
    if (type) {
        emailFeedback.classList.add(type);
    }
}

async function submitToSubstack(email, profileKey) {
    // Check if Substack is configured
    if (!CONFIG.substack.enabled) {
        console.warn('Substack integration is disabled in config.js');
        return false;
    }

    // OPTION 1: Using Substack embed form (recommended)
    // This uses the native Substack form, which avoids CORS issues
    if (CONFIG.substack.embedFormId) {
        const formData = new FormData();
        formData.append('email', email);
        formData.append('profile', profileKey);

        const response = await fetch(`${CONFIG.substack.publicationUrl}/api/v1/free`, {
            method: 'POST',
            body: formData,
            mode: 'no-cors' // Required for Substack
        });

        // no-cors mode doesn't give us response status, so assume success
        return true;
    }

    // OPTION 2: Direct API call (may need CORS proxy)
    // Uncomment and modify if you have a backend proxy
    /*
    const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            email: email,
            profile: profileKey,
            publication: CONFIG.substack.publicationUrl
        })
    });

    return response.ok;
    */

    return false;
}

// ==================== INITIALIZATION ====================
// Quiz starts on the welcome screen - no automatic loading needed
console.log('AI Ethics Quiz loaded successfully');
console.log(`Total questions: ${QUIZ_DATA.questions.length}`);
console.log(`Total profiles: ${Object.keys(QUIZ_DATA.profiles).length}`);
