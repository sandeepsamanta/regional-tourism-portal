/* ==========================================================================
   1. MOCK DATABASE (Structured Array of Travel Activity Nodes)
   ========================================================================== */
const itineraryDatabase = [
    // --- North Bengal Dataset ---
    { id: 101, region: 'north', interest: 'history', day: 1, title: 'Himalayan Mountaineering Institute', desc: 'Explore historic mountaineering gear, early Everest charts, and the original training frameworks utilized by Tenzing Norgay.' },
    { id: 102, region: 'north', interest: 'nature', day: 1, title: 'Tiger Hill Sunrise Trek', desc: 'Awaken early to catch the crisp morning sun breaking over the peaks of Mt. Kanchenjunga and Mount Everest.' },
    { id: 103, region: 'north', interest: 'culture', day: 2, title: 'Ghoom Monastery Exploration', desc: 'Immerse yourself in regional Buddhist spiritualism, viewing ancient handwritten palm-leaf manuscripts and pristine clay sculptures.' },
    { id: 104, region: 'north', interest: 'adventure', day: 2, title: 'Singalila Ridge Alpine Trek', desc: 'Navigate high-altitude pathways offering panoramic vistas of the Eastern Himalayan range running along the border.' },
    { id: 105, region: 'north', interest: 'nature', day: 3, title: 'Happy Valley Tea Estate Walk', desc: 'Stroll through terraced fields established in 1854 to view traditional organic plucking and processing techniques.' },
    { id: 106, region: 'north', interest: 'adventure', day: 4, title: 'Teesta River White Water Rafting', desc: 'Challenge Grade II and III rapids coursing through deep mountain gorges for an intense adrenaline rush.' },
    { id: 107, region: 'north', interest: 'culture', day: 5, title: 'Kalimpong Arts & Crafts Bazaar', desc: 'Engage with local artisans creating traditional hand-woven textiles, wooden relief carvings, and silver jewelry.' },

    // --- South & Coastal Bengal Dataset ---
    { id: 201, region: 'south', interest: 'nature', day: 1, title: 'Sajnekhali Mangrove Watchtower', desc: 'Embark into the delta core. Scan open mudflats for saltwater crocodiles, monitor lizards, and native kingfishers.' },
    { id: 202, region: 'south', interest: 'history', day: 2, title: 'Netidhopani Temple Ruins', desc: 'Visit a 400-year-old historical brick temple structure deeply tied to regional folklore and mythological narratives.' },
    { id: 203, region: 'south', interest: 'culture', day: 3, title: 'Baul Music Village Gathering', desc: 'Spend time with wandering Baul mystics, listening to philosophical folk music driven by Ektara acoustic strings.' },
    { id: 204, region: 'south', interest: 'nature', day: 4, title: 'Bhagabatpur Crocodile Project', desc: 'Tour a critical estuarine conservation hatchery focusing on restoring vulnerable apex reptile populations.' },
    { id: 205, region: 'south', interest: 'adventure', day: 5, title: 'Digha Marine Coastal Trail', desc: 'Embark on a dynamic morning bicycle ride along flat, high-density sandy shorelines tracing the Bay of Bengal.' },

    // --- Urban & Rarh Culture Dataset ---
    { id: 301, region: 'urban', interest: 'history', day: 1, title: 'Victoria Memorial Archives', desc: 'Examine rare oil paintings, colonial weapons caches, and historical manuscripts charting early urbanization paths.' },
    { id: 302, region: 'urban', interest: 'culture', day: 2, title: 'Kumartuli Clay Artisan Studios', desc: 'Walk through historic alleys where master artisans hand-sculpt massive traditional idols utilizing local river clay.' },
    { id: 303, region: 'urban', interest: 'history', day: 3, title: 'Bishnupur Terracotta Circuit', desc: 'Travel inland to survey monumental 17th-century brick temples featuring intricate panels displaying epic historical scenes.' },
    { id: 304, region: 'urban', interest: 'culture', day: 4, title: 'Shantiniketan Ashram Tour', desc: 'Visit Rabindranath Tagore’s open-air classrooms designed to foster artistic education directly under forest canopies.' },
    { id: 305, region: 'urban', interest: 'adventure', day: 5, title: 'Hooghly River Country Boat Sail', desc: 'Navigate old maritime trade lanes under the Howrah Bridge on a traditional wooden boat around twilight.' }
];

