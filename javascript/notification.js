const notificationDiv = document.querySelector(".notification");


export function showNotification(message,type = "info", duration = 3000) {
    notificationDiv.textContent = message;
    notificationDiv.className = `notification ${type}`;
    notificationDiv.style.display = "block";
    notificationDiv.role = type;

    setTimeout(() => {
        notificationDiv.style.display = "none";
    }, duration);
}