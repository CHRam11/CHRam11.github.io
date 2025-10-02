// Cultural Explorer Guanajuato - Main JavaScript

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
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

    // Filter functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filter = this.getAttribute('data-filter');
            console.log('Filtering by:', filter);
            
            // Here you would implement the actual filtering logic
            // For now, we'll just log the filter value
        });
    });

    // Add to Route functionality
    const addToRouteButtons = document.querySelectorAll('.btn:contains("Add to Route")');
    let routeCount = 0;
    
    // Function to update route count display
    function updateRouteCount() {
        const countElement = document.getElementById('experience-count');
        if (countElement) {
            countElement.textContent = routeCount;
        }
    }

    // Add event listeners to "Add to Route" buttons
    document.addEventListener('click', function(e) {
        if (e.target.textContent.includes('Add to Route')) {
            e.preventDefault();
            routeCount++;
            updateRouteCount();
            
            // Change button text temporarily
            const originalText = e.target.textContent;
            e.target.textContent = 'Added!';
            e.target.classList.add('btn-success');
            e.target.classList.remove('btn-primary');
            
            setTimeout(() => {
                e.target.textContent = originalText;
                e.target.classList.remove('btn-success');
                e.target.classList.add('btn-primary');
            }, 1500);
        }
    });

    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(255, 248, 231, 0.98)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 248, 231, 0.95)';
        }
    });

    // Animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe cards for animation
    const cards = document.querySelectorAll('.community-card, .experience-card, .feature-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
});

// Mock data for communities
const communities = [
    {
        id: 1,
        name: "San Miguel de Allende",
        tagline: "Colonial Gem & Art Haven",
        description: "A UNESCO World Heritage site known for baroque architecture and vibrant arts scene.",
        population: "174,615",
        founded: "1542",
        knownFor: ["Colonial architecture", "Art galleries", "Cultural festivals"]
    },
    {
        id: 2,
        name: "Dolores Hidalgo",
        tagline: "Cradle of Independence",
        description: "Historic town where Mexican independence began, famous for Talavera pottery.",
        population: "148,173",
        founded: "1563",
        knownFor: ["Mexican Independence", "Talavera pottery", "Ice cream flavors"]
    },
    {
        id: 3,
        name: "Mineral de Pozos",
        tagline: "Ghost Town Revival",
        description: "Former mining town experiencing cultural renaissance with artisan workshops.",
        population: "2,500",
        founded: "1590",
        knownFor: ["Mining heritage", "Artisan crafts", "Desert landscapes"]
    }
];

// Mock data for experiences
const experiences = [
    {
        id: 1,
        title: "Traditional Mole Cooking Class",
        communityId: 2,
        communityName: "Dolores Hidalgo",
        category: "gastronomy",
        duration: "3 hours",
        price: "$$",
        priceAmount: 850,
        description: "Master the art of making authentic mole with local grandmothers sharing family recipes.",
        tags: ["hands-on", "family-friendly", "authentic"],
        season: "year-round"
    },
    {
        id: 2,
        title: "Talavera Pottery Workshop",
        communityId: 1,
        communityName: "San Miguel de Allende",
        category: "artisan",
        duration: "4 hours",
        price: "$$",
        priceAmount: 1200,
        description: "Learn traditional Talavera techniques from master artisans in this hands-on workshop.",
        tags: ["hands-on", "traditional", "souvenir"],
        season: "year-round"
    },
    {
        id: 3,
        title: "Day of the Dead Celebration",
        communityId: 1,
        communityName: "San Miguel de Allende",
        category: "traditions",
        duration: "Full day",
        price: "$",
        priceAmount: 450,
        description: "Join families in this deeply moving celebration of life and remembrance.",
        tags: ["cultural", "traditional", "emotional"],
        season: "fall"
    }
];

// Utility functions
function formatPrice(priceLevel) {
    const prices = {
        '$': '$20-50',
        '$$': '$50-100', 
        '$$$': '$100+'
    };
    return prices[priceLevel] || priceLevel;
}

function getCategoryColor(category) {
    const colors = {
        'artisan': 'var(--primary)',
        'gastronomy': 'var(--earth)',
        'traditions': 'var(--accent)',
        'culture': '#6F42C1',
        'nature': '#198754',
        'festivals': '#FD7E14'
    };
    return colors[category] || 'var(--primary)';
}