const buttons = document.querySelectorAll('.categories button');
const cards = document.querySelectorAll('.card');
const searchInput = document.querySelector('.search-box input');
const count = document.getElementById('story-count');

let currentFilter = 'all';

function updateCards(animate) {
    const text = searchInput.value.toLowerCase();
    let visible = 0;

    cards.forEach(card => {
        const matchCategory =
            currentFilter === 'all' || card.dataset.category === currentFilter;
        const matchSearch = card.textContent.toLowerCase().includes(text);

        if (matchCategory && matchSearch) {
            card.style.display = '';

            if (animate) {
                card.animate(
                    [
                        { opacity: 0, transform: 'translateY(30px) scale(0.95)' },
                        { opacity: 1, transform: 'translateY(0) scale(1)' }
                    ],
                    {
                        duration: 500,
                        delay: visible * 80,
                        easing: 'ease-out',
                        fill: 'backwards'
                    }
                );
            }

            visible++;
        } else {
            card.style.display = 'none';
        }
    });

    count.textContent = visible + (visible === 1 ? ' story' : ' stories');
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        button.classList.add('active');

        // button pop animation
        button.animate(
            [
                { transform: 'scale(1)' },
                { transform: 'scale(1.25)', backgroundColor: '#75ECD7' },
                { transform: 'scale(0.95)' },
                { transform: 'scale(1)' }
            ],
            { duration: 400, easing: 'ease-out' }
        );

        currentFilter = button.dataset.filter;
        updateCards(true);
    });
});

searchInput.addEventListener('input', () => updateCards(false));