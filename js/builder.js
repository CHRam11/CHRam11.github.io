// Cultural Explorer Guanajuato - Builder Page JavaScript

let selectedExperiences = [];
let currentView = 'timeline';

document.addEventListener('DOMContentLoaded', function() {
    initializeBuilder();
    setupEventListeners();
    updateExperienceCount();
});

function initializeBuilder() {
    // Set initial state
    showEmptyState();
    
    // Initialize category content visibility
    const categoryContents = document.querySelectorAll('.category-content');
    categoryContents.forEach(content => {
        content.style.display = 'block';
    });
}

function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }

    // Filter dropdowns
    const filters = ['communityFilter', 'categoryFilter', 'durationFilter', 'priceFilter'];
    filters.forEach(filterId => {
        const filter = document.getElementById(filterId);
        if (filter) {
            filter.addEventListener('change', handleFilterChange);
        }
    });

    // Category toggle buttons
    document.addEventListener('click', function(e) {
        if (e.target.closest('.category-title')) {
            const categoryTitle = e.target.closest('.category-title');
            const categorySection = categoryTitle.closest('.category-section');
            const categoryContent = categorySection.querySelector('.category-content');
            const chevron = categoryTitle.querySelector('.fa-chevron-down, .fa-chevron-up');
            
            if (categoryContent.style.display === 'none') {
                categoryContent.style.display = 'block';
                chevron.classList.remove('fa-chevron-up');
                chevron.classList.add('fa-chevron-down');
            } else {
                categoryContent.style.display = 'none';
                chevron.classList.remove('fa-chevron-down');
                chevron.classList.add('fa-chevron-up');
            }
        }
    });
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    console.log('Searching for:', searchTerm);
    // Implement search functionality here
}

function handleFilterChange(e) {
    const filterId = e.target.id;
    const filterValue = e.target.value;
    console.log(`Filter ${filterId} changed to:`, filterValue);
    // Implement filter functionality here
}

function toggleCategory(categoryName) {
    const categoryContent = document.getElementById(categoryName + '-content');
    const chevron = event.target.querySelector('i');
    
    if (categoryContent.style.display === 'none') {
        categoryContent.style.display = 'block';
        chevron.classList.remove('fa-chevron-up');
        chevron.classList.add('fa-chevron-down');
    } else {
        categoryContent.style.display = 'none';
        chevron.classList.remove('fa-chevron-down');
        chevron.classList.add('fa-chevron-up');
    }
}

function addExperience(experienceId) {
    // Mock experience data
    const experiences = {
        1: {
            id: 1,
            title: "Degustación de Mole Tradicional",
            community: "Dolores Hidalgo",
            duration: "2 horas",
            price: 850,
            category: "gastronomía"
        },
        2: {
            id: 2,
            title: "Taller de Cerámica Talavera",
            community: "San Miguel de Allende",
            duration: "2 horas",
            price: 1200,
            category: "artesanía"
        },
        3: {
            id: 3,
            title: "Taller de Cerámica Talavera",
            community: "San Miguel de Allende",
            duration: "2 horas",
            price: 1000,
            category: "artesanía"
        },
        4: {
            id: 4,
            title: "Recorrido Natural",
            community: "Atarjea",
            duration: "4 horas",
            price: 750,
            category: "naturaleza"
        },
        5: {
            id: 5,
            title: "Recorrido Histórico",
            community: "San Miguel de Allende",
            duration: "3 horas",
            price: 450,
            category: "cultura"
        },
        6: {
            id: 6,
            title: "Visita Cultural",
            community: "Dolores Hidalgo",
            duration: "2 horas",
            price: 300,
            category: "cultura"
        }
    };

    const experience = experiences[experienceId];
    if (experience && !selectedExperiences.find(exp => exp.id === experienceId)) {
        selectedExperiences.push(experience);
        updateExperienceCount();
        updateTimelineView();
        updateSummary();
        hideEmptyState();
        
        // Visual feedback
        const button = event.target;
        const originalText = button.textContent;
        button.textContent = 'Added!';
        button.classList.add('btn-success');
        button.classList.remove('btn-primary');
        
        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('btn-success');
            button.classList.add('btn-primary');
        }, 1500);
    }
}

function removeExperience(experienceId) {
    selectedExperiences = selectedExperiences.filter(exp => exp.id !== experienceId);
    updateExperienceCount();
    updateTimelineView();
    updateSummary();
    
    if (selectedExperiences.length === 0) {
        showEmptyState();
    }
}

