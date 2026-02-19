// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');

if (mobileMenuBtn && mainNav) {
  mobileMenuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('active');
    mobileMenuBtn.innerHTML = mainNav.classList.contains('active')
    ? '<i class="fas fa-times"></i>': '<i class="fas fa-bars"></i>';
  });

  // Close mobile menu when clicking on a link
  document.querySelectorAll('#mainNav a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('active');
      if (mobileMenuBtn) {
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });
  });
}

// Set active nav link based on current page
document.addEventListener('DOMContentLoaded', () => {
  // Get current page URL
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  // Update active nav link
  document.querySelectorAll('nav a').forEach(link => {
    const linkPage = link.getAttribute('href').split('/').pop();
    if (linkPage === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Form submission handling
  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Get form data
      const formData = new FormData(this);
      const data = Object.fromEntries(formData);

      // In a real application, you would send the form data to a server here
      // For this example, we'll just show a success message
      alert('Votre demande a été envoyée avec succès! Nous vous contacterons dans les plus brefs délais.\n\nVous pouvez également nous appeler directement:\nMoov Togo: +228 98 84 40 40\nYas Togo: +228 91 30 40 61');

      // Reset form
      this.reset();
    });
  }

  // Map initialization for zones page
  if (document.getElementById('map')) {
    initMap();
  }
});

// Initialize map for zones page
function initMap() {
  // This is a simplified map initialization
  // In a real application, you would use Google Maps API or similar
  const mapContainer = document.getElementById('map');
  if (mapContainer) {
    // Create a simple representation of delivery zones
    mapContainer.innerHTML = `
    <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; text-align: center;">
    <h3>Carte des zones de livraison</h3>
    <div style="margin: 20px 0; position: relative;">
    <div style="width: 100%; height: 300px; background-color: #e0e0e0; border-radius: 4px; display: flex; justify-content: center; align-items: center;">
    <div style="text-align: center;">
    <i class="fas fa-map-marked-alt" style="font-size: 3rem; color: var(--secondary); margin-bottom: 10px;"></i>
    <p>Nous desservons toute la région de Lomé et ses environs</p>
    </div>
    </div>
    <div style="position: absolute; top: 50px; left: 100px; background-color: var(--secondary); color: white; padding: 5px 10px; border-radius: 4px; font-weight: bold;">
    Zone Principale
    </div>
    <div style="position: absolute; top: 150px; right: 100px; background-color: var(--accent); color: white; padding: 5px 10px; border-radius: 4px; font-weight: bold;">
    Zone Secondaire
    </div>
    </div>
    <p>Nous livrons dans toutes les zones indiquées. Contactez-nous pour vérifier la disponibilité dans votre zone spécifique.</p>
    </div>
    `;
  }
};