(() => {
  'use strict'

  // Form validation
  const forms = document.querySelectorAll('.needs-validation')

  Array.from(forms).forEach(form => {
    // Live validation on input/change
    form.querySelectorAll('input, textarea, select').forEach(el => {
      const handler = () => {
        // Trigger validation state for this control
        if (el.checkValidity()) {
          el.classList.add('is-valid')
          el.classList.remove('is-invalid')
        } else {
          // Allow empty optional fields to remain neutral (e.g., image url)
          const isOptional = !el.hasAttribute('required') && el.value === ''
          if (isOptional) {
            el.classList.remove('is-valid')
            el.classList.remove('is-invalid')
          } else {
            el.classList.add('is-invalid')
            el.classList.remove('is-valid')
          }
        }
      }
      el.addEventListener('input', handler)
      el.addEventListener('change', handler)
    })

    // Prevent submission if invalid and show feedback
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })

  // Search and Filter functionality
  const searchInput = document.getElementById('searchInput')
  const countryFilter = document.getElementById('countryFilter')
  const priceFilter = document.getElementById('priceFilter')
  const sortBy = document.getElementById('sortBy')
  const clearFilters = document.getElementById('clearFilters')
  const resetSearch = document.getElementById('resetSearch')
  const listingsContainer = document.getElementById('listingsContainer')
  const noResults = document.getElementById('noResults')
  const resultsCount = document.getElementById('resultsCount')

  if (searchInput && listingsContainer) {
    let allListings = Array.from(document.querySelectorAll('.listing-item'))
    let filteredListings = [...allListings]

    // Search functionality
    function performSearch() {
      const searchTerm = searchInput.value.toLowerCase().trim()
      const selectedCountry = countryFilter.value
      const selectedPrice = priceFilter.value

      filteredListings = allListings.filter(listing => {
        const title = listing.dataset.title
        const location = listing.dataset.location
        const country = listing.dataset.country
        const price = parseInt(listing.dataset.price)

        // Text search
        const matchesSearch = !searchTerm || 
          title.includes(searchTerm) || 
          location.includes(searchTerm) || 
          country.toLowerCase().includes(searchTerm)

        // Country filter
        const matchesCountry = !selectedCountry || country === selectedCountry

        // Price filter
        let matchesPrice = true
        if (selectedPrice) {
          if (selectedPrice === '0-1000') {
            matchesPrice = price < 1000
          } else if (selectedPrice === '1000-2000') {
            matchesPrice = price >= 1000 && price < 2000
          } else if (selectedPrice === '2000-3000') {
            matchesPrice = price >= 2000 && price < 3000
          } else if (selectedPrice === '3000-5000') {
            matchesPrice = price >= 3000 && price < 5000
          } else if (selectedPrice === '5000+') {
            matchesPrice = price >= 5000
          }
        }

        return matchesSearch && matchesCountry && matchesPrice
      })

      // Sort results
      sortResults()

      // Update display
      updateDisplay()
    }

    // Sort functionality
    function sortResults() {
      const sortValue = sortBy.value

      filteredListings.sort((a, b) => {
        switch (sortValue) {
          case 'title':
            return a.querySelector('.card-title').textContent.localeCompare(b.querySelector('.card-title').textContent)
          case 'price-low':
            return parseInt(a.dataset.price) - parseInt(b.dataset.price)
          case 'price-high':
            return parseInt(b.dataset.price) - parseInt(a.dataset.price)
          case 'location':
            return a.dataset.location.localeCompare(b.dataset.location)
          default:
            return 0
        }
      })
    }

    // Update display
    function updateDisplay() {
      // Hide all listings
      allListings.forEach(listing => {
        listing.classList.add('hidden')
      })

      // Show filtered listings
      filteredListings.forEach(listing => {
        listing.classList.remove('hidden')
      })

      // Update results count
      resultsCount.textContent = `${filteredListings.length} listings found`

      // Show/hide no results message
      if (filteredListings.length === 0) {
        noResults.style.display = 'block'
        listingsContainer.style.display = 'none'
      } else {
        noResults.style.display = 'none'
        listingsContainer.style.display = 'block'
      }
    }

    // Event listeners
    searchInput.addEventListener('input', performSearch)
    countryFilter.addEventListener('change', performSearch)
    priceFilter.addEventListener('change', performSearch)
    sortBy.addEventListener('change', performSearch)

    // Clear filters
    if (clearFilters) {
      clearFilters.addEventListener('click', () => {
        searchInput.value = ''
        countryFilter.value = ''
        priceFilter.value = ''
        sortBy.value = 'title'
        performSearch()
      })
    }

    // Reset search
    if (resetSearch) {
      resetSearch.addEventListener('click', () => {
        searchInput.value = ''
        countryFilter.value = ''
        priceFilter.value = ''
        sortBy.value = 'title'
        performSearch()
      })
    }
  }

  // Newsletter subscription
  const newsletterBtn = document.querySelector('.newsletter-btn')
  const newsletterInput = document.querySelector('.newsletter-input')

  if (newsletterBtn && newsletterInput) {
    newsletterBtn.addEventListener('click', (e) => {
      e.preventDefault()
      const email = newsletterInput.value.trim()
      
      if (email && isValidEmail(email)) {
        // Show success message
        showNotification('Thank you for subscribing!', 'success')
        newsletterInput.value = ''
      } else {
        showNotification('Please enter a valid email address', 'error')
      }
    })
  }

  // Search functionality for hero section
  const heroSearchBtn = document.querySelector('.search-btn')
  const heroSearchInput = document.querySelector('.search-input')

  if (heroSearchBtn && heroSearchInput) {
    heroSearchBtn.addEventListener('click', (e) => {
      e.preventDefault()
      const searchTerm = heroSearchInput.value.trim()
      if (searchTerm) {
        window.location.href = `/listings?search=${encodeURIComponent(searchTerm)}`
      }
    })

    heroSearchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        const searchTerm = heroSearchInput.value.trim()
        if (searchTerm) {
          window.location.href = `/listings?search=${encodeURIComponent(searchTerm)}`
        }
      }
    })
  }

  // Utility functions
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div')
    notification.className = `notification notification-${type}`
    notification.textContent = message
    
    // Style the notification
    Object.assign(notification.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: '15px 20px',
      borderRadius: '8px',
      color: 'white',
      fontWeight: '500',
      zIndex: '9999',
      transform: 'translateX(100%)',
      transition: 'transform 0.3s ease'
    })

    // Set background color based on type
    const colors = {
      success: '#28a745',
      error: '#dc3545',
      info: '#17a2b8'
    }
    notification.style.backgroundColor = colors[type] || colors.info

    // Add to page
    document.body.appendChild(notification)

    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)'
    }, 100)

    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)'
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification)
        }
      }, 300)
    }, 3000)
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute('href'))
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }
    })
  })

  // Add loading animation to buttons
  document.querySelectorAll('button[type="submit"]').forEach(button => {
    button.addEventListener('click', function() {
      if (this.form && this.form.checkValidity()) {
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...'
        this.disabled = true
      }
    })
  })

  // Image modal functionality
  window.openImageModal = function(imageSrc) {
    const modal = document.getElementById('imageModal')
    const modalImage = document.getElementById('modalImage')
    if (modal && modalImage) {
      modalImage.src = imageSrc
      modalImage.alt = 'Property Image'
      const bsModal = new bootstrap.Modal(modal)
      bsModal.show()
    }
  }

  // Thumbnail click functionality
  document.querySelectorAll('.thumbnail').forEach(thumbnail => {
    thumbnail.addEventListener('click', function() {
      // Remove active class from all thumbnails
      document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'))
      // Add active class to clicked thumbnail
      this.classList.add('active')
      // Update main image
      const mainImage = document.querySelector('.main-image img')
      if (mainImage) {
        mainImage.src = this.src
        mainImage.alt = this.alt
      }
    })
  })

  // Wishlist functionality
  document.querySelectorAll('.btn-outline-primary').forEach(button => {
    if (button.textContent.includes('Wishlist')) {
      button.addEventListener('click', function(e) {
        e.preventDefault()
        const icon = this.querySelector('i')
        if (icon.classList.contains('far')) {
          icon.classList.remove('far')
          icon.classList.add('fas')
          this.innerHTML = '<i class="fas fa-heart"></i> Added to Wishlist'
          this.classList.remove('btn-outline-primary')
          this.classList.add('btn-primary')
          showNotification('Added to wishlist!', 'success')
        } else {
          icon.classList.remove('fas')
          icon.classList.add('far')
          this.innerHTML = '<i class="far fa-heart"></i> Add to Wishlist'
          this.classList.remove('btn-primary')
          this.classList.add('btn-outline-primary')
          showNotification('Removed from wishlist', 'info')
        }
      })
    }
  })

  // Share functionality
  document.querySelectorAll('.share-buttons a').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault()
      const url = window.location.href
      const title = document.querySelector('.listing-title')?.textContent || 'Check out this amazing place!'
      
      if (this.querySelector('.fa-facebook-f')) {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank')
      } else if (this.querySelector('.fa-twitter')) {
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank')
      } else if (this.querySelector('.fa-whatsapp')) {
        window.open(`https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`, '_blank')
      }
    })
  })

  // Review System Functionality
  
  // Star Rating Input
  const starInputs = document.querySelectorAll('.star-rating input[type="radio"]')
  const ratingText = document.querySelector('.rating-text')
  
  if (starInputs.length > 0) {
    starInputs.forEach(input => {
      input.addEventListener('change', function() {
        const rating = this.value
        const ratingTexts = {
          1: 'Poor',
          2: 'Fair', 
          3: 'Good',
          4: 'Very Good',
          5: 'Excellent'
        }
        if (ratingText) {
          ratingText.textContent = ratingTexts[rating] || 'Click to rate'
        }
      })
    })
  }

  // Character Counter for Review Comments
  const commentTextarea = document.getElementById('comment')
  const charCount = document.getElementById('char-count')
  
  if (commentTextarea && charCount) {
    commentTextarea.addEventListener('input', function() {
      const length = this.value.length
      charCount.textContent = length
      
      if (length > 900) {
        charCount.style.color = '#dc3545'
      } else if (length > 800) {
        charCount.style.color = '#ffc107'
      } else {
        charCount.style.color = 'var(--primary-color)'
      }
    })
  }

  // Helpful Button Functionality
  document.querySelectorAll('.helpful-btn').forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault()
      const reviewId = this.dataset.reviewId
      const helpfulCount = this.querySelector('.helpful-count')
      
      if (reviewId) {
        fetch(`/reviews/${reviewId}/helpful`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          }
        })
        .then(response => response.json())
        .then(data => {
          if (data.success) {
            const currentCount = parseInt(helpfulCount.textContent)
            helpfulCount.textContent = currentCount + 1
            this.classList.add('btn-primary')
            this.classList.remove('btn-outline-primary')
            this.innerHTML = '<i class="fas fa-thumbs-up"></i> Thank you!'
            this.disabled = true
            showNotification('Thank you for your feedback!', 'success')
          } else {
            showNotification('Failed to update helpful count', 'error')
          }
        })
        .catch(error => {
          console.error('Error:', error)
          showNotification('Something went wrong', 'error')
        })
      }
    })
  })

  // Review Form Validation
  const reviewForms = document.querySelectorAll('.review-form')
  
  reviewForms.forEach(form => {
    const ratingInputs = form.querySelectorAll('input[name="review[rating]"]')
    const commentTextarea = form.querySelector('textarea[name="review[comment]"]')
    const authorInput = form.querySelector('input[name="review[author]"]')
    const emailInput = form.querySelector('input[name="review[email]"]')
    
    // Custom validation for rating
    form.addEventListener('submit', function(e) {
      let isValid = true
      
      // Check if rating is selected
      const ratingSelected = Array.from(ratingInputs).some(input => input.checked)
      if (!ratingSelected) {
        showNotification('Please select a rating', 'error')
        isValid = false
      }
      
      // Check comment length
      if (commentTextarea && commentTextarea.value.trim().length < 10) {
        showNotification('Please write at least 10 characters for your review', 'error')
        isValid = false
      }
      
      // Check author name
      if (authorInput && authorInput.value.trim().length < 2) {
        showNotification('Please enter your name', 'error')
        isValid = false
      }
      
      // Check email format
      if (emailInput) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(emailInput.value)) {
          showNotification('Please enter a valid email address', 'error')
          isValid = false
        }
      }
      
      if (!isValid) {
        e.preventDefault()
      }
    })
  })

  // Auto-resize textarea
  const textareas = document.querySelectorAll('textarea')
  textareas.forEach(textarea => {
    textarea.addEventListener('input', function() {
      this.style.height = 'auto'
      this.style.height = this.scrollHeight + 'px'
    })
  })

  // Review Form Enhancement
  const reviewForm = document.querySelector('.review-form')
  if (reviewForm) {
    // Add loading state to submit button
    const submitButton = reviewForm.querySelector('button[type="submit"]')
    if (submitButton) {
      reviewForm.addEventListener('submit', function() {
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...'
        submitButton.disabled = true
      })
    }
  }
})()