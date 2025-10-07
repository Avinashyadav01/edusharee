// Global Search Functionality
function initializeGlobalSearch() {
    const searchInput = document.getElementById("global-search-input");
    const searchBtn = document.getElementById("global-search-btn");

    if (!searchInput || !searchBtn) return;

    // Search on button click
    searchBtn.addEventListener("click", performGlobalSearch);

    // Search on Enter key press
    searchInput.addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            performGlobalSearch();
            hideSuggestions();
        }
    });

    // Show suggestions as user types
    searchInput.addEventListener("input", function() {
        const query = this.value.trim();
        if (query.length >= 1) {
            showSuggestions(query);
        } else {
            hideSuggestions();
        }
    });

    // Hide suggestions when clicking outside
    document.addEventListener("click", function(e) {
        if (!e.target.closest(".search-container")) {
            hideSuggestions();
        }
    });

    // Create suggestions container
    createSuggestionsContainer();
}

function performGlobalSearch() {
    const searchInput = document.getElementById("global-search-input");
    const searchTerm = searchInput.value.trim().toLowerCase();

    if (!searchTerm) {
        showSearchMessage("Please enter a search term");
        return;
    }

    if (searchTerm.length < 2) {
        showSearchMessage("Please enter at least 2 characters");
        return;
    }

    // Search logic - navigate to appropriate section based on search term
    if (searchTerm.includes("java")) {
        navigateToSection("aspire");
        setTimeout(() => showRoadmap("java"), 200);
        showSearchMessage("Showing Java roadmap");
    } else if (searchTerm.includes("python")) {
        navigateToSection("aspire");
        setTimeout(() => showRoadmap("python"), 200);
        showSearchMessage("Showing Python roadmap");
    } else if (searchTerm.includes("javascript") || searchTerm.includes("js")) {
        navigateToSection("aspire");
        setTimeout(() => showRoadmap("javascript"), 200);
        showSearchMessage("Showing JavaScript roadmap");
    } else if (searchTerm.includes("react")) {
        navigateToSection("aspire");
        setTimeout(() => showRoadmap("react"), 200);
        showSearchMessage("Showing React roadmap");
    } else if (searchTerm.includes("android")) {
        navigateToSection("aspire");
        setTimeout(() => showRoadmap("android"), 200);
        showSearchMessage("Showing Android roadmap");
    } else if (searchTerm.includes("data") || searchTerm.includes("science")) {
        navigateToSection("aspire");
        setTimeout(() => showRoadmap("datascience"), 200);
        showSearchMessage("Showing Data Science roadmap");
    } else if (searchTerm.includes("project")) {
        navigateToSection("projects");
        setTimeout(() => {
            if (typeof displayProjects === "function") {
                displayProjects("bca", searchTerm);
            }
        }, 100);
        showSearchMessage("Searching projects...");
    } else if (searchTerm.includes("note")) {
        navigateToSection("notes");
        showSearchMessage("Opening Notes section");
    } else if (searchTerm.includes("question")) {
        navigateToSection("questions");
        showSearchMessage("Opening Questions section");
    } else if (searchTerm.includes("event")) {
        navigateToSection("events");
        showSearchMessage("Opening Events section");
    } else if (searchTerm.includes("roadmap") || searchTerm.includes("career") || searchTerm.includes("aspire")) {
        navigateToSection("aspire");
        showSearchMessage("Opening Career Roadmaps");
    } else {
        // Check if it's a subject search
        const subjectResult = searchInSubjects(searchTerm);
        if (subjectResult) {
            showSearchMessage(`Opening ${subjectResult} units selection`);
        } else {
            // Try to search in projects
            const projectResults = searchInProjects(searchTerm);
            if (projectResults.length > 0) {
                navigateToSection("projects");
                setTimeout(() => {
                    if (typeof displayProjects === "function") {
                        displayProjects("bca", searchTerm);
                    }
                }, 100);
                showSearchMessage(`Found ${projectResults.length} project(s)`);
            } else {
                showSearchMessage(`No results found for "${searchTerm}"`);
            }
        }
    }
}

function searchInProjects(searchTerm) {
    const results = [];
    if (typeof projectsData !== 'undefined') {
        Object.entries(projectsData).forEach(([course, projects]) => {
            projects.forEach(project => {
                if (project.title.toLowerCase().includes(searchTerm) ||
                    project.description.toLowerCase().includes(searchTerm) ||
                    project.tags.some(tag => tag.toLowerCase().includes(searchTerm))) {
                    results.push({...project, course});
                }
            });
        });
    }
    return results;
}

