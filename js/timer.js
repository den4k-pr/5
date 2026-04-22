document.addEventListener('DOMContentLoaded', () => {
    const values = document.querySelectorAll('.footer-timer-value');

    const TOTAL_TIME = 24 * 60 * 60;
    const STORAGE_KEY = 'timerEndTime';

    let endTime = localStorage.getItem(STORAGE_KEY);

    if (!endTime) {
        endTime = Date.now() + TOTAL_TIME * 1000;
        localStorage.setItem(STORAGE_KEY, endTime);
    } else {
        endTime = parseInt(endTime, 10);
    }

    let interval;

    function updateTimer() {
        const now = Date.now();
        let remaining = Math.floor((endTime - now) / 1000);

        if (remaining <= 0) {
            clearInterval(interval);
            localStorage.removeItem(STORAGE_KEY);

            values[0].textContent = '00';
            values[1].textContent = '00';
            values[2].textContent = '00';
            return;
        }

        const hours = Math.floor(remaining / 3600);
        const minutes = Math.floor((remaining % 3600) / 60);
        const seconds = remaining % 60;

        values[0].textContent = String(hours).padStart(2, '0');
        values[1].textContent = String(minutes).padStart(2, '0');
        values[2].textContent = String(seconds).padStart(2, '0');
    }

    updateTimer();
    interval = setInterval(updateTimer, 1000);
});
