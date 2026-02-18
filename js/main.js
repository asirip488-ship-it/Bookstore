const defaultAbout = "PILA BOOK STORE is your premier destination for high-quality digital literature. We believe in the power of stories to transcend borders and inspire minds.";
const defaultCategories = ["Comic", "Fiction", "Tech", "Business", "Mystery"];
const defaultBooks = [
    {
        id: 1,
        title: "The Neon Syndicate",
        author: "Alex Rivers",
        category: "Comic",
        price: 9.99,
        image: "https://images.unsplash.com/photo-1614850523296-e8c041de4398?auto=format&fit=crop&w=800&q=80",
        description: "A cyberpunk comic adventure where neon lights hide dark secrets.",
        sample: "Chapter 1: The streets of Neo-Tokyo were slick with rain. Kael adjusted his visor..."
    },
    {
        id: 2,
        title: "Quantum Logic",
        author: "Dr. Sarah Chen",
        category: "Tech",
        price: 24.50,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
        description: "Mastering the future of computing today.",
        sample: "Introduction: Quantum computing represents a paradigm shift..."
    },
    {
        id: 3,
        title: "Shadow of the Dragon",
        author: "Lia Thorne",
        category: "Fiction",
        price: 15.00,
        image: "https://images.unsplash.com/photo-1532012197367-2836f9db2a8a?auto=format&fit=crop&w=800&q=80",
        description: "An epic fantasy journey through the forbidden realms.",
        sample: "The dragon's breath scorched the valley..."
    },
    {
        id: 4,
        title: "Mastering Scale",
        author: "Marcus Aurelius II",
        category: "Business",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        description: "How to grow your startup into a global empire.",
        sample: "Growth is not just about numbers..."
    },
    {
        id: 5,
        title: "Midnight Mystery",
        author: "Clyde Black",
        category: "Mystery",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=800&q=80",
        description: "A detective story that keeps you guessing until the last page.",
        sample: "The clock struck twelve. A single gunshot echoed..."
    },
    {
        id: 6,
        title: "Digital Art Mastery",
        author: "Elena Vance",
        category: "Tech",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1547891269-045ad3349697?auto=format&fit=crop&w=800&q=80",
        description: "Techniques for the modern digital illustrator.",
        sample: "Brushes are your tools, but light is your language..."
    }
];

let books = [];
let categories = [];
let aboutContent = "";

// Firebase Sync Functions
async function initFirebaseData() {
    try {
        // Fetch About
        const aboutDoc = await db.collection("config").doc("about").get();
        if (aboutDoc.exists) {
            aboutContent = aboutDoc.data().text;
        } else {
            await db.collection("config").doc("about").set({ text: defaultAbout });
            aboutContent = defaultAbout;
        }

        // Fetch Categories
        const catDocs = await db.collection("categories").get();
        if (!catDocs.empty) {
            categories = catDocs.docs.map(doc => doc.id);
        } else {
            for (let cat of defaultCategories) {
                await db.collection("categories").doc(cat).set({});
            }
            categories = defaultCategories;
        }

        // Fetch Books
        const bookDocs = await db.collection("books").get();
        if (!bookDocs.empty) {
            books = bookDocs.docs.map(doc => ({ firebaseId: doc.id, ...doc.data() }));
        } else {
            for (let book of defaultBooks) {
                await db.collection("books").add(book);
            }
            books = defaultBooks;
        }
    } catch (error) {
        console.error("Firebase Init Error:", error);
        // Fallback to local data if firebase fails (e.g. not configured)
        books = defaultBooks;
        categories = defaultCategories;
        aboutContent = defaultAbout;
    }
}

// Cart functionality
let cart = JSON.parse(localStorage.getItem('pila_cart')) || [];

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.innerText = cart.length;
    }
}

