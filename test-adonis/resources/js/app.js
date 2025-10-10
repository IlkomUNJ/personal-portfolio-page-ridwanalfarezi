// Hamburger menu functionality
const hamburger = document.querySelector('.hamburger')
const navMenu = document.querySelector('.nav-menu')
const body = document.body

if (hamburger && navMenu) {
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active')
    navMenu.classList.toggle('active')
    body.classList.toggle('menu-open')
  })

  const navLinks = document.querySelectorAll('.nav-link')
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active')
      navMenu.classList.remove('active')
      body.classList.remove('menu-open')
    })
  })

  document.addEventListener('click', function (e) {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      hamburger.classList.remove('active')
      navMenu.classList.remove('active')
      body.classList.remove('menu-open')
    }
  })

  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
      hamburger.classList.remove('active')
      navMenu.classList.remove('active')
      body.classList.remove('menu-open')
    }
  })
}

// Form submission handler for contact page
function handleFormSubmit(event) {
  event.preventDefault()
  alert('Terima kasih! Pesan Anda telah dikirim. Kami akan segera menghubungi Anda.')
  event.target.reset()
}

// Make function available globally
window.handleFormSubmit = handleFormSubmit
