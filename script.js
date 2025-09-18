// ==============================================
// Part 2: JavaScript Functions
// ==============================================

// Global variables
const globalMessage = "This is a global variable";

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    initializePart1();
    initializePart2();
    initializePart3();
});

// ==============================================
// Part 1: CSS3 Animations (JavaScript triggers)
// ==============================================

function initializePart1() {
    // Trigger all keyframe animations
    const triggerBtn = document.getElementById('trigger-keyframes');
    const shapes = document.querySelectorAll('.shape');
    
    triggerBtn.addEventListener('click', function() {
        // Reset animations
        shapes.forEach(shape => {
            shape.style.animation = 'none';
            // Trigger reflow
            void shape.offsetWidth;
            // Reapply animation
            shape.style.animation = null;
        });
        
        // Show notification
        showNotification('All animations triggered!', 'success');
    });
}

// ==============================================
// Part 2: JavaScript Functions
// ==============================================

function initializePart2() {
    // Calculator function demo
    const calculateBtn = document.getElementById('calculate');
    calculateBtn.addEventListener('click', handleCalculation);
    
    // Scope demonstration
    const scopeBtn = document.getElementById('scope-demo-btn');
    scopeBtn.addEventListener('click', demonstrateScope);
    
    // Text formatter
    const formatBtn = document.getElementById('format-text');
    formatBtn.addEventListener('click', formatText);
}

// Calculator function with parameters and return value
function calculate(a, b, operation = 'add') {
    a = Number(a);
    b = Number(b);
    
    switch(operation) {
        case 'add':
            return a + b;
        case 'subtract':
            return a - b;
        case 'multiply':
            return a * b;
        case 'divide':
            return b !== 0 ? a / b : 'Cannot divide by zero';
        default:
            return 'Invalid operation';
    }
}

// Event handler for calculation
function handleCalculation() {
    const num1 = document.getElementById('num1').value;
    const num2 = document.getElementById('num2').value;
    const output = document.getElementById('calc-output');
    
    if (!num1 || !num2) {
        output.textContent = 'Please enter both numbers';
        return;
    }
    
    // Demonstrate different operations
    const results = {
        addition: calculate(num1, num2, 'add'),
        subtraction: calculate(num1, num2, 'subtract'),
        multiplication: calculate(num1, num2, 'multiply'),
        division: calculate(num1, num2, 'divide')
    };
    
    // Display results
    output.innerHTML = `
        <strong>Calculation Results:</strong><br>
        Addition: ${results.addition}<br>
        Subtraction: ${results.subtraction}<br>
        Multiplication: ${results.multiplication}<br>
        Division: ${results.division}
    `;
}

// Function to demonstrate scope
function demonstrateScope() {
    const output = document.getElementById('scope-output');
    output.innerHTML = '';
    
    // Local variable
    const localMessage = "This is a local variable";
    
    // Function with its own scope
    function innerFunction() {
        const innerMessage = "This is an inner scope variable";
        output.innerHTML += `<div>Inner function can access global: "${globalMessage}"</div>`;
        output.innerHTML += `<div>Inner function can access local: "${localMessage}"</div>`;
        output.innerHTML += `<div>Inner function variable: "${innerMessage}"</div>`;
        
        return innerMessage;
    }
    
    // Show what we can access in the current scope
    output.innerHTML += `<div>Global variable: "${globalMessage}"</div>`;
    output.innerHTML += `<div>Local variable: "${localMessage}"</div>`;
    
    // Call inner function
    const innerResult = innerFunction();
    output.innerHTML += `<div>Inner function returned: "${innerResult}"</div>`;
    
    // Demonstrate that we cannot access inner scope from outside
    try {
        output.innerHTML += `<div>Trying to access inner scope: "${innerMessage}"</div>`;
    } catch (e) {
        output.innerHTML += `<div>Cannot access inner scope variable: ${e.message}</div>`;
    }
}

// Text formatting functions
function formatText() {
    const text = document.getElementById('text-input').value;
    const formatOption = document.getElementById('format-option').value;
    const output = document.getElementById('text-output');
    
    if (!text) {
        output.textContent = 'Please enter some text';
        return;
    }
    
    let result;
    switch(formatOption) {
        case 'uppercase':
            result = convertToUppercase(text);
            break;
        case 'lowercase':
            result = convertToLowercase(text);
            break;
        case 'capitalize':
            result = capitalizeWords(text);
            break;
        case 'reverse':
            result = reverseString(text);
            break;
        default:
            result = 'Invalid format option';
    }
    
    output.textContent = result;
}

