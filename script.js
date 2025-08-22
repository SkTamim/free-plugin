import {
  getAnalytics,
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js';
// Import the functions you need from the SDKs you need
import {
  initializeApp,
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  addDoc,
  collection,
  getFirestore,
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDwFXE2YOD2hCK4AG1vOoZA-U3DjDjDTYM",
    authDomain: "tamim-cad-tools.firebaseapp.com",
    projectId: "tamim-cad-tools",
    storageBucket: "tamim-cad-tools.appspot.com",
    messagingSenderId: "215871291189",
    appId: "1:215871291189:web:655c4dbd07fe24f952567c",
    measurementId: "G-RPLNJ3P0GE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const analytics = getAnalytics(app);

// --- DOM ELEMENTS ---
const feedbackForm = document.getElementById('feedback-form');
const installVideoBtn = document.getElementById('watch-install-video-btn');
const installVideoModal = document.getElementById('install-video-modal');
const installVideoIframe = installVideoModal.querySelector('iframe');
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav');

// --- MOBILE NAVIGATION ---
navToggle.addEventListener('click', () => {
    document.body.classList.toggle('nav-open');
});

navMenu.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
        document.body.classList.remove('nav-open');
    }
});

// --- MODAL CONTROLS ---
const openModal = (modal) => modal.classList.add('active');
const closeModal = (modal) => {
    modal.classList.remove('active');
    const iframe = modal.querySelector('iframe');
    if (iframe) { iframe.src = ''; }
};

installVideoBtn.addEventListener('click', () => {
    installVideoIframe.src = installVideoIframe.dataset.videoSrc;
    openModal(installVideoModal);
});
installVideoModal.addEventListener('click', e => (e.target === installVideoModal) && closeModal(installVideoModal));
installVideoModal.querySelector('.modal-close').addEventListener('click', () => closeModal(installVideoModal));

// --- UI LOGIC & VALIDATION ---
const toggleSpinner = (spinnerId, show) => { document.getElementById(spinnerId).style.display = show ? 'block' : 'none'; };

const showError = (input, message) => {
    const formGroup = input.parentElement;
    const errorDiv = formGroup.querySelector('.error-message');
    input.classList.add('invalid');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
};

const clearErrors = (form) => {
    form.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
    form.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');
};

// --- FIREBASE FEEDBACK SUBMISSION ---
feedbackForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    let isValid = true;
    clearErrors(feedbackForm);
    feedbackForm.querySelectorAll('input[required], textarea[required]').forEach(input => {
        if (!input.value.trim()) { showError(input, 'This field is required.'); isValid = false; }
    });
    if (!isValid) return;

    const submitBtn = document.getElementById('feedback-submit-btn');
    submitBtn.disabled = true;
    toggleSpinner('feedback-spinner', true);

    const feedbackData = {
        name: feedbackForm.querySelector('#feedback-name').value,
        contact: feedbackForm.querySelector('#feedback-contact').value,
        message: feedbackForm.querySelector('#feedback-message').value,
        timestamp: new Date()
    };

    try {
        await addDoc(collection(db, "feedback"), feedbackData);
        alert('Thank you for your feedback!');
        feedbackForm.reset();
    } catch (error) {
        console.error("Error writing document: ", error);
        alert('Submission failed. Please try again later.');
    } finally {
        submitBtn.disabled = false;
        toggleSpinner('feedback-spinner', false);
    }
});

// --- SCROLL ANIMATIONS ---
const animatedElements = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
        }
    });
}, {
    threshold: 0.1
});

animatedElements.forEach(el => {
    observer.observe(el);
});