/**
 * AuctionsTable - Core Logic
 * Senior Full-stack Implementation
 */

// 1. Data Management
const AUCTION_KEY = 'fz_auctions_v11';
const COMPLETED_KEY = 'fz_completed_v11';
const USERS_KEY = 'fz_users_v11';
const USER_KEY = 'fz_current_user_v11';
const BIDS_KEY = 'fz_user_bids_v11';
const WATCHLIST_KEY = 'fz_watchlist_v11';

// Initial Data Seed
const initialAuctions = [
    { id: 'p-001', title: 'Mughal Miniature Painting', category: 'paintings', categoryDisplay: 'Fine Art', artist: 'Imperial Court Painter', basePrice: 150000, currentBid: 165000, image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=800&q=80', description: 'A rare 17th-century miniature painting depicting imperial hunting scenes, featuring exquisite detail and gold leaf.', endTime: new Date(Date.now() + 172800000).toISOString(), status: 'live' },
    { id: 'f-001', title: 'Chiniot Rosewood Takht', category: 'furniture', categoryDisplay: 'Classic Furniture', artist: 'Chinioti Masters', basePrice: 85000, currentBid: 92000, image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=800&q=80', description: 'Hand-carved rosewood Takht with intricate traditional patterns, representing the pinnacle of Pakistani woodworking.', endTime: new Date(Date.now() + 86400000).toISOString(), status: 'live' },
    { id: 'a-001', title: 'Mughal Khanjar Dagger', category: 'antiques', categoryDisplay: 'Rare Antiques', artist: 'Royal Armory', basePrice: 450000, currentBid: 485000, image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80', description: 'Authentic 18th-century Mughal dagger with a nephrite jade hilt and damascened steel blade.', endTime: new Date(Date.now() + 259200000).toISOString(), status: 'live' },
    { id: 'j-001', title: 'Kundan Polki Necklace', category: 'jewelry', categoryDisplay: 'Exquisite Jewelry', artist: 'Heritage Goldsmiths', basePrice: 1500000, currentBid: 1850000, image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80', description: 'Exquisite Kundan Polki necklace set with uncut diamonds and semi-precious stones in 22k gold.', endTime: new Date(Date.now() + 345600000).toISOString(), status: 'live' },
    { id: 'w-001', title: 'Rolex Submariner', category: 'watches', categoryDisplay: 'Luxury Watches', artist: 'Rolex Geneva', basePrice: 1200000, currentBid: 1350000, image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80', description: 'A timeless Rolex Submariner (No Date), the ultimate diver\'s watch and a symbol of luxury.', endTime: new Date(Date.now() + 432000000).toISOString(), status: 'live' },
    { id: 'c-001', title: 'Shelby GT500 Mustang', category: 'cars', categoryDisplay: 'Classic Vehicles', artist: 'Shelby American', basePrice: 8500000, currentBid: 8500000, image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80', description: 'The legendary 1967 Shelby GT500, a masterpiece of American muscle and automotive history.', endTime: new Date(Date.now() + 518400000).toISOString(), status: 'live' },
    { id: 'b-001', title: 'Kangra Manuscript', category: 'books', categoryDisplay: 'Rare Books', artist: 'Kangra Valley Scribes', basePrice: 300000, currentBid: 320000, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80', description: 'An illuminated folio from an ancient manuscript, showcasing delicate calligraphy and art.', endTime: new Date(Date.now() + 604800000).toISOString(), status: 'live' },
    { id: 's-001', title: 'Gandhara Buddha Head', category: 'sculptures', categoryDisplay: 'Fine Sculpture', artist: 'Gandharan Artisans', basePrice: 750000, currentBid: 750000, image: 'https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&w=800&q=80', description: 'A magnificent schist head of Buddha from the Gandhara civilization, dating back to the 2nd-3rd century.', endTime: new Date(Date.now() + 864000000).toISOString(), status: 'live' },
    { id: 'm-001', title: 'Athenian Owl Tetradrachm', category: 'coins', categoryDisplay: 'Rare Coins', artist: 'Ancient Greek Mint', basePrice: 120000, currentBid: 135000, image: 'https://images.unsplash.com/photo-1610375229632-c7158c35a537?auto=format&fit=crop&w=800&q=80', description: 'The famous silver Tetradrachm of Athens, featuring the owl of Athena, minted circa 440 BC.', endTime: new Date(Date.now() + 172800000).toISOString(), status: 'live' },
    { id: 't-001', title: 'Tabriz Silk Carpet', category: 'textiles', categoryDisplay: 'Rare Textiles', artist: 'Tabriz Weavers', basePrice: 250000, currentBid: 280000, image: 'https://images.unsplash.com/photo-1594498653385-d5172c532c00?auto=format&fit=crop&w=800&q=80', description: 'A magnificent hand-knotted Persian silk carpet from Tabriz, known for its intricate floral motifs.', endTime: new Date(Date.now() + 259200000).toISOString(), status: 'live' },
    { id: 'i-001', title: 'Japanese Katana', category: 'weapons', categoryDisplay: 'Ancient Arms', artist: 'Samurai Swordsmith', basePrice: 950000, currentBid: 1100000, image: 'https://images.unsplash.com/photo-1599819177626-b50f9dd21c9b?auto=format&fit=crop&w=800&q=80', description: 'A legendary Japanese Katana, forged with traditional methods for unmatched sharpness and strength.', endTime: new Date(Date.now() + 345600000).toISOString(), status: 'live' },
    { id: 'g-001', title: 'Murano Glass Chandelier', category: 'glass', categoryDisplay: 'Fine Glass', artist: 'Venetian Masters', basePrice: 180000, currentBid: 180000, image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80', description: 'A breathtaking hand-blown Murano glass chandelier, showcasing the artistry of Venetian glassmaking.', endTime: new Date(Date.now() + 432000000).toISOString(), status: 'live' }
];

function initializeStore() {
    // Force cleanup of old versions if they exist to prevent memory clutter and broken links
    const oldPrefixes = ['fz_auctions_v', 'fz_completed_v', 'fz_users_v', 'fz_current_user_v', 'fz_user_bids_v', 'fz_watchlist_v'];
    Object.keys(localStorage).forEach(key => {
        if (oldPrefixes.some(prefix => key.startsWith(prefix) && key !== AUCTION_KEY && key !== COMPLETED_KEY && key !== USERS_KEY && key !== USER_KEY && key !== BIDS_KEY && key !== WATCHLIST_KEY)) {
            localStorage.removeItem(key);
        }
    });

    // Check if we need to reset/initialize data for v11
    if (!localStorage.getItem(AUCTION_KEY)) {
        localStorage.setItem(AUCTION_KEY, JSON.stringify(initialAuctions));
    }
    
    if (!localStorage.getItem(COMPLETED_KEY)) {
        localStorage.setItem(COMPLETED_KEY, JSON.stringify([]));
    }

    if (!localStorage.getItem(BIDS_KEY)) {
        localStorage.setItem(BIDS_KEY, JSON.stringify([]));
    }

    if (!localStorage.getItem(WATCHLIST_KEY)) {
        localStorage.setItem(WATCHLIST_KEY, JSON.stringify([]));
    }
}

// 2. Core Functions
function getAuctions() {
    return JSON.parse(localStorage.getItem(AUCTION_KEY)) || [];
}

function getCompleted() {
    return JSON.parse(localStorage.getItem(COMPLETED_KEY)) || [];
}

function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem(USER_KEY));
}

function saveAuctions(auctions) {
    localStorage.setItem(AUCTION_KEY, JSON.stringify(auctions));
}

function saveCompleted(completed) {
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(completed));
}

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function formatCurrency(amount) {
    return 'Rs. ' + amount.toLocaleString('en-PK');
}

function scrollCollection(id, amount) {
    const el = document.getElementById(id);
    if (el) el.scrollBy({ left: amount, behavior: 'smooth' });
}

// 3. Auth Logic
function registerUser(name, email, password) {
    const users = getUsers();
    if (users.find(u => u.email === email)) {
        return { success: false, message: 'Email already exists.' };
    }
    
    // Name validation (only letters and spaces)
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!nameRegex.test(name)) {
        return { success: false, message: 'Full Name can only contain letters and spaces.' };
    }

    // Gmail validation
    if (!email.endsWith('@gmail.com')) {
        return { success: false, message: 'Please use a valid @gmail.com address.' };
    }

    // Password validation (min 8 chars)
    if (password.length < 8) {
        return { success: false, message: 'Password must be at least 8 characters long.' };
    }

    const newUser = { id: Date.now(), name, email, password };
    users.push(newUser);
    saveUsers(users);
    localStorage.setItem(USER_KEY, JSON.stringify(newUser));
    return { success: true, message: 'Account created successfully!' };
}

function loginUser(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return { success: false, message: 'Invalid email or password.' };
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    return { success: true, message: 'Logged in successfully!' };
}

function logout() {
    localStorage.removeItem(USER_KEY);
    location.reload();
}

function updateNavbarUser() {
    const container = document.getElementById('navbarUserContainer');
    if (!container) return;
    const user = getCurrentUser();
    if (user) {
        container.innerHTML = `
            <div class="dropdown">
                <button class="btn btn-outline btn-sm dropdown-toggle px-4" type="button" data-bs-toggle="dropdown">
                    ${user.name.split(' ')[0]}
                </button>
                <ul class="dropdown-menu dropdown-menu-dark dropdown-menu-end bg-surface border-secondary mt-2">
                    <li><a class="dropdown-item py-2" href="dashboard.html"><i class="fas fa-user-circle me-2"></i>Dashboard</a></li>
                    <li><hr class="dropdown-divider border-secondary"></li>
                    <li><button class="dropdown-item py-2 text-accent" onclick="logout()"><i class="fas fa-sign-out-alt me-2"></i>Sign Out</button></li>
                </ul>
            </div>
        `;
    }
}

// 4. Auction Logic
function showToast(message, type = 'success') {
    // Create toast element if it doesn't exist
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type === 'success' ? 'success' : 'danger'} border-0 show`;
    toast.role = 'alert';
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'} me-2"></i>
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
}

function placeBid(id, amount) {
    const user = JSON.parse(localStorage.getItem(USER_KEY));
    if (!user) {
        showToast('Please sign in to place a bid.', 'error');
        return { success: false };
    }

    const auctions = getAuctions();
    const index = auctions.findIndex(a => a.id === id);
    
    if (index === -1) {
        showToast('Auction not found.', 'error');
        return { success: false };
    }
    
    const currentPrice = auctions[index].currentBid || auctions[index].basePrice;
    const minBid = currentPrice + 5000;
    
    if (amount < minBid) {
        showToast(`Bid must be at least ${formatCurrency(minBid)}`, 'error');
        return { success: false };
    }

    // Save bid to user's bid history
    const userBids = JSON.parse(localStorage.getItem(BIDS_KEY) || '[]');
    const bidIndex = userBids.findIndex(b => b.auctionId === id && b.userId === user.id);
    
    const newBid = {
        userId: user.id,
        auctionId: id,
        amount: amount,
        timestamp: new Date().toISOString()
    };

    if (bidIndex !== -1) {
        userBids[bidIndex] = newBid;
    } else {
        userBids.push(newBid);
    }
    localStorage.setItem(BIDS_KEY, JSON.stringify(userBids));

    // Instant Win Logic (If bid is 2x or more of current price)
    const isInstantWin = amount >= (currentPrice * 2);

    if (isInstantWin) {
        const item = auctions[index];
        item.status = 'completed';
        item.finalPrice = amount;
        item.winnerName = user.name;
        item.currentBid = amount; // Update the bid on the item as well
        item.soldDate = new Date().toISOString().split('T')[0];
        
        const completed = getCompleted();
        completed.push(item);
        
        // Remove from active auctions
        auctions.splice(index, 1);
        
        // Remove any existing bids for this item from all users' history if needed, 
        // but for now just clear this user's active bid for this item
        const updatedUserBids = userBids.filter(b => b.auctionId !== id);
        localStorage.setItem(BIDS_KEY, JSON.stringify(updatedUserBids));
        
        saveAuctions(auctions);
        saveCompleted(completed);
        
        showToast(`Congratulations! You have placed a double bid and won the auction instantly! 🎉 Winner: ${user.name}`);
        
        setTimeout(() => {
            window.location.href = 'dashboard.html?tab=wonAuctions';
        }, 2000);
        
        return { success: true };
    }

    // Otherwise, it's just a normal active bid
    auctions[index].currentBid = amount;
    saveAuctions(auctions);
    showToast('Your private bid has been placed successfully! Check your Dashboard for updates.');
    return { success: true };
}

function checkExpiredAuctions() {
    const auctions = getAuctions();
    const completed = getCompleted();
    const now = new Date();
    
    const remaining = auctions.filter(a => {
        if (new Date(a.endTime) <= now) {
            a.status = 'completed';
            a.finalPrice = a.currentBid || a.basePrice;
            a.soldDate = now.toISOString().split('T')[0];
            completed.push(a);
            return false;
        }
        return true;
    });

    if (auctions.length !== remaining.length) {
        saveAuctions(remaining);
        saveCompleted(completed);
        return true; // Changes made
    }
    return false;
}

// 4. UI Rendering Components
function createGalleryItem(item, isCompleted = false) {
    const priceLabel = isCompleted ? 'Sold For' : 'Current Bid';
    const priceValue = isCompleted ? (item.finalPrice || item.currentBid) : (item.currentBid || item.basePrice);
    const link = `item.html?id=${item.id}${isCompleted ? '&completed=true' : ''}`;
    const category = item.categoryDisplay || 'Collection Item';
    const title = item.title || 'Untitled Artifact';
    const image = item.image || 'https://via.placeholder.com/400x500';
    
    const watchlist = JSON.parse(localStorage.getItem(WATCHLIST_KEY) || '[]');
    const isInWatchlist = watchlist.includes(item.id);
    
    return `
        <article class="gallery-grid-item" data-aos="fade-up">
            <div class="auction-card">
                <div class="auction-image">
                    <img src="${image}" alt="${title} - ${category}" loading="lazy">
                    <div class="gallery-overlay">
                        <a href="${link}" class="btn btn-gold btn-sm me-2">View Details</a>
                        ${!isCompleted ? `
                            <button onclick="toggleWatchlist('${item.id}')" class="btn ${isInWatchlist ? 'btn-gold' : 'btn-outline-gold'} btn-sm px-3" title="${isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}">
                                <i class="${isInWatchlist ? 'fas' : 'far'} fa-heart"></i>
                            </button>
                        ` : ''}
                    </div>
                </div>
                <div class="card-body-content">
                    <span class="card-category">${category}</span>
                    <h3 class="card-title">${title}</h3>
                    <div class="card-meta">
                        <div>
                            <div class="text-muted small uppercase x-small">${priceLabel}</div>
                            <div class="card-price fw-bold">${formatCurrency(priceValue)}</div>
                            ${isCompleted && item.winnerName ? `<div class="text-accent small mt-1"><i class="fas fa-crown me-1"></i>${item.winnerName}</div>` : ''}
                        </div>
                        ${!isCompleted ? `
                            <div class="text-end">
                                <div class="text-muted small uppercase x-small">Ends in</div>
                                <div class="timer text-accent fw-bold small" data-end="${item.endTime || ''}">--:--:--</div>
                            </div>
                        ` : '<span class="card-status">Sold</span>'}
                    </div>
                </div>
            </div>
        </article>
    `;
}

function updateTimers() {
    document.querySelectorAll('.timer').forEach(el => {
        const endTimeStr = el.dataset.end;
        if (!endTimeStr) {
            el.textContent = '00h 00m 00s';
            return;
        }

        const end = new Date(endTimeStr);
        if (isNaN(end.getTime())) {
            el.textContent = '00h 00m 00s';
            return;
        }

        const now = new Date();
        const diff = end - now;

        if (diff <= 0) {
            el.textContent = 'Expired';
            // Only trigger check if it hasn't been handled yet
            if (el.dataset.status !== 'completed') {
                el.dataset.status = 'completed';
                if (checkExpiredAuctions()) {
                    // Small delay to allow localStorage to save before reload
                    setTimeout(() => location.reload(), 500);
                }
            }
            return;
        }

        const h = Math.floor(diff / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);
        
        const hDisplay = h.toString().padStart(2, '0');
        const mDisplay = m.toString().padStart(2, '0');
        const sDisplay = s.toString().padStart(2, '0');
        
        el.textContent = `${hDisplay}h ${mDisplay}m ${sDisplay}s`;
    });
}

// 5. Page Specific Logic
function loadHome() {
    const auctions = getAuctions();
    
    // 1. Slideshow Logic
    const slideshow = document.getElementById('heroSlideshow');
    if (slideshow) {
        const container = slideshow.querySelector('.slideshow-container');
        const featured = auctions.slice(0, 3);
        
        container.innerHTML = featured.map((a, i) => `
            <div class="slide ${i === 0 ? 'active' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${featured.length}">
                <img src="${a.image || 'https://via.placeholder.com/1200x800'}" class="hero-bg-image" alt="${(a.title || 'Artifact')} - ${(a.categoryDisplay || 'Collection')}" loading="${i === 0 ? 'eager' : 'lazy'}">
                <div class="hero-overlay-gradient" aria-hidden="true"></div>
                <div class="container">
                    <div class="hero-cinematic-content">
                        <span class="subtitle" data-aos="fade-up">Our Story</span>
                        <h2 data-aos="fade-up" data-aos-delay="200" class="h1">${a.title || 'Untitled Artifact'}</h2>
                        <p class="editorial-text mb-5" data-aos="fade-up" data-aos-delay="400">${a.description || 'Discover our unique collection of rare artifacts.'}</p>
                        <div class="d-flex gap-4" data-aos="fade-up" data-aos-delay="600">
                            <a href="item.html?id=${a.id}" class="btn btn-gold" aria-label="Place bid on ${a.title || 'Artifact'}">Place Bid</a>
                            <a href="category.html" class="btn btn-outline" aria-label="View all collections">View Collections</a>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        let currentSlide = 0;
        const slides = container.querySelectorAll('.slide');
        if (slides.length > 1) {
            setInterval(() => {
                slides[currentSlide].classList.remove('active');
                currentSlide = (currentSlide + 1) % slides.length;
                slides[currentSlide].classList.add('active');
            }, 5000);
        }
    }

    // 2. Horizontal Row (Live Auctions)
    const row = document.getElementById('liveAuctionsRow');
    if (row) {
        row.innerHTML = auctions.slice(0, 6).map(a => `
            <div class="collection-item">
                ${createGalleryItem(a)}
            </div>
        `).join('');
    }

    // 3. Rare Collections (Masonry Style)
    const grid = document.getElementById('rareCollectionsGrid');
    if (grid) {
        grid.innerHTML = auctions.map(a => createGalleryItem(a)).join('');
    }

    // 4. Ending Soon (High-impact cards)
    const endingSoon = document.getElementById('endingSoonContainer');
    if (endingSoon) {
        const sorted = auctions
            .filter(a => a.status === 'live')
            .sort((a, b) => new Date(a.endTime) - new Date(b.endTime));
            
        endingSoon.innerHTML = sorted.slice(0, 4).map(a => `
            <div class="col-md-3 col-sm-6">
                <article class="auction-card ending-soon-card h-100">
                    <div class="auction-image" style="aspect-ratio: 1/1;">
                        <img src="${a.image}" alt="${a.title} - ${a.categoryDisplay}" loading="lazy">
                        <div class="timer-overlay">
                            <span class="timer" data-end="${a.endTime}" aria-label="Time remaining">--:--:--</span>
                        </div>
                    </div>
                    <div class="p-4">
                        <span class="subtitle x-small mb-1 d-block text-accent">${a.categoryDisplay}</span>
                        <h3 class="h6 mb-3 text-white">${a.title}</h3>
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <div class="price-label x-small text-muted">Current Bid</div>
                                <div class="price-value fw-bold text-accent">${formatCurrency(a.currentBid)}</div>
                            </div>
                            <a href="item.html?id=${a.id}" class="btn btn-gold btn-sm px-3 py-2" style="font-size: 0.6rem;" aria-label="Bid on ${a.title}">Bid Now</a>
                        </div>
                    </div>
                </article>
            </div>
        `).join('');
    }
}

function resetDemo() {
    if (confirm('This will reset all auction data and bids. Proceed?')) {
        localStorage.removeItem(AUCTION_KEY);
        localStorage.removeItem(COMPLETED_KEY);
        location.reload();
    }
}

function initGlobalSearch() {
    const searchInput = document.getElementById('globalSearch');
    const searchIcon = document.querySelector('.search-icon');

    const handleSearch = () => {
        const query = searchInput.value.trim();
        if (query) {
            window.location.href = `category.html?search=${encodeURIComponent(query)}`;
        }
    };

    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }

    if (searchIcon && searchInput) {
        searchIcon.addEventListener('click', handleSearch);
    }
}

