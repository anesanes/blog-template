// Sample product data
const products = [
    {
        id: 1,
        name: "تطبيق المهام الذكي",
        nameEn: "Smart Tasks",
        category: "apps",
        type: "productivity",
        price: "مجاني",
        rating: 4.8,
        ratingCount: 1250,
        description: "تطبيق متقدم لإدارة المهام اليومية مع مميزات ذكية لتنظيم وقتك وتحسين إنتاجيتك.",
        features: [
            "تزامن مع السحابة",
            "تذكيرات ذكية",
            "تصميم عصري",
            "دعم اللغة العربية"
        ],
        images: ["📱", "⚡", "🎯", "✨"],
        downloadUrl: "#",
        featured: true
    },
    {
        id: 2,
        name: "لعبة المغامرات",
        nameEn: "Adventure Quest",
        category: "games",
        type: "adventure",
        price: "$2.99",
        rating: 4.5,
        ratingCount: 890,
        description: "انطلق في رحلة مثيرة مليئة بالتحديات والألغاز. اكتشف عوالم جديدة واجمع الكنوز.",
        features: [
            "رسومات عالية الجودة",
            "50+ مستوى مثير",
            "شخصيات متنوعة",
            "تحديات يومية"
        ],
        images: ["🎮", "⚔️", "🏰", "💎"],
        downloadUrl: "#",
        featured: true
    },
    {
        id: 3,
        name: "محلل البيانات",
        nameEn: "Data Analyzer",
        category: "apps",
        type: "productivity",
        price: "$4.99",
        rating: 4.9,
        ratingCount: 567,
        description: "أداة احترافية لتحليل البيانات وإنشاء التقارير التفصيلية مع رسوم بيانية متقدمة.",
        features: [
            "تحليل إحصائي متقدم",
            "تصدير التقارير",
            "تكامل مع Excel",
            "أمان بيانات عالي"
        ],
        images: ["📊", "📈", "🔍", "📋"],
        downloadUrl: "#",
        featured: false
    },
    {
        id: 4,
        name: "تطبيق التعلم",
        nameEn: "Learning Hub",
        category: "apps",
        type: "education",
        price: "مجاني",
        rating: 4.6,
        ratingCount: 2340,
        description: "منصة تعليمية شاملة مع دورات تدريبية في مختلف المجالات التقنية والعلمية.",
        features: [
            "1000+ دورة تدريبية",
            "شهادات معتمدة",
            "تعلم ذكي",
            "مجتمع طلابي"
        ],
        images: ["📚", "🎓", "💡", "🌟"],
        downloadUrl: "#",
        featured: false
    },
    {
        id: 5,
        name: "لعبة الألغاز",
        nameEn: "Puzzle Master",
        category: "games",
        type: "puzzle",
        price: "$1.99",
        rating: 4.3,
        ratingCount: 756,
        description: "تحديات ذهنية ممتعة مع آلاف الألغاز المختلفة التي تناسب جميع المستويات.",
        features: [
            "5000+ لغز",
            "مستويات صعوبة متنوعة",
            "تلميحات ذكية",
            "وضع لعب غير متصل"
        ],
        images: ["🧩", "🎯", "🧠", "⚡"],
        downloadUrl: "#",
        featured: false
    },
    {
        id: 6,
        name: "محرر الصور",
        nameEn: "Photo Editor Pro",
        category: "apps",
        type: "creative",
        price: "$3.99",
        rating: 4.7,
        ratingCount: 1823,
        description: "أداة احترافية لتحرير الصور مع فلاتر متقدمة وتأثيرات إبداعية.",
        features: [
            "فلاتر احترافية",
            "أدوات تعديل متقدمة",
            "مشاركة سهلة",
            "جودة عالية"
        ],
        images: ["📸", "🎨", "✨", "🖼️"],
        downloadUrl: "#",
        featured: false
    }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeParticleBackground();
    initializeFeaturedCarousel();
    initializeProductGrid();
    initializeFilters();
    initializeSearch();
    initializeModal();
    initializeStatistics();
    initializeRatingChart();
    initializeScrollAnimations();
});

// Particle background using p5.js
function initializeParticleBackground() {
    new p5(function(p) {
        let particles = [];
        
        p.setup = function() {
            let canvas = p.createCanvas(p.windowWidth, 600);
            canvas.parent('particleCanvas');
            canvas.style('position', 'absolute');
            canvas.style('top', '0');
            canvas.style('left', '0');
            canvas.style('z-index', '1');
            
            // Create particles
            for (let i = 0; i < 50; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    size: p.random(2, 6),
                    speedX: p.random(-1, 1),
                    speedY: p.random(-1, 1),
                    opacity: p.random(0.3, 0.8)
                });
            }
        };
        
        p.draw = function() {
            p.clear();
            
            // Update and draw particles
            particles.forEach(particle => {
                particle.x += particle.speedX;
                particle.y += particle.speedY;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
                
                // Draw particle
                p.fill(0, 212, 255, particle.opacity * 255);
                p.noStroke();
                p.circle(particle.x, particle.y, particle.size);
            });
        };
        
        p.windowResized = function() {
            p.resizeCanvas(p.windowWidth, 600);
        };
    });
}

