async function getCards() {
    const topic = document.getElementById('topic').value;
    const cardsDiv = document.getElementById('cards');
    cardsDiv.innerHTML = 'Loading...';
    try {
        const res = await fetch('/api/flashcards', {
            method: 'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({topic})
        });
        const data = await res.json();
        cardsDiv.innerHTML = data.map(c => `<div class="card"><b>Q:</b> ${c.question}<br><b>A:</b> ${c.answer}</div>`).join('');
    } catch(e) {
        cardsDiv.innerHTML = 'Error';
    }
}