function loadCategoryPage() {
    const grid = document.getElementById('categoryGrid');
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    const searchParam = params.get('search');
    const catParam = params.get('cat');

    const filterItems = () => {
        const activeCategory = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
        const priceRange = document.getElementById('priceFilter')?.value || 'all';
        const searchInput = document.getElementById('globalSearch');
        const searchQuery = searchInput ? searchInput.value.toLowerCase() : '';
        
        let filtered = getAuctions();
        
        // Apply search if present in URL or input
        const currentSearch = searchParam || searchQuery;
        if (currentSearch) {
            filtered = filtered.filter(a => 
                a.title.toLowerCase().includes(currentSearch.toLowerCase()) || 
                a.description.toLowerCase().includes(currentSearch.toLowerCase()) ||
                a.artist.toLowerCase().includes(currentSearch.toLowerCase())
            );
        }

        if (activeCategory !== 'all') {
            filtered = filtered.filter(a => a.category === activeCategory);
        }
        
        if (priceRange !== 'all') {
            filtered = filtered.filter(a => {
                if (priceRange === 'low') return a.currentBid < 100000;
                if (priceRange === 'mid') return a.currentBid >= 100000 && a.currentBid <= 1000000;
                if (priceRange === 'high') return a.currentBid > 1000000;
                return true;
            });
        }
        
        grid.innerHTML = filtered.length > 0 
            ? filtered.map(a => createGalleryItem(a)).join('')
            : `<div class="col-12 text-center py-12"><h3 class="text-muted">No artifacts match your criteria</h3></div>`;
            
        const countDisplay = document.getElementById('itemCountDisplay');
        if (countDisplay) {
            countDisplay.textContent = `Showing ${filtered.length} artifact${filtered.length !== 1 ? 's' : ''}`;
        }

        if (typeof AOS !== 'undefined') AOS.refresh();
    };

    // Pre-select category if in URL
    if (catParam) {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            if (btn.dataset.filter === catParam) {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            }
        });
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterItems();
        });
    });

    const priceFilter = document.getElementById('priceFilter');
    if (priceFilter) {
        priceFilter.addEventListener('change', filterItems);
    }

    filterItems(); // Initial load
}

