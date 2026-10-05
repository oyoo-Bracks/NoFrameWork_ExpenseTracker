const notificationContainer = document.querySelector(".notification-container");
const activeNotifications = [];


export function showNotification(message,type = "info", duration = 3000) {
    if (activeNotifications.length >= 3) {
        removeNotification(activeNotifications[0]);
    }

    const notificationDiv = document.createElement("div");
    notificationDiv.textContent = message;
    notificationDiv.className = `notification ${type}`;
    notificationDiv.role = type;
    notificationContainer.append(notificationDiv);

    const notification = {
        element: notificationDiv,
        timeoutId: setTimeout(() => {
            removeNotification(notification);
        }, duration)
    };

    activeNotifications.push(notification);
}

function removeNotification(notification) {
    clearTimeout(notification.timeoutId);
    notification.element.remove();

    const notificationIndex = activeNotifications.indexOf(notification);
    if (notificationIndex !== -1) {
        activeNotifications.splice(notificationIndex, 1);
    }
}