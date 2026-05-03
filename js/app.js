document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if(menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    const btnGenerate = document.getElementById('btn-generate');
    if(btnGenerate) {
        btnGenerate.addEventListener('click', generateFakeUsers);
    }
});

function generateFakeUsers() {
    const resultsContainer = document.getElementById('results-container');
    const btn = document.getElementById('btn-generate');
    
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Generando...';
    btn.disabled = true;

    setTimeout(() => {
        resultsContainer.innerHTML = '';
        
        const names = ['Ana García', 'Carlos López', 'María Martínez', 'Juan Pérez', 'Laura Gómez', 'Diego Torres'];
        const domains = ['gmail.com', 'hotmail.com', 'empresa.com', 'startup.io'];

        let html = '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6 animate-fade-in">';
        
        for(let i = 0; i < 6; i++) {
            const id = Math.floor(Math.random() * 90000) + 10000;
            const name = names[Math.floor(Math.random() * names.length)];
            const email = name.split(' ')[0].toLowerCase() + id.toString().substring(0,2) + '@' + domains[Math.floor(Math.random() * domains.length)];
            
            html += `
                <div class="glassmorphism p-5 rounded-xl border border-gray-800 hover:border-fuchsia-500 transition-colors duration-300">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-xs font-bold text-fuchsia-400 bg-fuchsia-500/10 px-2 py-1 rounded">ID: ${id}</span>
                    </div>
                    <p class="font-semibold text-lg text-white mb-1">${name}</p>
                    <p class="text-gray-400 text-sm">${email}</p>
                </div>
            `;
        }
        html += '</div>';
        
        resultsContainer.innerHTML = html;
        
        btn.innerHTML = originalText;
        btn.disabled = false;
    }, 600);
}
