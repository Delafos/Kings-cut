function toggleMobile(){
  document.getElementById('mobileNav').classList.toggle('open');
}

function handleBook(e){
  e.preventDefault();
  const btn = e.target.querySelector('.btn-gold');
  btn.textContent = 'Booked ✓';
  btn.style.background = '#4af7c8';
  setTimeout(()=>{
    btn.textContent = 'Confirm Booking →';
    btn.style.background = '';
  }, 3000);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) entry.target.classList.add('visible');
  });
}, {threshold: 0.1});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));