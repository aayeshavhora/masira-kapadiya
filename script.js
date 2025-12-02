document.addEventListener('DOMContentLoaded', () => {
    const tabButtons = document.querySelectorAll('.tab-button');
    const searchContents = document.querySelectorAll('.search-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-tab');

            // 1. Remove 'active' class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            searchContents.forEach(content => content.classList.remove('active'));

            // 2. Add 'active' class to the clicked button
            button.classList.add('active');

            // 3. Display the target content
            document.getElementById(targetId).classList.add('active');

            // **Interns' Challenge: Add logic here to save and restore form state using localStorage**
        });
    });
});