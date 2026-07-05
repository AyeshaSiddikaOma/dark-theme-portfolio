function updateFooterTime() {
  const timeElement = document.getElementById("footer-time");
  if (timeElement) {
    // Formats time cleanly to local format (e.g., "1:24:52 PM")
    timeElement.textContent = new Date().toLocaleTimeString(); 
  }
}

// Run immediately on page load
updateFooterTime();

// Update every 1000 milliseconds (1 second)
setInterval(updateFooterTime, 1000);
