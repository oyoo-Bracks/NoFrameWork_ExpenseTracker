const notificationContainer = document.querySelector(".notification-container");
const activeNotifications = [];

const MAX_VISIBLE_NOTIFICATIONS = 3;
const DEFAULT_DURATION_MS = 2000; // 3 seconds
const VALID_TYPES = ["info", "success", "warning", "error"];

export function showNotification(message, type = "info", duration = DEFAULT_DURATION_MS) {
    const safeType = VALID_TYPES.includes(type) ? type : "info";

    if (activeNotifications.length >= MAX_VISIBLE_NOTIFICATIONS) {
        return;
    }
    
    else {
        const notificationElem = document.createElement("div");
        notificationElem.className = `notification ${safeType}`;
        notificationElem.textContent = message;
        activeNotifications.push(notificationElem);
        notificationContainer.append(notificationElem);
       

        setTimeout(() => {
            activeNotifications.shift();
            const notification = notificationContainer.firstElementChild;
            if (notification) {
                notification.remove();
            }
        }, DEFAULT_DURATION_MS);
    }

}


