// Get the theme toggle button and icon
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;

// Check if there's a saved theme in localStorage, otherwise default to light
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

// Listen for theme button clicks
themeToggle.addEventListener('click', () => {
  // Get current theme
  const currentTheme = html.getAttribute('data-theme');
  
  // Switch to opposite theme
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  // Update HTML attribute
  html.setAttribute('data-theme', newTheme);
  
  // Save to localStorage
  localStorage.setItem('theme', newTheme);
  
  // Update icon
  updateThemeIcon(newTheme);
});

// Function to update the icon based on theme
function updateThemeIcon(theme) {
  if (theme === 'dark') {
    themeIcon.src = 'ICONS/light_mode_24dp_E3E3E3_FILL1_wght400_GRAD0_opsz24.svg';
    themeIcon.alt = 'Switch to light mode';
  } else {
    themeIcon.src = 'ICONS/dark_mode_24dp_E3E3E3_FILL1_wght400_GRAD0_opsz24.svg';
    themeIcon.alt = 'Switch to dark mode';
  }
}
