// components/Modal/modal.js

let listeners = [];
let modalId = 0;

export const openConfirmModal = (options = {}) => {
  return new Promise((resolve) => {
    const id = ++modalId;

    const modal = {
      id,
      type: "confirm",
      title: options.title || "تأیید عملیات",
      message: options.message || "",
      confirmText: options.confirmText || "تأیید",
      cancelText: options.cancelText || "لغو",
      variant: options.variant || "warning",
      icon: options.icon || "danger-circle",
      styles: options.styles || {},
      resolve,
    };

    listeners.forEach((listener) => listener(modal));
  });
};

export const openAlertModal = (options = {}) => {
  return new Promise((resolve) => {
    const id = ++modalId;

    const modal = {
      id,
      type: "alert",
      title: options.title || "اطلاعیه",
      message: options.message || "",
      confirmText: options.confirmText || "باشه",
      variant: options.variant || "info",
      icon: options.icon || "danger-circle",
      styles: options.styles || {},
      resolve,
    };

    listeners.forEach((listener) => listener(modal));
  });
};

export const modalListeners = listeners;
