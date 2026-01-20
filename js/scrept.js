
document.querySelector('.mobile-toggle').onclick = () => {
  document.querySelector('.nav').classList.toggle('active');
};

// تحديث السنة في الفوتر
document.getElementById('year').textContent = new Date().getFullYear();

