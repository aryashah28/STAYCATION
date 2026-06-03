// Mobile Navigation Toggle
const menuIcon = document.getElementById('menu-icon');
const navLinks = document.getElementById('nav-links');
const navbar = document.getElementById('navbar');

menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = menuIcon.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        navbar.style.background = 'var(--white)';
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        if (window.scrollY <= 50) {
            navbar.style.background = 'transparent';
        }
    }
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuIcon.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
        if (navLinks.classList.contains('active')) {
            navbar.style.background = 'var(--white)';
        }
    }
});

// Event Tabs Logic
const tabs = document.querySelectorAll('.tab');
const tabContents = {
    weddings: `
        <p>Exchange your vows surrounded by breathtaking views. Our dedicated wedding planners will handle every detail, ensuring your day is nothing short of perfection.</p>
        <ul class="feature-list-light">
            <li>Customizable Venues (Indoor & Outdoor)</li>
            <li>Bespoke Catering Menus</li>
            <li>Expert Event Coordination</li>
        </ul>
    `,
    festive: `
        <p>Celebrate the festive seasons with joy and luxury. From grand gala dinners to specialized holiday activities, experience the magic of the holidays at Staycation.</p>
        <ul class="feature-list-light">
            <li>Themed Gala Dinners</li>
            <li>Live Entertainment & Fireworks</li>
            <li>Special Holiday Packages</li>
        </ul>
    `,
    corporate: `
        <p>Blend work with relaxation in our state-of-the-art corporate retreat venues. We offer comprehensive solutions for meetings, conferences, and team building.</p>
        <ul class="feature-list-light">
            <li>High-Tech Conference Rooms</li>
            <li>Team Building Excursions</li>
            <li>Customized Group Dining</li>
        </ul>
    `
};

const tabContentContainer = document.getElementById('weddings');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs
        tabs.forEach(t => t.classList.remove('active'));

        // Add active class to clicked tab
        tab.classList.add('active');

        // Update content
        const target = tab.getAttribute('data-target');
        tabContentContainer.innerHTML = tabContents[target];
    });
});

// Reveal Elements on Scroll
const revealElements = document.querySelectorAll('.slide-in-left, .slide-in-right, .card, .amenity-item, .experience-card');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = `fadeInUp 0.8s ease forwards`;
            observer.unobserve(entry.target);
        }
    });
};

const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    el.style.opacity = '0';
    revealObserver.observe(el);
});

// Form Submission Prevention (for demo purposes)
document.getElementById('booking-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const originalText = btn.innerText;
    btn.innerText = 'Inquiry Sent ✓';
    btn.style.backgroundColor = '#2c3e35';

    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.backgroundColor = '';
        e.target.reset();
    }, 3000);
});

// Room Modal Logic
const roomModal = document.getElementById('roomModal');
const closeModal = document.querySelector('.close-modal');

const roomData = {
    'standard': {
        title: 'Standard Room',
        desc: 'A comfortable and clean room with a simple elegant design, perfect for short stays. It features premium bedding and all essential modern amenities.',
        features: '<li><i class="fas fa-bed"></i> Queen Bed</li><li><i class="fas fa-users"></i> 2 Guests</li><li><i class="fas fa-tv"></i> Smart TV</li>',
        price: 'From ₹8000 / night',
        img: 'assets/room_interior.png',
        style: 'filter: grayscale(20%) sepia(10%);'
    },
    'deluxe': {
        title: 'Deluxe Room',
        desc: 'Spacious room featuring modern elegant design, a king-size bed, and large windows with a breathtaking natural view.',
        features: '<li><i class="fas fa-bed"></i> King Bed</li><li><i class="fas fa-users"></i> 2 Guests</li><li><i class="fas fa-wifi"></i> Free Wifi</li>',
        price: 'From ₹15,000 / night',
        img: 'assets/room_interior.png',
        style: ''
    },
    'suite': {
        title: 'Suite',
        desc: 'Elevate your stay with our expansive suite offering a separate living area, luxury bath amenities, and panoramic views.',
        features: '<li><i class="fas fa-bed"></i> King Bed + Sofa</li><li><i class="fas fa-users"></i> 4 Guests</li><li><i class="fas fa-bath"></i> Jacuzzi</li>',
        price: 'From ₹20,000 / night',
        img: 'assets/room_interior.png',
        style: 'filter: hue-rotate(15deg) brightness(0.9);'
    },
    'studio': {
        title: 'Studio Room',
        desc: 'Modern resort studio room interior with an open plan. Includes a fully equipped kitchenette, cozy seating area, and stylish premium decor.',
        features: '<li><i class="fas fa-bed"></i> King Bed</li><li><i class="fas fa-utensils"></i> Kitchenette</li><li><i class="fas fa-couch"></i> Lounge Area</li>',
        price: 'From ₹25,000 / night',
        img: 'assets/room_interior.png',
        style: 'filter: saturate(1.5) hue-rotate(-10deg);'
    },
    'connecting': {
        title: 'Connecting / Adjoining Room',
        desc: 'Two connecting hotel rooms offering spacious and family-friendly accommodation with privacy and convenience.',
        features: '<li><i class="fas fa-bed"></i> 2 King Beds</li><li><i class="fas fa-users"></i> 6 Guests</li><li><i class="fas fa-door-open"></i> Connecting Doors</li>',
        price: 'From ₹28,000 / night',
        img: 'assets/room_interior.png',
        style: 'filter: contrast(1.1) brightness(0.95);'
    },
    'single': {
        title: 'Single Occupancy Room',
        desc: 'A cozy single occupancy room designed for solo travelers. Features a comfortable single bed, a reading nook, and premium interior.',
        features: '<li><i class="fas fa-bed"></i> Single Bed</li><li><i class="fas fa-users"></i> 1 Guest</li><li><i class="fas fa-book"></i> Reading Nook</li>',
        price: 'From ₹10,000 / night',
        img: 'assets/room_interior.png',
        style: 'filter: sepia(30%) hue-rotate(40deg);'
    },
    'Premium Suite': {
        title: 'Premium Suite',
        desc: 'Luxurious hotel room withelegant decor, premium aesthetic, and ample space to share.',
        features: '<li><i class="fas fa-bed"></i> 2 Twin Beds</li><li><i class="fas fa-users"></i> 2 Guests</li><li><i class="fas fa-wind"></i> AC / Heating</li>',
        price: 'From ₹35,000 / night',
        img: 'assets/room_interior.png',
        style: 'filter: hue-rotate(-30deg);'
    },
    'Premium Deluxe Room': {
        title: 'Premium Deluxe Room',
        desc: 'Luxurious premium room featuring a large double bed and elegant ambient lighting.',
        features: '<li><i class="fas fa-bed"></i> Double Bed</li><li><i class="fas fa-users"></i> 2 Guests</li><li><i class="fas fa-wine-glass"></i> Mini Bar</li>',
        price: 'From ₹50,000 / night',
        img: 'assets/room_interior.png',
        style: 'filter: contrast(1.2) saturate(1.2);'
    }
};

