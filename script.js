// Global variables
let isAdminLoggedIn = false;
let galleryImages = JSON.parse(localStorage.getItem('galleryImages')) || [];

// Initialize with demo content if no images exist
function initializeDemoContent() {
    if (galleryImages.length === 0) {
        galleryImages = [
            {
                id: 'demo1',
                beforeSrc: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZWNlZmYxIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzY2NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkJlZm9yZTwvdGV4dD48L3N2Zz4=',
                afterSrc: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZWNlZmYxIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzY2NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkFmdGVyPC90ZXh0Pjwvc3ZnPg==',
                description: 'AC Unit - Before and After Cleaning',
                uploadDate: new Date().toLocaleDateString()
            },
            {
                id: 'demo2',
                beforeSrc: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZWNlZmYxIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzY2NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkJlZm9yZTwvdGV4dD48L3N2Zz4=',
                afterSrc: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZWNlZmYxIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzY2NiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkFmdGVyPC90ZXh0Pjwvc3ZnPg==',
                description: 'Washing Machine - Drum Replacement',
                uploadDate: new Date().toLocaleDateString()
            }
        ];
        localStorage.setItem('galleryImages', JSON.stringify(galleryImages));
    }
}

// DOM elements
const adminBtn = document.getElementById('adminBtn');
const adminModal = document.getElementById('adminModal');
const closeModal = document.getElementById('closeModal');
const contactForm = document.getElementById('contactForm');
const getLocationBtn = document.getElementById('getLocationBtn');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeDemoContent();
    loadGallery();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    adminBtn.addEventListener('click', (e) => {
        e.preventDefault();
        adminModal.style.display = 'block';
    });

    closeModal.addEventListener('click', () => {
        adminModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === adminModal) {
            adminModal.style.display = 'none';
        }
    });

    const adminLoginBtn = document.getElementById('adminLoginBtn');
    if (adminLoginBtn) {
        adminLoginBtn.addEventListener('click', adminLogin);
    }

    const uploadImagesBtn = document.getElementById('uploadImagesBtn');
    if (uploadImagesBtn) {
        uploadImagesBtn.addEventListener('click', uploadImagePair);
    }

    const adminLogoutBtn = document.getElementById('adminLogoutBtn');
    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener('click', adminLogout);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    if (getLocationBtn) {
        getLocationBtn.addEventListener('click', getUserLocation);
    }

    document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
}

// Admin login
function adminLogin() {
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;

    if (username === 'sugumar' && password === 'nithya') {
        isAdminLoggedIn = true;
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('adminPanel').style.display = 'block';
        loadAdminGallery();
        alert('Login successful!');
    } else {
        alert('Invalid credentials!');
    }
}

// Admin logout
function adminLogout() {
    isAdminLoggedIn = false;
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('adminPanel').style.display = 'none';
    document.getElementById('adminUsername').value = '';
    document.getElementById('adminPassword').value = '';
    adminModal.style.display = 'none';
}

// Read file as a promise
function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// Upload a pair of "before" and "after" images
async function uploadImagePair() {
    const beforeInput = document.getElementById('imageUploadBefore');
    const afterInput = document.getElementById('imageUploadAfter');
    const description = document.getElementById('imageDescription').value;

    if (!beforeInput.files[0] || !afterInput.files[0]) {
        alert('Please select both a "Before" and an "After" image.');
        return;
    }

    if (!description.trim()) {
        alert('Please add a description for the image pair.');
        return;
    }

    try {
        const [beforeSrc, afterSrc] = await Promise.all([
            readFileAsDataURL(beforeInput.files[0]),
            readFileAsDataURL(afterInput.files[0])
        ]);

        const imageData = {
            id: Date.now() + Math.random(),
            beforeSrc,
            afterSrc,
            description,
            uploadDate: new Date().toLocaleDateString()
        };

        galleryImages.unshift(imageData); // Add to the beginning
        localStorage.setItem('galleryImages', JSON.stringify(galleryImages));
        
        loadGallery();
        loadAdminGallery();

        // Clear form
        beforeInput.value = '';
        afterInput.value = '';
        document.getElementById('imageDescription').value = '';
        alert('Image pair uploaded successfully!');

    } catch (error) {
        alert('There was an error reading the files.');
        console.error(error);
    }
}

// Load gallery for public view
function loadGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    galleryGrid.innerHTML = '';

    if (galleryImages.length === 0) {
        galleryGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; color: #666;">No images available yet. Check back soon!</p>';
        return;
    }

    galleryImages.forEach(image => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        
        const imagePairContainer = document.createElement('div');
        imagePairContainer.className = 'gallery-image-pair';

        const beforeImg = document.createElement('img');
        beforeImg.src = image.beforeSrc;
        beforeImg.alt = `Before: ${image.description}`;
        
        const afterImg = document.createElement('img');
        afterImg.src = image.afterSrc;
        afterImg.alt = `After: ${image.description}`;

        imagePairContainer.appendChild(beforeImg);
        imagePairContainer.appendChild(afterImg);
        
        imagePairContainer.addEventListener('click', () => openImageModal(image.beforeSrc, image.afterSrc, image.description));

        const content = document.createElement('div');
        content.className = 'gallery-item-content';
        
        const title = document.createElement('h3');
        title.textContent = image.description;
        
        const date = document.createElement('p');
        date.textContent = `Date: ${image.uploadDate}`;
        
        content.appendChild(title);
        content.appendChild(date);
        galleryItem.appendChild(imagePairContainer);
        galleryItem.appendChild(content);
        galleryGrid.appendChild(galleryItem);
    });
}

