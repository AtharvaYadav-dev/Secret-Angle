"use client";

/**
 * Secret Angle Notification Service
 * Handles browser notification permissions and showing local alerts.
 */

export const requestNotificationPermission = async () => {
  if (!("Notification" in window)) {
    console.error("This browser does not support desktop notification");
    return false;
  }

  if (Notification.permission === "granted") {
    return true;
  }

  if (Notification.permission !== "denied") {
    const permission = await Notification.requestPermission();
    return permission === "granted";
  }

  return false;
};

export const showNotification = (title: string, body: string, icon: string = "/icon-192x192.png") => {
  if (Notification.permission === "granted") {
    new Notification(title, {
      body,
      icon,
      badge: icon,
    });
  }
};

/**
 * Simulates a push notification for new donations.
 */
export const notifyNewDonation = (foodName: string, quantity: string) => {
  showNotification(
    "New Rescue Available! 🍱",
    `${quantity} meals of ${foodName} are waiting to be rescued nearby.`
  );
};
