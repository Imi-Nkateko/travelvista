const travelData = {
    beaches: [
        { name: "🏖️ Bora Bora, French Polynesia", image: "https://picsum.photos/id/104/400/300", desc: "Stunning turquoise waters and luxurious overwater bungalows." },
        { name: "🏝️ Copacabana Beach, Brazil", image: "https://picsum.photos/id/15/400/300", desc: "World-famous beach with vibrant atmosphere and scenic views." }
    ],
    temples: [
        { name: "🛕 Angkor Wat, Cambodia", image: "https://picsum.photos/id/96/400/300", desc: "UNESCO World Heritage site and largest religious monument." },
        { name: "🕌 Taj Mahal, India", image: "https://picsum.photos/id/165/400/300", desc: "Iconic symbol of love and Mughal architecture masterpiece." }
    ],
    countries: [
        { name: "🇦🇺 Sydney, Australia", image: "https://picsum.photos/id/13/400/300", desc: "Vibrant city with Sydney Opera House and Harbour Bridge." },
        { name: "🇯🇵 Tokyo, Japan", image: "https://picsum.photos/id/20/400/300", desc: "Bustling metropolis blending tradition and modernity." },
        { name: "🇧🇷 Rio de Janeiro, Brazil", image: "https://picsum.photos/id/29/400/300", desc: "Lively city with stunning beaches and carnival celebrations." }
    ]
};

function performSearch() {
    const keyword = document.getElementById('searchInput').value.toLowerCase().trim();
    const container = document.getElementById('resultsContainer');
    
    if (!keyword) {
        container.innerHTML = '<div style="text-align:center; padding:40px;">🌊 Please enter beach, temple, or country</div>';
        return;
    }
    
    let results = [];
    if (keyword.includes('beach')) results = travelData.beaches;
    else if (keyword.includes('temple')) results = travelData.temples;
    else if (keyword.includes('country') || keyword.includes('city')) results = travelData.countries;
    
    if (results.length === 0) {
        container.innerHTML = `<div style="text-align:center; padding:40px;">✨ No results for "${keyword}". Try beach, temple, or country</div>`;
        return;
    }
    
    container.innerHTML = results.map(item => `
        <div class="result-card">
            <img src="${item.image}" alt="${item.name}">
            <div class="result-info">
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
            </div>
        </div>
    `).join('');
}

function resetResults() {
    document.getElementById('resultsContainer').innerHTML = '';
    document.getElementById('searchInput').value = '';
}

function showPage(page) {
    const pages = ['home', 'about', 'contact'];
    pages.forEach(p => {
        const el = document.getElementById(p + 'Page');
        if (el) el.classList.add('hidden-page');
    });
    document.getElementById(page + 'Page').classList.remove('hidden-page');
    
    const searchContainer = document.getElementById('searchContainer');
    if (searchContainer) {
        searchContainer.style.display = page === 'home' ? 'flex' : 'none';
    }
}

// Initialize event listeners
document.getElementById('nav-home').addEventListener('click', () => showPage('home'));
document.getElementById('nav-about').addEventListener('click', () => showPage('about'));
document.getElementById('nav-contact').addEventListener('click', () => showPage('contact'));
document.getElementById('searchBtn').addEventListener('click', performSearch);
document.getElementById('resetBtn').addEventListener('click', resetResults);
document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
});

// Contact form
document.getElementById('contactFormElem').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const msg = document.getElementById('contactMsg').value;
    const feedback = document.getElementById('formFeedback');
    
    if (name && email && msg) {
        feedback.innerHTML = '<span style="color:green;">✅ Thank you! We\'ll contact you soon.</span>';
        e.target.reset();
        setTimeout(() => feedback.innerHTML = '', 3000);
    } else {
        feedback.innerHTML = '<span style="color:red;">⚠️ Please fill all fields.</span>';
    }
});

console.log("🚀 TravelVista is ready!");