// Load gallery for admin view
function loadAdminGallery() {
    const adminGallery = document.getElementById('adminGallery');
    adminGallery.innerHTML = '';

    if (galleryImages.length === 0) {
        adminGallery.innerHTML = '<p>No images uploaded yet.</p>';
        return;
    }

    galleryImages.forEach(image => {
        const adminItem = document.createElement('div');
        adminItem.className = 'admin-gallery-item';
        
        const beforeImg = document.createElement('img');
        beforeImg.src = image.beforeSrc;
        
        const afterImg = document.createElement('img');
        afterImg.src = image.afterSrc;

        const textDiv = document.createElement('div');
        textDiv.innerHTML = `<strong>${image.description}</strong><br><small>Uploaded: ${image.uploadDate}</small>`;
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = () => deleteImage(image.id);
        
        adminItem.appendChild(beforeImg);
        adminItem.appendChild(afterImg);
        adminItem.appendChild(textDiv);
        adminItem.appendChild(deleteBtn);
        adminGallery.appendChild(adminItem);
    });
}

// Delete image function
function deleteImage(imageId) {
    if (confirm('Are you sure you want to delete this image pair?')) {
        galleryImages = galleryImages.filter(img => img.id !== imageId);
        localStorage.setItem('galleryImages', JSON.stringify(galleryImages));
        loadGallery();
        loadAdminGallery();
        alert('Image pair deleted successfully!');
    }
}

// Open image modal for viewing large images
function openImageModal(beforeSrc, afterSrc, description) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    modalContent.style.maxWidth = '90vw';
    modalContent.style.width = '1200px';

    const closeBtn = document.createElement('span');
    closeBtn.className = 'close';
    closeBtn.innerHTML = '&times;';
    closeBtn.onclick = () => modal.remove();
    
    const title = document.createElement('h3');
    title.textContent = description;
    title.style.textAlign = 'center';
    title.style.marginBottom = '1rem';

    const imageContainer = document.createElement('div');
    imageContainer.style.display = 'flex';
    imageContainer.style.gap = '1rem';
    imageContainer.style.justifyContent = 'center';

    const beforeDiv = document.createElement('div');
    beforeDiv.innerHTML = '<h4>Before</h4>';
    const beforeImg = document.createElement('img');
    beforeImg.src = beforeSrc;
    beforeImg.style.width = '100%';
    beforeImg.style.borderRadius = '5px';
    beforeDiv.appendChild(beforeImg);

    const afterDiv = document.createElement('div');
    afterDiv.innerHTML = '<h4>After</h4>';
    const afterImg = document.createElement('img');
    afterImg.src = afterSrc;
    afterImg.style.width = '100%';
    afterImg.style.borderRadius = '5px';
    afterDiv.appendChild(afterImg);

    imageContainer.appendChild(beforeDiv);
    imageContainer.appendChild(afterDiv);
    
    modalContent.appendChild(closeBtn);
    modalContent.appendChild(title);
    modalContent.appendChild(imageContainer);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Geolocation function
function getUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            const locationLink = `https://www.google.com/maps?q=${lat},${lon}`;
            
            const problemTextarea = document.getElementById('problemDescription');
            const currentValue = problemTextarea.value;
            problemTextarea.value = currentValue ? `${currentValue}
My Location: ${locationLink}` : `My Location: ${locationLink}`;
            
            alert('Location link added to your message!');
        }, () => {
            alert('Sorry, unable to retrieve your location. Please type your address manually.');
        });
    } else {
        alert('Geolocation is not supported by this browser.');
    }
}

// Handle form submission to Formspree
async function handleFormSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    
    try {
        const response = await fetch(form.action, {
            method: form.method,
            body: data,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            alert('Thank you for your message! We will get back to you soon.');
            form.reset();
        } else {
            const responseData = await response.json();
            alert(responseData.errors ? responseData.errors.map(e => e.message).join(', ') : 'Oops! There was a problem.');
        }
    } catch (error) {
        alert('Oops! There was a problem submitting your form.');
    }
}

// WhatsApp integration
function openWhatsApp() {
    const message = "Hi Sugumar! I need appliance repair service. Please contact me.";
    const whatsappUrl = `https://wa.me/919841122806?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Add WhatsApp click handler to phone numbers
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('a[href="tel:9841122806"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Would you like to call or message on WhatsApp?')) {
                openWhatsApp();
            } else {
                window.location.href = 'tel:9841122806';
            }
        });
    });
});
