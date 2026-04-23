const messages = [
    "Hola...",
    "Sé que últimamente las cosas no han sido como esperábamos...",
    "He estado pensando mucho en todo...",
    "Y quiero pedirte perdón desde el fondo de mi corazón.",
    "Eres la persona más importante para mí, y no quiero perderte.",
    "Prometo mejorar y cuidar lo nuestro."
];

let currentMessageIndex = 0;

const messageContainer = document.getElementById('message-container');
const actionContainer = document.getElementById('action-container');
const celebrationContainer = document.getElementById('celebration-container');
const btnNo = document.getElementById('btn-no');
const btnYes = document.getElementById('btn-yes');

function createMessageElement(text, isLast) {
    const div = document.createElement('div');
    div.className = 'message';
    
    const p = document.createElement('p');
    p.textContent = text;
    div.appendChild(p);

    if (!isLast) {
        const btn = document.createElement('button');
        btn.className = 'btn-next';
        btn.textContent = 'Siguiente';
        btn.onclick = () => showNextMessage(div);
        div.appendChild(btn);
    }

    return div;
}

function showNextMessage(currentDiv) {
    if (currentDiv) {
        currentDiv.classList.remove('active');
        currentDiv.classList.add('fade-out');
        setTimeout(() => currentDiv.remove(), 1500); // Remove after fade out
    }

    if (currentMessageIndex < messages.length) {
        const isLast = currentMessageIndex === messages.length - 1;
        const newDiv = createMessageElement(messages[currentMessageIndex], isLast);
        messageContainer.appendChild(newDiv);
        
        // Trigger reflow to ensure animation runs
        void newDiv.offsetWidth;
        
        newDiv.classList.add('active');

        if (isLast) {
            setTimeout(() => {
                newDiv.classList.remove('active');
                newDiv.classList.add('fade-out');
                setTimeout(() => {
                    newDiv.remove();
                    showActionContainer();
                }, 1500);
            }, 4000); // Wait 4 seconds on the last message before showing the question
        }

        currentMessageIndex++;
    }
}

function showActionContainer() {
    actionContainer.classList.remove('hidden');
    // Allow display:none to apply before adding opacity
    setTimeout(() => {
        actionContainer.classList.add('visible');
    }, 50);
}

// Start the sequence
setTimeout(() => showNextMessage(null), 1000);

// "No" Button logic
function moveButton() {
    // Generate random positions relative to the action container
    const x = Math.random() * (window.innerWidth - btnNo.offsetWidth) - (window.innerWidth / 2 - btnNo.offsetWidth / 2);
    const y = Math.random() * (window.innerHeight - btnNo.offsetHeight) - (window.innerHeight / 2 - btnNo.offsetHeight / 2);
    
    btnNo.style.transform = `translate(${x}px, ${y}px)`;
}

btnNo.addEventListener('mouseover', moveButton);
btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevent touch click
    moveButton();
});

// "Yes" Button logic
btnYes.addEventListener('click', () => {
    actionContainer.classList.remove('visible');
    setTimeout(() => {
        actionContainer.classList.add('hidden');
        celebrationContainer.classList.remove('hidden');
        setTimeout(() => {
            celebrationContainer.classList.add('visible');
            createHearts();
        }, 50);
    }, 2000);
});

function createHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 2 + 3 + 's'; // 3-5 seconds
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 300);
}