function updateExperienceCount() {
    const countElement = document.getElementById('experience-count');
    if (countElement) {
        countElement.textContent = selectedExperiences.length;
    }
}

function updateTimelineView() {
    const timeline = document.getElementById('experience-timeline');
    if (!timeline) return;

    timeline.innerHTML = '';

    selectedExperiences.forEach((experience, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item mb-3';
        timelineItem.innerHTML = `
            <div class="card">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <div class="timeline-day">Día ${index + 1}</div>
                        <button class="btn btn-sm btn-outline-danger" onclick="removeExperience(${experience.id})">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <h6 class="card-title">${experience.title}</h6>
                    <p class="card-text">
                        <small class="text-muted">
                            <i class="fas fa-map-marker-alt"></i> ${experience.community} •
                            <i class="fas fa-clock"></i> ${experience.duration} •
                            <i class="fas fa-dollar-sign"></i> $${experience.price}
                        </small>
                    </p>
                    <span class="badge bg-secondary">${experience.category}</span>
                </div>
            </div>
        `;
        timeline.appendChild(timelineItem);
    });
}

function updateSummary() {
    if (selectedExperiences.length === 0) {
        hideSummaryCard();
        return;
    }

    showSummaryCard();

    // Calculate totals
    const totalDuration = selectedExperiences.reduce((total, exp) => {
        const hours = parseInt(exp.duration) || 0;
        return total + hours;
    }, 0);

    const totalCost = selectedExperiences.reduce((total, exp) => total + exp.price, 0);

    const uniqueCommunities = [...new Set(selectedExperiences.map(exp => exp.community))];

    // Update summary display
    const durationElement = document.getElementById('total-duration');
    const communitiesElement = document.getElementById('communities-count');
    const costElement = document.getElementById('estimated-cost');

    if (durationElement) durationElement.textContent = `${totalDuration} horas`;
    if (communitiesElement) communitiesElement.textContent = uniqueCommunities.length;
    if (costElement) costElement.textContent = `$${totalCost}`;
}

function switchView(viewType) {
    currentView = viewType;
    
    // Update button states
    const buttons = document.querySelectorAll('.view-toggle .btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Show/hide views
    const timelineView = document.getElementById('timeline-view');
    const mapView = document.getElementById('map-view');
    const emptyState = document.getElementById('empty-state');

    if (selectedExperiences.length === 0) {
        showEmptyState();
        return;
    }

    if (viewType === 'timeline') {
        timelineView.style.display = 'block';
        mapView.style.display = 'none';
        emptyState.style.display = 'none';
    } else {
        timelineView.style.display = 'none';
        mapView.style.display = 'block';
        emptyState.style.display = 'none';
    }
}

function showEmptyState() {
    const emptyState = document.getElementById('empty-state');
    const timelineView = document.getElementById('timeline-view');
    const mapView = document.getElementById('map-view');
    
    if (emptyState) emptyState.style.display = 'block';
    if (timelineView) timelineView.style.display = 'none';
    if (mapView) mapView.style.display = 'none';
    
    hideSummaryCard();
}

function hideEmptyState() {
    const emptyState = document.getElementById('empty-state');
    const timelineView = document.getElementById('timeline-view');
    
    if (emptyState) emptyState.style.display = 'none';
    if (timelineView && currentView === 'timeline') {
        timelineView.style.display = 'block';
    }
}

function showSummaryCard() {
    const summaryCard = document.getElementById('summary-card');
    if (summaryCard) summaryCard.style.display = 'block';
}

function hideSummaryCard() {
    const summaryCard = document.getElementById('summary-card');
    if (summaryCard) summaryCard.style.display = 'none';
}

function saveRoute() {
    if (selectedExperiences.length === 0) {
        alert('Please add some experiences to your route first!');
        return;
    }
    
    // Mock save functionality
    alert(`Route saved with ${selectedExperiences.length} experiences!`);
    console.log('Saving route:', selectedExperiences);
}

function clearAll() {
    if (selectedExperiences.length === 0) {
        return;
    }
    
    if (confirm('Are you sure you want to clear all selected experiences?')) {
        selectedExperiences = [];
        updateExperienceCount();
        showEmptyState();
        updateSummary();
    }
}

// Add some sample experiences for demonstration
window.addEventListener('load', function() {
    // Auto-add a sample experience after 2 seconds for demo purposes
    setTimeout(() => {
        if (selectedExperiences.length === 0) {
            console.log('Auto-adding sample experience for demo...');
            addExperience(3); // Add pottery workshop
        }
    }, 2000);
});