function toggleWatchlist(id) {
    const user = getCurrentUser();
    if (!user) {
        showToast('Please sign in to manage your watchlist.', 'error');
        return;
    }

    let watchlist = JSON.parse(localStorage.getItem(WATCHLIST_KEY) || '[]');
    const index = watchlist.indexOf(id);
    
    if (index !== -1) {
        watchlist.splice(index, 1);
        showToast('Item removed from your private watchlist.');
    } else {
        watchlist.push(id);
        showToast('Item added to your private watchlist! ✨');
    }
    
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist));
    
    // Update button UI in item detail if it exists
    const detailBtn = document.getElementById('watchlistBtn');
    if (detailBtn) {
        const isInWatchlist = watchlist.includes(id);
        detailBtn.innerHTML = isInWatchlist ? 
            '<i class="fas fa-heart me-2"></i>In Watchlist' : 
            '<i class="far fa-heart me-2"></i>Add to Watchlist';
        detailBtn.classList.toggle('btn-outline-gold', !isInWatchlist);
        detailBtn.classList.toggle('btn-gold', isInWatchlist);
    }

    // Refresh current view if we are on dashboard or category page to reflect changes
    const path = window.location.pathname;
    if (path.includes('dashboard.html')) {
        location.reload();
    } else if (path.includes('category.html') || path.includes('index.html')) {
        // For category/index, we might want to re-render but a reload is safer for now to update all icons
        location.reload();
    }
}

