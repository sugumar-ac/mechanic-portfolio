// --- GLOBAL VARIABLES ---
let galleryImages = [];
let currentImageIndex = 0;

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', function() {
    initializeGallery();
    setupEventListeners();
    setupScrollAnimations();
    setupScrollSpy();
    setupBackToTopButton();
});

// --- SETUP FUNCTIONS ---

function initializeGallery() {
    try {
        const storedImages = localStorage.getItem('galleryImages');
        if (storedImages && storedImages.length > 10) {
            galleryImages = JSON.parse(storedImages);
        } else {
            throw new Error('No valid images in storage, load demo content.');
        }
    } catch (e) {
        galleryImages = [
            {
                id: 'demo1',
                beforeSrc: 'https://images.unsplash.com/photo-1581092916378-2ED6da41a52b?w=400&h=300&fit=crop',
                afterSrc: 'https://images.unsplash.com/photo-1581094486322-83c2c023c3aa?w=400&h=300&fit=crop',
                description: 'AC Unit - Before and After Cleaning',
                uploadDate: new Date().toLocaleDateString()
            },
            {
                id: 'demo2',
                beforeSrc: 'https://images.unsplash.com/photo-1601987077677-5346c1d84c63?w=400&h=300&fit=crop',
                afterSrc: 'https://images.unsplash.com/photo-1582732325430-824f8536de1b?w=400&h=300&fit=crop',
                description: 'Washing Machine - Drum Replacement',
                uploadDate: new Date().toLocaleDateString()
            }
        ];
        localStorage.setItem('galleryImages', JSON.stringify(galleryImages));
    }
    loadGallery();
}

function setupEventListeners() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    hamburger.addEventListener('click', () => navMenu.classList.toggle('active'));
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => navMenu.classList.remove('active'));
    });

    document.getElementById('adminBtn').addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('adminModal').style.display = 'block';
    });
    document.getElementById('closeModal').addEventListener('click', () => {
        document.getElementById('adminModal').style.display = 'none';
    });

    document.getElementById('adminLoginBtn').addEventListener('click', adminLogin);
    document.getElementById('uploadImagesBtn').addEventListener('click', uploadImagePair);
    document.getElementById('adminLogoutBtn').addEventListener('click', adminLogout);
    document.getElementById('contactForm').addEventListener('submit', handleFormSubmit);
    document.getElementById('getLocationBtn').addEventListener('click', getUserLocation);

    document.getElementById('imageUploadBefore').addEventListener('change', (e) => previewImage(e.target, 'previewBefore'));
    document.getElementById('imageUploadAfter').addEventListener('change', (e) => previewImage(e.target, 'previewAfter'));
}

function setupScrollAnimations() {
    const animatedItems = document.querySelectorAll('.animated-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    animatedItems.forEach(item => observer.observe(item));
}

function setupScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 70) current = section.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) link.classList.add('active');
        });
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    });
}

function setupBackToTopButton() {
    const backToTopBtn = document.getElementById('backToTopBtn');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// --- GALLERY & ADMIN FUNCTIONS ---

function loadGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;
    galleryGrid.innerHTML = '';
    galleryImages.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item animated-item';
        item.innerHTML = `
            <div class="gallery-image-pair">
                <img src="${image.beforeSrc}" alt="Before: ${image.description}">
                <img src="${image.afterSrc}" alt="After: ${image.description}">
            </div>
            <div class="gallery-item-content"><h3>${image.description}</h3></div>
        `;
        item.addEventListener('click', () => openImageModal(index));
        galleryGrid.appendChild(item);
    });
}

function loadAdminGallery() {
    const adminGallery = document.getElementById('adminGallery');
    if (!adminGallery) return;
    adminGallery.innerHTML = '';
    galleryImages.forEach(image => {
        const item = document.createElement('div');
        item.className = 'admin-gallery-item';
        item.innerHTML = `
            <div class="preview-images">
                <img src="${image.beforeSrc}" alt="Before preview">
                <img src="${image.afterSrc}" alt="After preview">
            </div>
            <div class="details">
                <strong>${image.description}</strong>
                <small>Uploaded: ${image.uploadDate}</small>
            </div>
        `;
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn btn-danger';
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = () => deleteImage(image.id);
        item.appendChild(deleteBtn);
        adminGallery.appendChild(item);
    });
}