// Initialize featured products carousel
function initializeFeaturedCarousel() {
    new Splide('#featuredCarousel', {
        type: 'loop',
        perPage: 3,
        perMove: 1,
        gap: '2rem',
        autoplay: true,
        interval: 4000,
        breakpoints: {
            768: {
                perPage: 1,
            },
            1024: {
                perPage: 2,
            }
        }
    }).mount();
}

// Initialize product grid
function initializeProductGrid() {
    const grid = document.getElementById('productGrid');
    renderProducts(products);
}

// Render products in grid
function renderProducts(productsToRender) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = '';
    
    productsToRender.forEach(product => {
        const productCard = createProductCard(product);
        grid.appendChild(productCard);
    });
    
    // Animate cards
    anime({
        targets: '.product-card',
        translateY: [50, 0],
        opacity: [0, 1],
        delay: anime.stagger(100),
        duration: 800,
        easing: 'easeOutExpo'
    });
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card bg-white rounded-2xl shadow-lg overflow-hidden card-hover cursor-pointer';
    card.dataset.productId = product.id;
    
    card.innerHTML = `
        <div class='relative h-48 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center'>
            <span class='text-6xl'>${product.images[0]}</span>
            ${product.featured ? '<div class="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">مميز</div>' : ''}
        </div>
        <div class='p-6'>
            <h3 class='text-xl font-bold mb-2 text-gray-900'>${product.name}</h3>
            <p class='text-gray-600 mb-4 text-sm'>${product.description.substring(0, 100)}...</p>
            <div class='flex items-center justify-between mb-4'>
                <div class='rating-stars'>${generateStars(product.rating)}</div>
                <span class='text-gray-500 text-sm'>(${product.ratingCount})</span>
            </div>
            <div class='flex items-center justify-between'>
                <span class='text-2xl font-bold text-green-600'>${product.price}</span>
                <button class='bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors' onclick='event.stopPropagation(); openModal(${product.id})'>
                    عرض التفاصيل
                </button>
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => openModal(product.id));
    
    return card;
}

// Generate star rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '★'.repeat(fullStars);
    if (hasHalfStar) stars += '☆';
    stars += '☆'.repeat(5 - Math.ceil(rating));
    return stars;
}

// Initialize filter functionality
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter products
            const filter = button.dataset.filter;
            let filteredProducts;
            
            if (filter === 'all') {
                filteredProducts = products;
            } else if (filter === 'premium') {
                filteredProducts = products.filter(p => p.price !== 'مجاني');
            } else if (filter === 'free') {
                filteredProducts = products.filter(p => p.price === 'مجاني');
            } else {
                filteredProducts = products.filter(p => p.category === filter);
            }
            
            renderProducts(filteredProducts);
        });
    });
}

// Initialize search functionality
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        
        if (query.length === 0) {
            searchResults.classList.add('hidden');
            return;
        }
        
        const results = products.filter(product => 
            product.name.toLowerCase().includes(query) ||
            product.nameEn.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query)
        );
        
        displaySearchResults(results);
    });
    
    // Hide search results when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            searchResults.classList.add('hidden');
        }
    });
}

// Display search results
function displaySearchResults(results) {
    const searchResults = document.getElementById('searchResults');
    
    if (results.length === 0) {
        searchResults.innerHTML = '<div class="p-4 text-gray-500 text-center">لا توجد نتائج</div>';
    } else {
        searchResults.innerHTML = results.map(product => `
            <div class='p-3 hover:bg-gray-100 cursor-pointer border-b last:border-b-0' onclick='openModal(${product.id})'>
                <div class='flex items-center'>
                    <span class='text-2xl mr-3'>${product.images[0]}</span>
                    <div>
                        <div class='font-semibold'>${product.name}</div>
                        <div class='text-sm text-gray-600'>${product.category === 'apps' ? 'تطبيق' : 'لعبة'}</div>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    searchResults.classList.remove('hidden');
}