// Text formatting functions with return values
function convertToUppercase(text) {
    return text.toUpperCase();
}

function convertToLowercase(text) {
    return text.toLowerCase();
}

function capitalizeWords(text) {
    return text.replace(/\b\w/g, char => char.toUpperCase());
}

function reverseString(text) {
    return text.split('').reverse().join('');
}

// ==============================================
// Part 3: Combining CSS Animations with JavaScript
// ==============================================

function initializePart3() {
    // Animation controller
    const animatedBox = document.getElementById('js-controlled-box');
    const startBtn = document.getElementById('start-animation');
    const pauseBtn = document.getElementById('pause-animation');
    const reverseBtn = document.getElementById('reverse-animation');
    const resetBtn = document.getElementById('reset-animation');
    
    startBtn.addEventListener('click', function() {
        animatedBox.style.animationPlayState = 'running';
        showNotification('Animation started', 'info');
    });
    
    pauseBtn.addEventListener('click', function() {
        animatedBox.style.animationPlayState = 'paused';
        showNotification('Animation paused', 'info');
    });
    
    reverseBtn.addEventListener('click', function() {
        animatedBox.style.animationDirection = 
            animatedBox.style.animationDirection === 'reverse' ? 'normal' : 'reverse';
        const direction = animatedBox.style.animationDirection;
        showNotification(`Animation direction: ${direction}`, 'info');
    });
    
    resetBtn.addEventListener('click', function() {
        // Reset animation
        animatedBox.style.animation = 'none';
        void animatedBox.offsetWidth; // Trigger reflow
        animatedBox.style.animation = 'combinedAnimation 5s infinite alternate';
        showNotification('Animation reset', 'info');
    });
    
    // Card flip
    const flipCard = document.getElementById('flip-card');
    const flipBtn = document.getElementById('flip-card-btn');
    
    flipBtn.addEventListener('click', function() {
        flipCard.classList.toggle('flipped');
        showNotification('Card flipped', 'info');
    });
    
    // Modal
    const modal = document.getElementById('demo-modal');
    const openModalBtn = document.getElementById('open-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const closeModalSpan = document.querySelector('.close');
    
    openModalBtn.addEventListener('click', function() {
        openModal(modal);
    });
    
    closeModalBtn.addEventListener('click', function() {
        closeModal(modal);
    });
    
    closeModalSpan.addEventListener('click', function() {
        closeModal(modal);
    });
    
    // Close modal if clicked outside content
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal(modal);
        }
    });
    
    // Animation sequence
    const runSequenceBtn = document.getElementById('run-sequence');
    runSequenceBtn.addEventListener('click', runAnimationSequence);
}

// Modal functions
function openModal(modal) {
    modal.classList.add('active');
    showNotification('Modal opened', 'info');
}

function closeModal(modal) {
    modal.classList.remove('active');
    showNotification('Modal closed', 'info');
}

// Animation sequence function
function runAnimationSequence() {
    const items = [
        document.getElementById('seq-1'),
        document.getElementById('seq-2'),
        document.getElementById('seq-3'),
        document.getElementById('seq-4')
    ];
    
    // Reset all items first
    items.forEach(item => {
        item.classList.remove('active');
    });
    
    // Animate with delay between each
    animateWithDelay(items, 0);
}

function animateWithDelay(items, index) {
    if (index >= items.length) return;
    
    items[index].classList.add('active');
    
    setTimeout(() => {
        animateWithDelay(items, index + 1);
    }, 500);
}

// Utility function to show notifications
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.padding = '10px 20px';
    notification.style.borderRadius = '5px';
    notification.style.color = 'white';
    notification.style.zIndex = '1000';
    notification.style.opacity = '0';
    notification.style.transition = 'opacity 0.3s';
    
    // Set background color based on type
    switch(type) {
        case 'success':
            notification.style.background = '#00b894';
            break;
        case 'error':
            notification.style.background = '#ff6b6b';
            break;
        default:
            notification.style.background = '#6a11cb';
    }
    
    // Add to document
    document.body.appendChild(notification);
    
    // Fade in
    setTimeout(() => {
        notification.style.opacity = '1';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}