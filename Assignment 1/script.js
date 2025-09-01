// Get references to the timer text and buttons
let timerDisplay = document.getElementById("timer"); // The element where the timer is displayed
let startButton = document.getElementById("start"); // The start button
let stopButton = document.getElementById("stop"); // The stop button
let pauseButton = document.getElementById("pause"); // The pause button

// Timer settings
let totalSeconds = 1500; // 25 minutes in seconds (total time for the timer)
let remainingSeconds = totalSeconds; // Remaining time that will be counted down
let timerInterval; // Variable to hold the interval ID for the timer
let isPaused = false; // Flag to track whether the timer is paused

// Function to format time in mm:ss format
function formatTime(seconds) {
    let minutes = Math.floor(seconds / 60); // Get the minutes from the seconds
    let secs = seconds % 60; // Get the remaining seconds
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`; // Return the time in mm:ss format
}

// Function to update the timer display
function updateDisplay() {
    timerDisplay.textContent = formatTime(remainingSeconds); // Update the timer text on the page
    
    // Change color if the time is below 1 minute
    if (remainingSeconds <= 60) {
        timerDisplay.classList.add("timer-warning"); // Add a warning class (red color) when time is low
    } else {
        timerDisplay.classList.remove("timer-warning"); // Remove the warning class when time is above 1 minute
    }
}

// Function to start the timer
function startTimer() {
    // Only start the timer if it's not already running
    if (!timerInterval) {
        // Set an interval to update the timer every second
        timerInterval = setInterval(() => {
            // If not paused and there's remaining time
            if (!isPaused && remainingSeconds > 0) {
                remainingSeconds--; // Decrease the remaining time by 1 second
                updateDisplay(); // Update the timer display

                // If the timer reaches zero, stop it and alert the user
                if (remainingSeconds === 0) {
                    clearInterval(timerInterval); // Clear the interval to stop the timer
                    timerInterval = null; // Reset the interval ID
                    alert("Times up, Take a break!"); // Alert the user when the timer finishes
                }
            }
        }, 1000); // Run the timer every 1000ms (1 second)
    }
}

// Function to stop the timer and reset it
function stopTimer() {
    clearInterval(timerInterval); // Clear the interval, stopping the timer
    timerInterval = null; // Reset the interval ID
    remainingSeconds = totalSeconds; // Reset the remaining time to the original value
    updateDisplay(); // Update the display to show the initial time
    isPaused = false; // Reset the paused flag
    pauseButton.textContent = "Pause"; // Reset the pause button text
}

// Function to pause or resume the timer
function pauseTimer() {
    isPaused = !isPaused; // Toggle the paused state
    pauseButton.textContent = isPaused ? "Resume" : "Pause"; // Change the button text based on the paused state
}

// Initialize the display by showing the initial time
updateDisplay();

// Event listeners for the buttons
startButton.addEventListener("click", startTimer); // Start button: starts the timer when clicked
stopButton.addEventListener("click", stopTimer); // Stop button: stops and resets the timer when clicked
pauseButton.addEventListener("click", pauseTimer); // Pause button: pauses/resumes the timer when clicked
