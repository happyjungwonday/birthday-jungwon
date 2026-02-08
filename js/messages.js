// ========================================
// GOOGLE SHEETS CONFIGURATION
// ========================================

const SPREADSHEET_ID = '1ZW5zUFvw-aw_4WURUucv7B2i3IxvGUl5DgNlwcdX_Kg';
const API_KEY = 'AIzaSyAN6LrYzn-00KV3ecc_h1sfInFYHayA0c0';

// ambil dari baris 2 (tanpa header)
const RANGE = 'Form Responses 1!A2:D';


// ========================================
// FETCH MESSAGES FROM GOOGLE SHEETS
// ========================================

async function fetchMessages() {
    try {
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${encodeURIComponent(RANGE)}?key=${API_KEY}`;

        console.log('FETCH URL:', url); // DEBUG

        const response = await fetch(url);
        const data = await response.json();

        console.log('RAW DATA:', data);

        if (!data.values || data.values.length === 0) {
            showEmptyState();
            return;
        }

        // DATA SUDAH TANPA HEADER
        const validMessages = data.values.filter(row =>
            row[1] || row[2]
        );

        if (validMessages.length === 0) {
            showEmptyState();
            return;
        }

        displayMessages(validMessages);

    } catch (error) {
        console.error('FETCH ERROR:', error);
        showError();
    }
}


// ========================================
// DISPLAY MESSAGES
// ========================================

function displayMessages(messages) {
    const messagesGrid = document.getElementById('messages-grid');
    messagesGrid.innerHTML = '';

    messages.reverse().forEach((message, index) => {
        const card = createMessageCard(message, index);
        messagesGrid.appendChild(card);
    });
}

function createMessageCard(message, index) {
    const card = document.createElement('div');
    card.className = 'message-card';
    card.style.animationDelay = `${index * 0.1}s`;

    const timestamp = message[0] || '';
    const name = message[1] || 'Anonymous';
    const messageText = message[2] || '';
    const username = message[3] || '';

    const date = formatDate(timestamp);

    const emojis = ['😊','🎉','💕','🌟','✨','🎂','🎈','💝','🎁','🌸'];
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];

    card.innerHTML = `
        <div class="message-header">
            <div class="message-avatar">${randomEmoji}</div>
            <div class="message-info">
                <div class="message-name">${escapeHtml(name)}</div>
                ${username ? `<div class="message-username">@${escapeHtml(username)}</div>` : ''}
                <div class="message-date">${date}</div>
            </div>
        </div>
        <div class="message-text">${escapeHtml(messageText)}</div>
        <div class="message-footer">
            <span class="message-emoji">💖</span>
            <span class="message-emoji">🎂</span>
            <span class="message-emoji">✨</span>
        </div>
    `;

    return card;
}


// ========================================
// HELPERS
// ========================================

function formatDate(dateString) {
    if (!dateString) return 'Just now';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showEmptyState() {
    document.getElementById('messages-grid').style.display = 'none';
    document.getElementById('empty-state').style.display = 'block';
}

function showError() {
    document.getElementById('messages-grid').innerHTML = `
        <div class="loading-state">
            <div class="empty-icon">⚠️</div>
            <h3>Oops! Something went wrong</h3>
            <p>Unable to load messages.</p>
        </div>
    `;
}


// ========================================
// LOAD
// ========================================

document.addEventListener('DOMContentLoaded', fetchMessages);