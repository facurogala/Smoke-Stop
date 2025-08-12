
let counterEl = document.getElementById('counter');
let smokedBtn = document.getElementById('smokedBtn');

function updateCounter() {
  let lastSmoke = localStorage.getItem('lastSmoke');
  if (!lastSmoke) {
    counterEl.textContent = '0 días';
    return;
  }
  let diff = Date.now() - parseInt(lastSmoke, 10);
  let days = Math.floor(diff / (1000*60*60*24));
  counterEl.textContent = days + ' días';
}

smokedBtn.addEventListener('click', () => {
  localStorage.setItem('lastSmoke', Date.now());
  updateCounter();
});

updateCounter();
setInterval(updateCounter, 60000);
