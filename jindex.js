document.addEventListener('DOMContentLoaded', function() {
    const container = document.querySelector('.main-content');
    const scrollSpeed = 30;
    const sidebar = document.querySelector('.sidebar');
    const toggleButton = document.querySelector('.toggle-button');

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp') {
            container.scrollTop -= scrollSpeed;
        } else if (e.key === 'ArrowDown') {
            container.scrollTop += scrollSpeed;
        }
    });

    // Sidebar Toggle
    toggleButton.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
    });

    // Dark Mode Toggle (Example - Add a button and logic in HTML if needed)
    // You'd need a button in your HTML with id="darkModeToggle"
    const darkModeToggle = document.getElementById('darkModeToggle'); // Corrected ID
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            sidebar.classList.toggle('dark');
        });
    }
});