function addToCart(bookId) {
    const book = books.find(b => b.id === bookId);
    if (book) {
        cart.push(book);
        localStorage.setItem('pila_cart', JSON.stringify(cart));
        updateCartCount();
        alert(`${book.title} added to cart!`);
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('pila_cart', JSON.stringify(cart));
    updateCartCount();
    if (typeof renderCart === 'function') renderCart();
}

// Rendering Logic
function renderBooks(booksToRender, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';
    booksToRender.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card reveal';
        card.innerHTML = `
            <img src="${book.image}" alt="${book.title}" class="book-image" onerror="this.src='https://via.placeholder.com/300x400?text=Book+Cover'">
            <div class="book-info">
                <h3>${book.title}</h3>
                <p class="author">By ${book.author}</p>
                <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 1rem;">${book.description.substring(0, 80)}...</p>
                <div class="book-footer">
                    <span class="price">$${book.price.toFixed(2)}</span>
                    <button onclick="addToCart(${book.id})" class="btn-primary" style="padding: 0.5rem 1rem; font-size: 0.8rem;">Add to Cart</button>
                </div>
                <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
                    <button onclick="viewDetails(${book.id})" class="btn-primary" style="background: var(--glass); display: flex-grow; border: 1px solid var(--glass-border); padding: 0.5rem 1rem; font-size: 0.8rem; flex:1">Details</button>
                    <button onclick="readSample(${book.id})" class="btn-primary" style="background: rgba(0,210,255,0.1); border: 1px solid var(--secondary); color: var(--secondary); padding: 0.5rem 1rem; font-size: 0.8rem; flex:1">Sample</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Modal Logic
function readSample(bookId) {
    const book = books.find(b => b.id === bookId);
    if (book) {
        const modal = document.getElementById('sample-modal');
        const textContainer = document.getElementById('sample-text');
        textContainer.innerHTML = `<h2>Sample: ${book.title}</h2><hr style="margin: 1rem 0"><p>${book.sample}</p>`;
        modal.style.display = 'flex';
    }
}

function viewDetails(bookId) {
    window.location.href = `book-details.html?id=${bookId}`;
}

// Handle Modal Close
document.addEventListener('click', (e) => {
    const modal = document.getElementById('sample-modal');
    if (e.target.className === 'close-modal' || e.target === modal) {
        if (modal) modal.style.display = 'none';
    }
});
// Logout function
async function logoutUser() {
    await auth.signOut();
    localStorage.removeItem('pila_user');
    window.location.href = 'index.html';
}

// Initial renders
document.addEventListener('DOMContentLoaded', async () => {
    // Wait for Firebase data to load
    await initFirebaseData();

    updateCartCount();

    // User Session in nav - Fresh check
    console.log("Current Session:", localStorage.getItem('pila_user'));
    const userSession = JSON.parse(localStorage.getItem('pila_user'));
    const loginLink = document.getElementById('login-nav-link') || document.querySelector('a[href="login.html"]');

    if (userSession && userSession.role === 'admin') {
        const adminLink = document.getElementById('admin-link');
        if (adminLink) adminLink.style.display = 'block';
    }

    if (loginLink && userSession) {
        const emailPrefix = userSession.email.split('@')[0];
        const userName = emailPrefix.charAt(0).toUpperCase() + emailPrefix.slice(1);

        loginLink.innerHTML = `<i class="fas fa-user-circle"></i> Hi, ${userName}`;
        loginLink.href = "#";
        loginLink.classList.remove('btn-primary');
        loginLink.style.cssText = `
            background: var(--glass);
            border: 1px solid var(--glass-border);
            padding: 0.5rem 1.2rem;
            border-radius: 50px;
            color: white;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 0.9rem;
        `;

        // Add My Downloads and logout option
        if (!document.getElementById('logout-nav-item')) {
            const navLinks = document.querySelector('.nav-links');

            // Downloads link
            const downloadsLi = document.createElement('li');
            downloadsLi.id = 'downloads-nav-item';
            downloadsLi.innerHTML = `<a href="downloads.html"><i class="fas fa-book-reader"></i> My Library</a>`;
            navLinks.appendChild(downloadsLi);

            // Logout link
            const logoutLi = document.createElement('li');
            logoutLi.id = 'logout-nav-item';
            logoutLi.innerHTML = `<a href="#" onclick="logoutUser()" style="color: #ff4d4d; font-size: 0.8rem; font-weight:700; opacity: 0.8; margin-left: 0.5rem;">[ Logout ]</a>`;
            navLinks.appendChild(logoutLi);
        }
    }

    if (document.getElementById('featured-books')) {
        renderBooks(books.slice(0, 4), 'featured-books');
    }

    // Display About Content
    const aboutDisplay = document.getElementById('about-display');
    if (aboutDisplay) {
        aboutDisplay.innerText = aboutContent;
    }

    // Dynamic Categories in nav
    const navDropdown = document.querySelector('.dropdown-content');
    if (navDropdown) {
        navDropdown.innerHTML = categories.map(cat => `<a href="store.html?category=${cat}">${cat} Books</a>`).join('');
    }

    // Scroll Background logic
    const bg = document.getElementById('bg-animation');
    const bgImages = [
        'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1920&q=80', // Library
        'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1920&q=80', // Bookshelf
        'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1920&q=80', // Study
        'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1920&q=80'  // Reading
    ];

    let currentBg = 0;

    // Create background layers for smooth transition
    if (bg) {
        bg.style.backgroundImage = `linear-gradient(rgba(10, 11, 16, 0.8), rgba(10, 11, 16, 0.8)), url(${bgImages[0]})`;
        bg.style.backgroundSize = 'cover';
        bg.style.backgroundPosition = 'center';
        bg.style.transition = 'background-image 1.5s ease-in-out';

        window.addEventListener('scroll', () => {
            const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight || 1);
            const index = Math.min(Math.floor(scrollPercent * bgImages.length), bgImages.length - 1);

            if (index !== currentBg) {
                currentBg = index;
                bg.style.backgroundImage = `linear-gradient(rgba(10, 11, 16, 0.8), rgba(10, 11, 16, 0.8)), url(${bgImages[currentBg]})`;
            }
        });
    }
});