function searchInSubjects(searchTerm) {
    // Find exact subject match from suggestions
    const exactSubject = searchSuggestions.find(suggestion =>
        suggestion.category === "Subject" &&
        suggestion.text.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (exactSubject) {
        // Navigate directly to unit selection for this subject
        navigateToSubjectUnits(exactSubject.text);
        return exactSubject.text;
    }

    // Common subjects that should navigate to notes
    const subjectKeywords = [
        "programming", "data structures", "database", "web development", "software engineering",
        "networks", "operating systems", "oop", "object oriented", "java", "python", "c++",
        "machine learning", "artificial intelligence", "cloud computing", "big data", "mobile app",
        "cyber security", "blockchain", "marketing", "finance", "human resource", "hr",
        "business analytics", "digital marketing", "entrepreneurship", "operations", "international business",
        "strategic management", "corporate finance", "leadership", "supply chain", "business intelligence",
        "merger", "acquisitions", "innovation", "economics", "management", "computer", "algorithm"
    ];

    // Check if search term contains any subject keywords
    const foundKeyword = subjectKeywords.find(keyword =>
        searchTerm.includes(keyword) || keyword.includes(searchTerm)
    );

    return foundKeyword ? foundKeyword.charAt(0).toUpperCase() + foundKeyword.slice(1) : null;
}

function showSearchMessage(message) {
    const searchInput = document.getElementById("global-search-input");
    const originalPlaceholder = searchInput.placeholder;
    searchInput.placeholder = message;
    searchInput.style.color = "#4A90E2";

    setTimeout(() => {
        searchInput.placeholder = originalPlaceholder;
        searchInput.style.color = "";
    }, 3000);
}

// Search suggestions data
const searchSuggestions = [
    // Technology roadmaps
    { text: "Java", category: "Technology", description: "Backend Development roadmap" },
    { text: "Python", category: "Technology", description: "AI/ML & Web Development" },
    { text: "JavaScript", category: "Technology", description: "Full Stack Development" },
    { text: "React", category: "Technology", description: "Frontend Development" },
    { text: "Android", category: "Technology", description: "Mobile App Development" },
    { text: "Data Science", category: "Technology", description: "Analytics & Machine Learning" },

    // Projects
    { text: "E-commerce Website", category: "Project", description: "Full-stack web application" },
    { text: "Student Management System", category: "Project", description: "Enterprise application" },
    { text: "Library Management", category: "Project", description: "Digital library system" },
    { text: "Online Banking System", category: "Project", description: "Secure banking platform" },
    { text: "Social Media Platform", category: "Project", description: "Social networking site" },
    { text: "Hospital Management", category: "Project", description: "Healthcare system" },
    { text: "Machine Learning", category: "Project", description: "AI/ML projects" },
    { text: "Blockchain Voting", category: "Project", description: "Secure voting system" },

    // Sections
    { text: "Notes", category: "Section", description: "Study materials and notes" },
    { text: "Projects", category: "Section", description: "Project ideas and guides" },
    { text: "Questions", category: "Section", description: "Important questions" },
    { text: "Events", category: "Section", description: "Campus events and notices" },
    { text: "Aspire", category: "Section", description: "Career roadmaps" },

    // Skills
    { text: "Spring Boot", category: "Skill", description: "Java framework" },
    { text: "Node.js", category: "Skill", description: "JavaScript runtime" },
    { text: "MongoDB", category: "Skill", description: "NoSQL database" },
    { text: "Docker", category: "Skill", description: "Containerization" },
    { text: "Kubernetes", category: "Skill", description: "Container orchestration" },

    // Subjects - BCA
    { text: "Computer Programming", category: "Subject", description: "BCA - Programming fundamentals" },
    { text: "Data Structures", category: "Subject", description: "BCA - Data organization" },
    { text: "Database Management", category: "Subject", description: "BCA - Database concepts" },
    { text: "Web Development", category: "Subject", description: "BCA - Web technologies" },
    { text: "Software Engineering", category: "Subject", description: "BCA - Software development" },
    { text: "Computer Networks", category: "Subject", description: "BCA - Networking concepts" },
    { text: "Operating Systems", category: "Subject", description: "BCA - OS fundamentals" },
    { text: "Object Oriented Programming", category: "Subject", description: "BCA - OOP concepts" },

    // Subjects - MCA
    { text: "Advanced Java", category: "Subject", description: "MCA - Enterprise Java" },
    { text: "Machine Learning", category: "Subject", description: "MCA - AI/ML concepts" },
    { text: "Artificial Intelligence", category: "Subject", description: "MCA - AI fundamentals" },
    { text: "Cloud Computing", category: "Subject", description: "MCA - Cloud technologies" },
    { text: "Big Data Analytics", category: "Subject", description: "MCA - Data analysis" },
    { text: "Mobile App Development", category: "Subject", description: "MCA - Mobile programming" },
    { text: "Cyber Security", category: "Subject", description: "MCA - Security concepts" },
    { text: "Blockchain Technology", category: "Subject", description: "MCA - Blockchain fundamentals" },

    // Subjects - BBA
    { text: "Marketing Management", category: "Subject", description: "BBA - Marketing concepts" },
    { text: "Financial Management", category: "Subject", description: "BBA - Finance fundamentals" },
    { text: "Human Resource Management", category: "Subject", description: "BBA - HR concepts" },
    { text: "Business Analytics", category: "Subject", description: "BBA - Data analysis" },
    { text: "Digital Marketing", category: "Subject", description: "BBA - Online marketing" },
    { text: "Entrepreneurship", category: "Subject", description: "BBA - Business startup" },
    { text: "Operations Management", category: "Subject", description: "BBA - Operations concepts" },
    { text: "International Business", category: "Subject", description: "BBA - Global business" },

    // Subjects - MBA
    { text: "Strategic Management", category: "Subject", description: "MBA - Business strategy" },
    { text: "Corporate Finance", category: "Subject", description: "MBA - Advanced finance" },
    { text: "Leadership and Change", category: "Subject", description: "MBA - Leadership skills" },
    { text: "Supply Chain Management", category: "Subject", description: "MBA - SCM concepts" },
    { text: "Business Intelligence", category: "Subject", description: "MBA - Data insights" },
    { text: "Merger and Acquisitions", category: "Subject", description: "MBA - M&A strategies" },
    { text: "Innovation Management", category: "Subject", description: "MBA - Innovation strategies" },
    { text: "Global Economics", category: "Subject", description: "MBA - Economic concepts" }
];

function createSuggestionsContainer() {
    const searchContainer = document.querySelector(".search-container");
    if (!searchContainer) return;

    const suggestionsDiv = document.createElement("div");
    suggestionsDiv.id = "search-suggestions";
    suggestionsDiv.style.cssText = `
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        border: 2px solid #888888;
        border-top: none;
        border-radius: 0 0 12px 12px;
        max-height: 300px;
        overflow-y: auto;
        z-index: 1000;
        display: none;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    `;

    searchContainer.style.position = "relative";
    searchContainer.appendChild(suggestionsDiv);
}

function showSuggestions(query) {
    const suggestionsContainer = document.getElementById("search-suggestions");
    if (!suggestionsContainer) return;

    const filteredSuggestions = searchSuggestions.filter(suggestion =>
        suggestion.text.toLowerCase().includes(query.toLowerCase()) ||
        suggestion.category.toLowerCase().includes(query.toLowerCase()) ||
        suggestion.description.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 8); // Show max 8 suggestions

    if (filteredSuggestions.length === 0) {
        hideSuggestions();
        return;
    }

    const suggestionsHTML = filteredSuggestions.map(suggestion => `
        <div class="suggestion-item"
             onclick="selectSuggestion('${suggestion.text}')"
             style="padding: 12px 16px; cursor: pointer; border-bottom: 1px solid rgba(0,0,0,0.1); transition: background 0.2s;"
             onmouseover="this.style.background='rgba(74, 144, 226, 0.1)'"
             onmouseout="this.style.background='transparent'">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <div style="font-weight: 600; color: #2563eb; margin-bottom: 2px;">
                        ${highlightQuery(suggestion.text, query)}
                    </div>
                    <div style="font-size: 12px; color: #666;">
                        ${suggestion.description}
                    </div>
                </div>
                <div style="background: #4A90E2; color: white; padding: 2px 8px; border-radius: 12px; font-size: 10px; font-weight: 500;">
                    ${suggestion.category}
                </div>
            </div>
        </div>
    `).join("");

    suggestionsContainer.innerHTML = suggestionsHTML;
    suggestionsContainer.style.display = "block";
}

function highlightQuery(text, query) {
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark style="background: #ffeb3b; padding: 1px 2px; border-radius: 2px;">$1</mark>');
}

function selectSuggestion(suggestionText) {
    const searchInput = document.getElementById("global-search-input");
    searchInput.value = suggestionText;
    hideSuggestions();
    performGlobalSearch();
}

function hideSuggestions() {
    const suggestionsContainer = document.getElementById("search-suggestions");
    if (suggestionsContainer) {
        suggestionsContainer.style.display = "none";
    }
}

// Function to navigate directly to subject units
function navigateToSubjectUnits(subjectName) {
    // Subject to course mapping based on courseData structure
    const subjectToCourseMapping = {
        // BCA subjects
        'Computer Programming': { course: 'bca', year: 1, semester: 1 },
        'Data Structures': { course: 'bca', year: 1, semester: 2 },
        'Database Management': { course: 'bca', year: 2, semester: 1 },
        'Web Development': { course: 'bca', year: 2, semester: 2 },
        'Software Engineering': { course: 'bca', year: 2, semester: 1 },
        'Computer Networks': { course: 'bca', year: 2, semester: 1 },
        'Operating Systems': { course: 'bca', year: 2, semester: 2 },
        'Object Oriented Programming': { course: 'bca', year: 1, semester: 2 },

        // MCA subjects
        'Advanced Java': { course: 'mca', year: 1, semester: 1 },
        'Machine Learning': { course: 'mca', year: 2, semester: 1 },
        'Artificial Intelligence': { course: 'bca', year: 3, semester: 1 },
        'Cloud Computing': { course: 'bca', year: 3, semester: 2 },
        'Big Data Analytics': { course: 'mca', year: 2, semester: 1 },
        'Mobile App Development': { course: 'bca', year: 2, semester: 2 },
        'Cyber Security': { course: 'bca', year: 3, semester: 2 },
        'Blockchain Technology': { course: 'mca', year: 2, semester: 1 },

        // BBA subjects
        'Marketing Management': { course: 'bba', year: 1, semester: 2 },
        'Financial Management': { course: 'bba', year: 1, semester: 2 },
        'Human Resource Management': { course: 'bba', year: 1, semester: 2 },
        'Business Analytics': { course: 'bba', year: 2, semester: 1 },
        'Digital Marketing': { course: 'bba', year: 2, semester: 2 },
        'Entrepreneurship': { course: 'bba', year: 2, semester: 2 },
        'Operations Management': { course: 'bba', year: 2, semester: 1 },
        'International Business': { course: 'bba', year: 2, semester: 1 },

        // MBA subjects
        'Strategic Management': { course: 'mba', year: 1, semester: 1 },
        'Corporate Finance': { course: 'mba', year: 1, semester: 1 },
        'Leadership and Change': { course: 'mba', year: 1, semester: 1 },
        'Supply Chain Management': { course: 'bba', year: 2, semester: 2 },
        'Business Intelligence': { course: 'mba', year: 1, semester: 2 },
        'Merger and Acquisitions': { course: 'mba', year: 2, semester: 1 },
        'Innovation Management': { course: 'mba', year: 1, semester: 2 },
        'Global Economics': { course: 'mba', year: 1, semester: 2 }
    };

    const subjectInfo = subjectToCourseMapping[subjectName];

    if (subjectInfo && typeof navigateToSection === 'function') {
        // Navigate to notes section first
        navigateToSection('notes');

        // Set the course, year, semester and subject selections
        setTimeout(() => {
            // Set global variables (assuming they exist in dashboard.js)
            if (typeof selectedCourse !== 'undefined') {
                window.selectedCourse = subjectInfo.course;
                window.selectedYear = subjectInfo.year;
                window.selectedSemester = subjectInfo.semester;
                window.selectedSubject = subjectName;

                // Update breadcrumbs if functions exist
                if (typeof updateBreadcrumb === 'function') {
                    updateBreadcrumb();
                }

                // Try to call showSubjectLevel function to display units
                if (typeof showSubjectLevel === 'function') {
                    showSubjectLevel();
                } else if (typeof window.showSubjectLevel === 'function') {
                    window.showSubjectLevel();
                }
            }
        }, 300);
    }
}

// Initialize search when page loads
document.addEventListener("DOMContentLoaded", function() {
    setTimeout(initializeGlobalSearch, 1000);
});