async function uploadImagePair() {
    const beforeInput = document.getElementById('imageUploadBefore');
    const afterInput = document.getElementById('imageUploadAfter');
    const descriptionInput = document.getElementById('imageDescription');
    const uploadBtn = document.getElementById('uploadImagesBtn');
    const feedbackDiv = document.getElementById('uploadFeedback');

    if (!beforeInput.files[0] || !afterInput.files[0] || !descriptionInput.value.trim()) {
        return alert('Please select both images and provide a description.');
    }

    uploadBtn.disabled = true;
    feedbackDiv.textContent = 'Uploading...';

    try {
        const [beforeSrc, afterSrc] = await Promise.all([readFileAsDataURL(beforeInput.files[0]), readFileAsDataURL(afterInput.files[0])]);
        const imageData = { id: Date.now(), beforeSrc, afterSrc, description: descriptionInput.value, uploadDate: new Date().toLocaleDateString() };
        galleryImages.unshift(imageData);
        localStorage.setItem('galleryImages', JSON.stringify(galleryImages));
        loadGallery();
        loadAdminGallery();
        setupScrollAnimations(); // Re-run animations setup for new items

        beforeInput.value = '';
        afterInput.value = '';
        descriptionInput.value = '';
        document.getElementById('previewBefore').innerHTML = '';
        document.getElementById('previewAfter').innerHTML = '';

        feedbackDiv.textContent = 'Upload successful!';
        setTimeout(() => feedbackDiv.textContent = '', 3000);

    } catch (error) {
        feedbackDiv.textContent = 'Error reading files.';
        console.error('Upload error:', error);
    } finally {
        uploadBtn.disabled = false;
    }
}

function deleteImage(imageId) {
    if (confirm('Are you sure you want to delete this image pair?')) {
        galleryImages = galleryImages.filter(img => img.id !== imageId);
        localStorage.setItem('galleryImages', JSON.stringify(galleryImages));
        loadGallery();
        loadAdminGallery();
    }
}

function openImageModal(index) {
    currentImageIndex = index;
    let modal = document.getElementById('gallery-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.className = 'modal';
        modal.id = 'gallery-modal';
        document.body.appendChild(modal);
    }
    renderModalContent();
    modal.style.display = 'block';
    modal.onclick = (e) => { if(e.target === modal) modal.remove(); };
}

function renderModalContent() {
    const image = galleryImages[currentImageIndex];
    const modal = document.getElementById('gallery-modal');
    modal.innerHTML = `
        <div class="modal-content image-modal">
            <span class="close">&times;</span>
            <div class="modal-navigation">
                <button class="modal-nav-btn" id="prev-btn">&lt;</button>
                <button class="modal-nav-btn" id="next-btn">&gt;</button>
            </div>
            <h3 style="text-align: center; margin-bottom: 1rem;">${image.description}</h3>
            <div style="display: flex; gap: 1rem; justify-content: center;">
                <div><h4>Before</h4><img src="${image.beforeSrc}" style="width:100%; border-radius:5px;"></div>
                <div><h4>After</h4><img src="${image.afterSrc}" style="width:100%; border-radius:5px;"></div>
            </div>
        </div>
    `;
    modal.querySelector('.close').onclick = () => modal.remove();
    document.getElementById('prev-btn').onclick = () => navigateModal(-1);
    document.getElementById('next-btn').onclick = () => navigateModal(1);
}

function navigateModal(direction) {
    currentImageIndex += direction;
    if (currentImageIndex < 0) currentImageIndex = galleryImages.length - 1;
    if (currentImageIndex >= galleryImages.length) currentImageIndex = 0;
    renderModalContent();
}

// --- UTILITY & FORM FUNCTIONS ---

function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function previewImage(input, previewId) {
    const previewDiv = document.getElementById(previewId);
    previewDiv.innerHTML = '';
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = document.createElement('img');
            img.src = e.target.result;
            previewDiv.appendChild(img);
        };
        reader.readAsDataURL(input.files[0]);
    }
}

function adminLogin() {
    if (document.getElementById('adminUsername').value === 'sugumar' && document.getElementById('adminPassword').value === 'nithya') {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('adminPanel').style.display = 'block';
        loadAdminGallery();
    } else { alert('Invalid credentials!'); }
}

function adminLogout() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('adminPanel').style.display = 'none';
    document.getElementById('adminModal').style.display = 'none';
}

async function handleFormSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');
    const formFeedback = document.getElementById('formFeedback');

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    formFeedback.textContent = ''; // Clear previous messages
    formFeedback.classList.remove('form-success-message', 'form-error-message');

    try {
        const response = await fetch(form.action, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } });
        if (response.ok) {
            formFeedback.textContent = 'Thank you for your message! We will get back to you soon.';
            formFeedback.classList.add('form-success-message');
            form.reset();
        } else {
            const responseData = await response.json();
            formFeedback.textContent = responseData.errors ? responseData.errors.map(e => e.message).join(', ') : 'Oops! There was a problem submitting your form.';
            formFeedback.classList.add('form-error-message');
        }
    } catch (error) {
        formFeedback.textContent = 'Oops! There was a problem submitting your form.';
        formFeedback.classList.add('form-error-message');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
        formFeedback.classList.add('show');
    }
}

function getUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(pos => {
            const problemTextarea = document.querySelector('textarea[name="problem"]');
            const addressTextarea = document.querySelector('textarea[name="address"]');
            const locationLink = `https://www.google.com/maps?q=${pos.coords.latitude},${pos.coords.longitude}`;

            if(problemTextarea) {
                problemTextarea.value += `\n\nMy Location: ${locationLink}`;
            } else if (addressTextarea) {
                addressTextarea.value += `\n\n${locationLink}`;
            }
            alert('Location link added to your message!');
        }, () => alert('Unable to retrieve your location.'));
    } else {
        alert('Geolocation is not supported by this browser.');
    }
}
