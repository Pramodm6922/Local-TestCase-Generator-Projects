const messageContainer = document.getElementById('message-container');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

function addMessage(content, type, isHtml = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;

    const avatar = document.createElement('div');
    avatar.className = 'avatar';
    avatar.textContent = type === 'user' ? 'U' : 'AI';

    const contentDiv = document.createElement('div');
    contentDiv.className = 'content';

    if (isHtml) {
        contentDiv.innerHTML = content;
    } else {
        contentDiv.textContent = content;
    }

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    messageContainer.appendChild(messageDiv);

    // Scroll to bottom
    messageContainer.scrollTop = messageContainer.scrollHeight;
}

function formatTestCases(data) {
    if (!data.test_cases || data.test_cases.length === 0) {
        return "No test cases generated.";
    }

    const jsonString = encodeURIComponent(JSON.stringify(data, null, 2));

    let html = '<div class="test-case-list">';
    data.test_cases.forEach(tc => {
        const priorityClass = (tc.priority || 'Medium').toLowerCase();
        html += `
            <div class="test-case-card">
                <div class="tc-header">
                    <span class="tc-title">${tc.title}</span>
                    <div style="display:flex; gap:8px; align-items:center;">
                        <span class="badge ${priorityClass}">${tc.priority || 'Medium'}</span>
                        <span class="tc-id">${tc.id}</span>
                    </div>
                </div>
                <div class="tc-desc" style="margin-bottom: 0.5rem; color: #cbd5e1;">${tc.description || ''}</div>
                <div style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 0.25rem;">STEPS:</div>
                <ol class="tc-steps">
                    ${tc.steps.map(step => `<li>${step}</li>`).join('')}
                </ol>
                <div class="tc-expected">Expected: ${tc.expected_result}</div>
            </div>
        `;
    });

    // Add Payload Action Buttons
    html += `
        <div class="actions">
            <button class="action-btn" onclick="copyToClipboard(this, '${jsonString}')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 4v12a2 2 0 002 2h8a2 2 0 002-2V7.242a2 2 0 00-.602-1.43L16.083 2.57A2 2 0 0014.685 2H10a2 2 0 00-2 2z"></path><path d="M16 18v2a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2h2"></path></svg>
                Copy JSON
            </button>
            <a class="action-btn" href="data:text/json;charset=utf-8,${jsonString}" download="test_cases.json">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                Download JSON
            </a>
        </div>
    `;

    html += '</div>';
    return html;
}

function copyToClipboard(btn, encodedJson) {
    const json = decodeURIComponent(encodedJson);
    navigator.clipboard.writeText(json).then(() => {
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span>Copied!</span>';
        setTimeout(() => {
            btn.innerHTML = originalText;
        }, 2000);
    });
}

async function handleSend() {
    const text = userInput.value.trim();
    if (!text) return;

    // Add user message
    addMessage(text, 'user');
    userInput.value = '';
    userInput.disabled = true;
    sendBtn.disabled = true;

    // Add loading indicator
    const loadingId = 'loading-' + Date.now();
    addMessage('<span class="loading">Thinking...</span>', 'system', true);
    const loadingMsg = messageContainer.lastElementChild;

    try {
        const response = await fetch('/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ prompt: text })
        });

        const result = await response.json();

        // Remove loading message
        messageContainer.removeChild(loadingMsg);

        if (result.success) {
            const formattedHtml = formatTestCases(result.data);
            addMessage(formattedHtml, 'system', true);
        } else {
            addMessage(`Error: ${result.error || 'Unknown error occurred'}`, 'system');
        }

    } catch (error) {
        messageContainer.removeChild(loadingMsg);
        addMessage(`Connection Error: ${error.message}`, 'system');
    } finally {
        userInput.disabled = false;
        sendBtn.disabled = false;
        userInput.focus();
    }
}

sendBtn.addEventListener('click', handleSend);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
    }
});
