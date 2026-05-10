// ===== TOKOPAEDI - Main JavaScript =====

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

/**
 * Show toast notification
 */
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-purple-600';
  
  toast.className = `toast fixed top-4 right-4 z-[9999] ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 text-sm font-medium`;
  toast.innerHTML = `
    <span>${message}</span>
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/**
 * Format currency
 */
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}

// ==========================================
// CART MANAGEMENT (LocalStorage)
// ==========================================

const CART_KEY = 'tokopaedi_cart';

function getCart() {
  const cart = localStorage.getItem(CART_KEY);
  return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(product) {
  const cart = getCart();
  const existingIndex = cart.findIndex(item => item.id === product.id);
  
  if (existingIndex > -1) {
    cart[existingIndex].quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  saveCart(cart);
  showToast('Product added to cart!');
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  showToast('Product removed from cart', 'info');
}

function updateCartQuantity(productId, quantity) {
  const cart = getCart();
  const index = cart.findIndex(item => item.id === productId);
  
  if (index > -1) {
    if (quantity <= 0) {
      cart.splice(index, 1);
    } else {
      cart[index].quantity = quantity;
    }
    saveCart(cart);
  }
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getCartItemCount() {
  const cart = getCart();
  return cart.reduce((count, item) => count + item.quantity, 0);
}

function updateCartBadge() {
  const badges = document.querySelectorAll('.badge');
  const count = getCartItemCount();
  badges.forEach(badge => {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'block' : 'none';
  });
}

// ==========================================
// SEARCH FUNCTIONALITY
// ==========================================

function initSearch() {
  const searchInputs = document.querySelectorAll('input[placeholder="Search products..."]');
  
  searchInputs.forEach(input => {
    input.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        const query = this.value.trim().toLowerCase();
        if (query) {
          filterProducts(query);
        }
      }
    });

    input.addEventListener('input', function() {
      if (this.value === '') {
        showAllProducts();
      }
    });
  });
}

function filterProducts(query) {
  const productCards = document.querySelectorAll('.product-card');
  
  productCards.forEach(card => {
    const name = card.querySelector('h3')?.textContent.toLowerCase() || '';
    const category = card.querySelector('span.text-xs')?.textContent.toLowerCase() || '';
    
    if (name.includes(query) || category.includes(query)) {
      card.style.display = 'block';
      card.classList.add('animate-fade-in');
    } else {
      card.style.display = 'none';
    }
  });
}

function showAllProducts() {
  const productCards = document.querySelectorAll('.product-card');
  productCards.forEach(card => {
    card.style.display = 'block';
  });
}

// ==========================================
// MOBILE MENU
// ==========================================

function initMobileMenu() {
  // Add mobile menu toggle if needed in the future
}

// ==========================================
// SMOOTH SCROLL
// ==========================================

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      e.preventDefault();
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// ==========================================
// FORM VALIDATION
// ==========================================

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validatePassword(password) {
  return password.length >= 8;
}

function initFormValidation() {
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const inputs = this.querySelectorAll('input[required]');
      let isValid = true;
      
      inputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.classList.add('border-red-500');
          input.classList.remove('border-gray-200');
        } else {
          input.classList.remove('border-red-500');
          input.classList.add('border-gray-200');
        }
      });
      
      if (isValid) {
        showToast('Form submitted successfully!');
      } else {
        showToast('Please fill in all required fields', 'error');
      }
    });
  });
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.product-card, section > div').forEach(el => {
    observer.observe(el);
  });
}

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all features
  updateCartBadge();
  initSearch();
  initSmoothScroll();
  initScrollAnimations();
  initMobileMenu();
  
  console.log('Tokopaedi app initialized');
});