document.querySelectorAll('.btn-view-room').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const type = btn.getAttribute('data-room');
        const data = roomData[type];

        document.getElementById('modal-img').src = data.img;
        document.getElementById('modal-img').style = data.style;
        document.getElementById('modal-title').innerText = data.title;
        document.getElementById('modal-desc').innerText = data.desc;
        document.getElementById('modal-features').innerHTML = data.features;
        document.getElementById('modal-price').innerText = data.price;

        roomModal.style.display = 'block';
    });
});

closeModal.addEventListener('click', () => {
    roomModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === roomModal) {
        roomModal.style.display = 'none';
    }
});

// Package Modal Logic
const packageModal = document.getElementById('packageModal');
const closePackageModal = document.querySelector('.close-package-modal');
const personCountSelect = document.getElementById('person-count');
let currentPackageId = '';

const packageData = {
    'tropical': {
        title: 'Tropical Escape Package',
        desc: 'Escape to a tropical paradise with our signature package. Enjoy serene views, relaxing spa treatments, and exquisite dining.',
        features: '<li>3 Nights Accommodation</li><li>Daily Breakfast & Dinner</li><li>60-minute Couples Massage</li><li>Airport Transfers</li>',
        basePricePerPerson: 450,
        img: 'assets/pool_day.png',
        style: ''
    },
    'adventure': {
        title: 'Nature & Adventure Package',
        desc: 'For the thrill-seekers and nature lovers. Explore the lush surroundings with our expert guides and return to luxury.',
        features: '<li>4 Nights Accommodation</li><li>Guided Hiking & Biking Tours</li><li>Daily Picnic Baskets</li><li>Sunset Cruise</li>',
        basePricePerPerson: 550,
        img: 'assets/nature_view.png',
        style: ''
    },
    'romantic': {
        title: 'Romantic Evening Getaway',
        desc: 'The perfect romantic escape. Celebrate love with private dining, premium champagne, and ultimate privacy.',
        features: '<li>2 Nights Accommodation</li><li>Private Candlelit Dinner</li><li>Premium Champagne on Arrival</li><li>Late Checkout</li>',
        basePricePerPerson: 600,
        img: 'assets/pool_night.png',
        style: ''
    }
};

function updatePackagePrice() {
    if (!currentPackageId) return;
    const data = packageData[currentPackageId];
    const persons = parseInt(personCountSelect.value);
    const total = data.basePricePerPerson * persons;
    document.getElementById('pkg-modal-price').innerText = '$' + total + ' Total';
}

document.querySelectorAll('.btn-view-package').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        currentPackageId = btn.getAttribute('data-package');
        const data = packageData[currentPackageId];

        document.getElementById('pkg-modal-img').src = data.img;
        document.getElementById('pkg-modal-img').style = data.style;
        document.getElementById('pkg-modal-title').innerText = data.title;
        document.getElementById('pkg-modal-desc').innerText = data.desc;
        document.getElementById('pkg-features').innerHTML = data.features;

        // Reset to default (2 persons) or trigger update
        personCountSelect.value = "2";
        updatePackagePrice();

        packageModal.style.display = 'block';
    });
});

personCountSelect.addEventListener('change', updatePackagePrice);

closePackageModal.addEventListener('click', () => {
    packageModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === packageModal) {
        packageModal.style.display = 'none';
    }
});
