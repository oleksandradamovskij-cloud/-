// Menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  const mainNav = document.getElementById('mainNav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mainNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        if (mainNav.classList.contains('open')) {
          mainNav.classList.remove('open');
          menuBtn.setAttribute('aria-expanded','false');
        }
      });
    });
  }
});

// Simple quiz helper used on tests page
function gradeQuiz(answers) {
  let correct = 0;
  answers.forEach(a => { if (a()) correct++; });
  return correct;
}
