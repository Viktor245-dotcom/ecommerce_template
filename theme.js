
    document.addEventListener("DOMContentLoaded", () => {
      const toggleBtn = document.getElementById('themeToggle');

      // Apply saved theme
      if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        toggleBtn.innerHTML = '<i class="bi bi-sun"></i> Light Mode';
      }

      toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
          toggleBtn.innerHTML = '<i class="bi bi-sun"></i> Light Mode';
          localStorage.setItem('theme', 'dark');
        } else {
          toggleBtn.innerHTML = '<i class="bi bi-moon"></i> Dark Mode';
          localStorage.setItem('theme', 'light');
        }
      });
    });