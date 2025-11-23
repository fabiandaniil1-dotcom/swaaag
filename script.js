const toggleThemeBtn = document.createElement('button');
toggleThemeBtn.textContent = '🌓';
toggleThemeBtn.id = 'themeToggle';
toggleThemeBtn.style.position = 'fixed';
toggleThemeBtn.style.bottom = '20px';
toggleThemeBtn.style.right = '20px';
toggleThemeBtn.style.padding = '10px 14px';
toggleThemeBtn.style.border = 'none';
toggleThemeBtn.style.borderRadius = '50%';
toggleThemeBtn.style.cursor = 'pointer';
toggleThemeBtn.style.fontSize = '1.2rem';
toggleThemeBtn.style.zIndex = '999';
document.body.appendChild(toggleThemeBtn);


function setTheme(theme){
    document.body.dataset.theme = theme;
    if(theme === 'light'){
        document.body.style.background = 'linear-gradient(135deg, #f5f5f5, #e0e0e0)';
        document.body.style.color = '#000';
    } else {
        document.body.style.background = 'linear-gradient(135deg, #0f0f17, #171726)';
        document.body.style.color = '#eaeaea';
    }
    localStorage.setItem('theme', theme);
}


const savedTheme = localStorage.getItem('theme');
if(savedTheme){
    setTheme(savedTheme);
}


toggleThemeBtn.addEventListener('click', ()=>{
    const current = document.body.dataset.theme;
    setTheme(current === 'light' ? 'dark' : 'light');
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
      history.replaceState(null, '', '#'+targetId);
    }
  });
});


const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.15});

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('formMessage');
    msg.textContent = 'Дякую! Повідомлення відправлено (демо).';
    form.reset();
  });
}