// Initialize modal functionality
function initializeModal() {
    const modal = document.getElementById('productModal');
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Open product modal
function openModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Update modal content
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalRating').textContent = generateStars(product.rating);
    document.getElementById('modalRatingCount').textContent = `(${product.ratingCount} تقييم)`;
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('modalPrice').textContent = product.price;
    document.getElementById('modalButton').onclick = () => window.location.href = product.downloadUrl;
    
    // Update features
    const featuresList = document.getElementById('modalFeatures');
    featuresList.innerHTML = product.features.map(feature => `<li>${feature}</li>`).join('');
    
    // Update carousel
    const carouselList = document.getElementById('modalCarouselList');
    carouselList.innerHTML = product.images.map(image => `
        <li class='splide__slide'>
            <div class='bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl h-64 flex items-center justify-center'>
                <span class='text-8xl'>${image}</span>
            </div>
        </li>
    `).join('');
    
    // Initialize carousel
    if (window.modalCarousel) {
        window.modalCarousel.destroy();
    }
    window.modalCarousel = new Splide('#productCarousel', {
        type: 'loop',
        perPage: 1,
        autoplay: true,
        interval: 3000
    }).mount();
    
    // Show modal
    document.getElementById('productModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Animate modal
    anime({
        targets: '.modal-content',
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutExpo'
    });
}

// Close modal
function closeModal() {
    const modal = document.getElementById('productModal');
    
    anime({
        targets: '.modal-content',
        scale: [1, 0.8],
        opacity: [1, 0],
        duration: 200,
        easing: 'easeInExpo',
        complete: () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Initialize statistics animation
function initializeStatistics() {
    const statElements = document.querySelectorAll('.stat-item div:first-child');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    statElements.forEach(el => observer.observe(el));
}

// Animate counter
function animateCounter(element) {
    const target = element.textContent;
    const numericValue = parseInt(target.replace(/\D/g, ''));
    const suffix = target.replace(/[\d,]/g, '');
    
    anime({
        targets: { count: 0 },
        count: numericValue,
        duration: 2000,
        easing: 'easeOutExpo',
        update: function(anim) {
            element.textContent = Math.floor(anim.animatables[0].target.count).toLocaleString() + suffix;
        }
    });
}

// Initialize rating chart
function initializeRatingChart() {
    const chartElement = document.getElementById('ratingChart');
    if (!chartElement) return;
    
    const chart = echarts.init(chartElement);
    
    const option = {
        tooltip: {
            trigger: 'item',
            formatter: '{a} <br/>{b}: {c} ({d}%)'
        },
        legend: {
            orient: 'vertical',
            left: 10,
            textStyle: {
                color: '#ffffff'
            }
        },
        series: [
            {
                name: 'تقييمات المستخدمين',
                type: 'pie',
                radius: ['50%', '70%'],
                avoidLabelOverlap: false,
                label: {
                    show: false,
                    position: 'center'
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: '18',
                        fontWeight: 'bold'
                    }
                },
                labelLine: {
                    show: false
                },
                data: [
                    {value: 45, name: '5 نجوم', itemStyle: {color: '#4ade80'}},
                    {value: 25, name: '4 نجوم', itemStyle: {color: '#22d3ee'}},
                    {value: 15, name: '3 نجوم', itemStyle: {color: '#fbbf24'}},
                    {value: 10, name: 'نجمتان', itemStyle: {color: '#fb923c'}},
                    {value: 5, name: 'نجمة واحدة', itemStyle: {color: '#f87171'}}
                ]
            }
        ]
    };
    
    chart.setOption(option);
    
    // Resize chart on window resize
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

// Initialize scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for scroll animation
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Add smooth scrolling to navigation links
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

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Animate hero text
    anime.timeline()
        .add({
            targets: '.hero-bg h1 span',
            translateY: [100, 0],
            opacity: [0, 1],
            duration: 1000,
            delay: anime.stagger(200),
            easing: 'easeOutExpo'
        })
        .add({
            targets: '.hero-bg p',
            translateY: [50, 0],
            opacity: [0, 1],
            duration: 800,
            easing: 'easeOutExpo'
        }, '-=500')
        .add({
            targets: '.hero-bg button',
            translateY: [30, 0],
            opacity: [0, 1],
            duration: 600,
            delay: anime.stagger(100),
            easing: 'easeOutExpo'
        }, '-=400');
});

// Add hover effects for cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card-hover');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.05,
                rotateY: 5,
                duration: 300,
                easing: 'easeOutExpo'
            });
        });
        
        card.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                rotateY: 0,
                duration: 300,
                easing: 'easeOutExpo'
            });
        });
    });
});

// Add responsive menu toggle (for mobile)
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}

// Add newsletter subscription
function subscribeNewsletter() {
    const email = document.querySelector('input[type="email"]').value;
    if (email) {
        // Simulate subscription
        alert('تم الاشتراك بنجاح! شكراً لك.');
        document.querySelector('input[type="email"]').value = '';
    }
}

// Add button click animations
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'BUTTON' && !e.target.classList.contains('no-animation')) {
        anime({
            targets: e.target,
            scale: [1, 0.95, 1],
            duration: 200,
            easing: 'easeOutExpo'
        });
    }
});

// Performance optimization: Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);