/* ==========================================================================
   2. DOM SELECTORS & CACHING
   ========================================================================== */
const plannerForm = document.getElementById('itinerary-form');
const placeholder = document.getElementById('planner-placeholder');
const timelineSection = document.getElementById('itinerary-timeline');
const timelineContainer = document.getElementById('timeline-events-container');

// Text/Label update channels
const generatedTitle = document.getElementById('generated-title');
const generatedBadge = document.getElementById('generated-badge');

/* ==========================================================================
   3. COMPUTATIONAL FILTERING & RENDERING ENGINE
   ========================================================================== */

/**
 * Intercepts form inputs, runs multi-parameter filtering arrays, and renders the layout.
 * @param {Event} e - Native submission event argument context.
 */
function generateItinerary(e) {
    e.preventDefault();

    // 1. Gather Selected Filter Constraints
    const durationSelected = parseInt(document.getElementById('trip-duration').value);
    const regionSelected = document.getElementById('target-region').value;
    
    // Convert checked checkbox nodes into a clean string array of interests
    const checkedBoxes = document.querySelectorAll('input[name="interests"]:checked');
    const interestsSelected = Array.from(checkedBoxes).map(box => box.value);

    if (interestsSelected.length === 0) {
        alert('Please check at least one area of interest to populate activities.');
        return;
    }

    // 2. Execute Algorithmic Filtering Over the Database Array
    const filteredActivities = itineraryDatabase.filter(activity => {
        // Condition A: Must belong to the chosen geographic region
        const regionMatch = activity.region === regionSelected;
        // Condition B: Must fall within the user's selected day constraints
        const dayMatch = activity.day <= durationSelected;
        // Condition C: Must match one of the chosen interest categories
        const interestMatch = interestsSelected.includes(activity.interest);

        return regionMatch && dayMatch && interestMatch;
    });

    // 3. Render Output Results onto the Screen
    renderTimeline(filteredActivities, durationSelected, regionSelected);
}

/**
 * Iterates through filtered data array and constructs structural HTML timeline rows.
 */
function renderTimeline(activities, totalDays, regionCode) {
    // Wipe previous event blocks clean
    timelineContainer.innerHTML = '';

    // If no explicit matches exist, generate a fallback card element
    if (activities.length === 0) {
        timelineContainer.innerHTML = `
            <div class="no-results-card">
                <i class="fa-solid fa-triangle-exclamation"></i>
                <h4>No Matching Routes Found</h4>
                <p>Try widening your constraints by checking additional interest tags or extending your target timeframe.</p>
            </div>
        `;
    } else {
        // Group and sort data objects sequentially by day index parameters
        activities.sort((a, b) => a.day - b.day);

        // Map and append items dynamically into the timeline container
        activities.forEach(activity => {
            const cardRow = document.createElement('div');
            cardRow.className = 'timeline-card';
            
            cardRow.innerHTML = `
                <div class="timeline-day-badge">Day ${activity.day}</div>
                <div class="timeline-card-body">
                    <span class="activity-tag">${activity.interest}</span>
                    <h3>${activity.title}</h3>
                    <p>${activity.desc}</p>
                </div>
            `;
            timelineContainer.appendChild(cardRow);
        });
    }

    // 4. Transform Layout UI (Hide generic placeholder view, display populated timeline panel)
    placeholder.style.display = 'none';
    timelineSection.classList.remove('hidden');

    // Update dynamic text headers
    generatedTitle.innerText = `Your ${totalDays}-Day Custom Blueprint`;
    generatedBadge.innerText = `${regionCode.toUpperCase()} BENGAL REGIONAL TRACK`;
}

/* ==========================================================================
   4. EVENT LISTENERS
   ========================================================================== */
plannerForm.addEventListener('submit', generateItinerary);