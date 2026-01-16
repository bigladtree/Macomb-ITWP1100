document.addEventListener('DOMContentLoaded', function() {
    function getTimeOfDay() {
        const currentHour = new Date().getHours();

        if (currentHour >= 5 && currentHour < 12) {
            return 'morning';
        } else if (currentHour >= 12 && currentHour < 18) {
            return 'afternoon';
        } else if (currentHour >= 18 && currentHour < 22) {
            return 'evening';
        } else {
            return 'night';
        }
    }

    function getFormattedDate() {
        const currentDate = new Date();
        const options = { 
            month: 'long', 
            day: 'numeric', 
            year: 'numeric'
        };
        return currentDate.toLocaleDateString('en-US', options);
    }

    function displayWelcomeMessage() {
        const welcomeMessage = document.getElementById('day');
        const currentDate = getFormattedDate();
        const timeOfDay = getTimeOfDay();

        welcomeMessage.textContent = `Welcome! Today is ${currentDate}. Have a great ${timeOfDay}!`;
    }

    displayWelcomeMessage();
});

