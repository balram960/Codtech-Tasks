const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

const tabButtons = document.querySelectorAll('.tab-btn');
tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        console.log('Filter:', btn.dataset.category);
    });
});

const courseCards = document.querySelectorAll('.course-card');
courseCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

const progressBars = document.querySelectorAll('.progress-bar');
const animateProgress = () => {
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            if (entry.target.querySelector('.progress-bar')) {
                animateProgress();
            }
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const videoPlaceholders = document.querySelectorAll('.video-placeholder, .play-overlay');
videoPlaceholders.forEach(placeholder => {
    placeholder.addEventListener('click', () => {
        alert('Video player would open here!\nThis is a UI demonstration.');
    });
});

const bars = document.querySelectorAll('.bar');
bars.forEach((bar, index) => {
    bar.style.animationDelay = `${index * 0.1}s`;
});

const menuItems = document.querySelectorAll('.menu-item');
menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        menuItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
    });
});

const searchInput = document.querySelector('.search-input');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        console.log('Searching for:', e.target.value);
    });
}

const filterCheckboxes = document.querySelectorAll('.filter-group input[type="checkbox"]');
filterCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        console.log('Filter changed:', checkbox.parentElement.textContent.trim());
    });
});

const sortSelect = document.querySelector('.sort-select');
if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
        console.log('Sort by:', e.target.value);
    });
}

const pageButtons = document.querySelectorAll('.page-btn');
pageButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        pageButtons.forEach(b => b.classList.remove('active'));
        if (!btn.querySelector('i')) {
            btn.classList.add('active');
        }
        console.log('Page:', btn.textContent);
    });
});

const applyFiltersBtn = document.querySelector('.btn-primary.btn-full');
if (applyFiltersBtn) {
    applyFiltersBtn.addEventListener('click', () => {
        alert('Filters applied! This would filter the courses based on your selections.');
    });
}

const clearFiltersBtn = document.querySelector('.btn-outline.btn-full');
if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', () => {
        filterCheckboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
        alert('All filters cleared!');
    });
}

const continueBtns = document.querySelectorAll('.progress-course-card .btn-primary');
continueBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        alert('Continuing course... This would open the course player.');
    });
});

console.log('EduLearn Platform Initialized!');
