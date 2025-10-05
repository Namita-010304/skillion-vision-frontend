
const API_URL = 'https://skillion-vision-knowledgescout-api.onrender.com/api/ask';

const askButton = document.getElementById('ask-button');
const clearButton = document.getElementById('clear-button'); 
const knowledgeInput = document.getElementById('knowledge-input');
const questionInput = document.getElementById('question-input');
const answerOutput = document.getElementById('answer-output');

clearButton.addEventListener('click', () => {
    knowledgeInput.value = '';
    questionInput.value = '';
    answerOutput.innerText = 'Your answer will appear here...';
});

askButton.addEventListener('click', async () => {
    const knowledgeText = knowledgeInput.value;
    const questionText = questionInput.value;

    if (!knowledgeText || !questionText) {
        alert('Please provide the knowledge text and a question!');
        return;
    }
    
    try {
     
        askButton.disabled = true;
        askButton.innerText = 'Searching...';
        answerOutput.innerText = 'Searching for an answer...';

        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                knowledge_text: knowledgeText,
                question_text: questionText
            }),
        });
        const data = await response.json();
        answerOutput.innerText = data.answer;

    } catch (error) {
        answerOutput.innerText = 'Failed to connect to the API. Make sure the backend is running.';
        console.error('Error:', error);
    } finally {
        askButton.disabled = false;
        askButton.innerText = 'Ask';
    }
});