function loadItemDetail() {
    const container = document.getElementById('itemDetailContainer');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const isCompleted = params.get('completed') === 'true';
    
    const item = isCompleted 
        ? getCompleted().find(a => a.id === id) 
        : getAuctions().find(a => a.id === id);

    if (!item) {
        // Auto-check Archive if not found in Active
        const completedItem = getCompleted().find(a => a.id === id);
        if (completedItem && !isCompleted) {
            window.location.replace(`item.html?id=${id}&completed=true`);
            return;
        }
        container.innerHTML = `<div class="text-center py-12"><h1>Artifact Not Found</h1><a href="category.html" class="btn btn-gold mt-4">Browse Collection</a></div>`;
        return;
    }

    const watchlist = JSON.parse(localStorage.getItem(WATCHLIST_KEY) || '[]');
    const isInWatchlist = watchlist.includes(id);

    container.innerHTML = `
        <div class="split-layout">
            <div class="gallery-main" data-aos="fade-right">
                <img src="${item.image || 'https://via.placeholder.com/800x1000'}" alt="${item.title || 'Artifact'}">
            </div>
            <div class="product-info" data-aos="fade-left">
                <div class="container-fluid">
                    <div class="d-flex justify-content-between align-items-center mb-5">
                        <nav aria-label="breadcrumb">
                            <ol class="breadcrumb small uppercase letter-spacing-2 mb-0">
                                <li class="breadcrumb-item"><a href="index.html" class="text-muted">Home</a></li>
                                <li class="breadcrumb-item"><a href="category.html" class="text-muted">Collections</a></li>
                                <li class="breadcrumb-item active text-accent" aria-current="page">Artifact</li>
                            </ol>
                        </nav>
                        ${!isCompleted ? `
                            <button id="watchlistBtn" onclick="toggleWatchlist('${item.id}')" class="btn ${isInWatchlist ? 'btn-gold' : 'btn-outline-gold'} btn-sm px-3">
                                <i class="${isInWatchlist ? 'fas' : 'far'} fa-heart me-2"></i>${isInWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
                            </button>
                        ` : ''}
                    </div>

                    <span class="subtitle text-accent d-block mb-2">${item.categoryDisplay || 'Collection Item'}</span>
                    <h1 class="display-4 mb-4 font-serif">${item.title || 'Untitled Artifact'}</h1>
                    <p class="editorial-text mb-6">${item.description || 'No description available for this rare collection item.'}</p>
                    
                    <div class="price-box shadow-lg" style="background: rgba(255, 255, 255, 0.03); border: 1px solid var(--color-accent);">
                        <div class="d-flex justify-content-between align-items-center mb-4">
                            <div>
                                <span class="text-muted small uppercase letter-spacing-2">Current Offering</span>
                                <div class="h2 fw-bold text-white mt-1">${formatCurrency(isCompleted ? (item.finalPrice || item.currentBid) : (item.currentBid || item.basePrice))}</div>
                            </div>
                            ${!isCompleted ? `
                            <div class="text-end">
                                <span class="text-muted small uppercase letter-spacing-2">Time Remaining</span>
                                <div class="h4 text-accent mt-1 fw-bold timer" data-end="${item.endTime || ''}">--:--:--</div>
                            </div>` : ''}
                        </div>
                        
                        ${!isCompleted ? `
                            <form id="bidForm" class="mt-4" style="position: relative; z-index: 50;">
                                <div class="mb-4">
                                    <div class="input-group">
                                        <span class="input-group-text bg-dark border-secondary text-accent">Rs.</span>
                                        <input type="number" id="bidAmount" class="form-control p-3 bg-black text-white border-secondary" 
                                               placeholder="Min. bid: ${(item.currentBid || item.basePrice) + 5000}" 
                                               min="${(item.currentBid || item.basePrice) + 5000}" step="1000" required>
                                    </div>
                                    <p class="small text-muted mt-2"><i class="fas fa-info-circle me-1 text-accent"></i> Minimum increment is Rs. 5,000</p>
                                </div>
                                <button type="submit" class="btn btn-gold w-100 py-3 uppercase letter-spacing-2 fw-bold">Place Private Bid</button>
                            </form>
                        ` : `
                            <div class="alert alert-secondary bg-dark border-secondary text-center py-4">
                                <i class="fas fa-gavel mb-2 fa-2x text-muted"></i>
                                <p class="mb-0 text-muted uppercase letter-spacing-2">Auction Concluded</p>
                                <div class="h5 mt-2">Sold on ${item.soldDate || 'Sale Day'}</div>
                            </div>
                        `}
                    </div>

                    <div class="mt-10 pt-10 border-top border-secondary">
                        <h3 class="h6 uppercase letter-spacing-2 text-muted mb-5">History & Details</h3>
                        <div class="row g-4">
                            ${isCompleted && item.winnerName ? `
                            <div class="col-12 mb-2">
                                <div class="alert alert-gold bg-dark border-accent py-3">
                                    <i class="fas fa-crown me-2 text-accent"></i>
                                    <span class="text-white small uppercase letter-spacing-2">Winner: ${item.winnerName}</span>
                                </div>
                            </div>` : ''}
                            <div class="col-sm-6">
                                <div class="small text-muted uppercase x-small mb-1">Curator</div>
                                <div class="fw-bold">${item.artist || 'Private Collection'}</div>
                            </div>
                            <div class="col-sm-6">
                                <div class="small text-muted uppercase x-small mb-1">Condition</div>
                                <div class="fw-bold">Pristine Gallery Grade</div>
                            </div>
                            <div class="col-sm-6">
                                <div class="small text-muted uppercase x-small mb-1">Authenticity</div>
                                <div class="fw-bold">Certified Legacy</div>
                            </div>
                            <div class="col-sm-6">
                                <div class="small text-muted uppercase x-small mb-1">Logistics</div>
                                <div class="fw-bold">White Glove Delivery</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    const form = document.getElementById('bidForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const amount = parseFloat(document.getElementById('bidAmount').value);
            const res = placeBid(item.id, amount);
            if (res.success) {
                setTimeout(() => location.reload(), 1500);
            }
        });
    }

    // Update Mobile Sticky Bid
    const mobileBid = document.getElementById('mobileCurrentBid');
    if (mobileBid) {
        mobileBid.textContent = formatCurrency(isCompleted ? item.finalPrice : item.currentBid);
    }
}

function resetPassword(email, newPassword) {
    const users = getUsers();
    const userIndex = users.findIndex(u => u.email === email);
    
    if (userIndex === -1) {
        return { success: false, message: 'User not found' };
    }
    
    users[userIndex].password = newPassword;
    saveUsers(users);
    return { success: true, message: 'Password updated successfully' };
}

function loadAuth() {
    const loginCard = document.getElementById('loginCard');
    const registerCard = document.getElementById('registerCard');
    const forgotModal = document.getElementById('forgotPasswordModal');
    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');
    const forgotLink = document.getElementById('forgotAccessLink');
    const cancelReset = document.getElementById('cancelReset');
    const forgotForm = document.getElementById('forgotPasswordForm');
    const resetAlert = document.getElementById('resetAlert');

    // Toggle register/login
    if (showRegister) {
        showRegister.addEventListener('click', (e) => {
            e.preventDefault();
            loginCard.style.display = 'none';
            registerCard.style.display = 'block';
            forgotModal.style.display = 'none';
        });
    }

    if (showLogin) {
        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            registerCard.style.display = 'none';
            loginCard.style.display = 'block';
            forgotModal.style.display = 'none';
        });
    }

    // Forgot password toggle
    if (forgotLink) {
        forgotLink.addEventListener('click', (e) => {
            e.preventDefault();
            loginCard.style.display = 'none';
            registerCard.style.display = 'none';
            forgotModal.style.display = 'block';
        });
    }

    if (cancelReset) {
        cancelReset.addEventListener('click', () => {
            forgotModal.style.display = 'none';
            loginCard.style.display = 'block';
        });
    }

    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const pass = document.getElementById('loginPassword').value;
            const res = loginUser(email, pass);
            if (res.success) {
                window.location.href = 'index.html';
            } else {
                alert(res.message);
            }
        });
    }

    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('regName').value;
            const email = document.getElementById('regEmail').value;
            const pass = document.getElementById('regPassword').value;
            const confirmPass = document.getElementById('regConfirmPassword').value;

            if (pass !== confirmPass) {
                alert('Passwords do not match.');
                return;
            }

            const res = registerUser(name, email, pass);
            if (res.success) {
                window.location.href = 'index.html';
            } else {
                alert(res.message);
            }
        });
    }

    // Forgot password form
    if (forgotForm) {
        forgotForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('resetEmail').value;
            const newPassword = document.getElementById('newPassword').value;
            
            const res = resetPassword(email, newPassword);
            if (res.success) {
                alert(res.message);
                forgotModal.style.display = 'none';
                loginCard.style.display = 'block';
                forgotForm.reset();
            } else {
                resetAlert.textContent = res.message;
                resetAlert.className = 'alert-message mt-4 alert alert-danger';
            }
        });
    }
}

function initNewsletter() {
    const forms = document.querySelectorAll('form[aria-label="Newsletter Subscription"]');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = form.querySelector('input[type="email"]');
            const email = emailInput.value.trim();

            if (!email.endsWith('@gmail.com')) {
                showToast('Please use a valid @gmail.com address for subscription.', 'error');
                return;
            }

            showToast('Email sent! You have successfully joined our newsletter.');
            emailInput.value = '';
        });
    });
}

// 6. Initialization
document.addEventListener('DOMContentLoaded', () => {
    initializeStore();
    checkExpiredAuctions();
    updateNavbarUser();
    initGlobalSearch();
    initNewsletter();
    
    // Shared UI
    const nav = document.getElementById('mainNav');
    if (nav) {
        window.addEventListener('scroll', () => {
            window.scrollY > 100 ? nav.classList.add('scrolled') : nav.classList.remove('scrolled');
        });
    }

    // Routing
    const path = window.location.pathname;
    if (path.includes('index.html') || path.endsWith('/')) loadHome();
    if (path.includes('category.html')) loadCategoryPage();
    if (path.includes('item.html')) loadItemDetail();
    if (path.includes('login.html')) loadAuth();
    if (path.includes('completed.html')) {
        const container = document.getElementById('completedContainer');
        const emptyState = document.getElementById('emptyArchive');
        const completed = getCompleted();
        
        if (container) {
            if (completed.length > 0) {
                container.innerHTML = completed.map(a => createGalleryItem(a, true)).join('');
                if (emptyState) emptyState.classList.add('d-none');
            } else {
                if (emptyState) emptyState.classList.remove('d-none');
                container.innerHTML = '';
            }
        }
    }

    // Global Loops
    setInterval(updateTimers, 1000);
    if (typeof AOS !== 'undefined') AOS.init({ duration: 1000, once: true });
});
