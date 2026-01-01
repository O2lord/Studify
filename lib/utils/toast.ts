type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastOptions {
  title: string;
  message?: string;
  duration?: number;
  type?: ToastType;
}

const TOAST_COLORS = {
  success: 'bg-green-600',
  error: 'bg-red-600',
  info: 'bg-blue-600',
  warning: 'bg-yellow-600',
};

const TOAST_ICONS = {
  success: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
  </svg>`,
  error: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
  </svg>`,
  info: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
  </svg>`,
  warning: `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
  </svg>`,
};

export function showToast(options: ToastOptions) {
  const {
    title,
    message,
    duration = 3000,
    type = 'info',
  } = options;

  if (typeof window === 'undefined') return;

  // Create toast container if it doesn't exist
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed top-4 right-4 z-50 space-y-2';
    document.body.appendChild(container);
  }

  // Create toast element
  const toast = document.createElement('div');
  toast.className = `${TOAST_COLORS[type]} text-white px-6 py-4 rounded-lg shadow-lg transform transition-all duration-300 translate-x-full opacity-0`;
  
  toast.innerHTML = `
    <div class="flex items-start gap-3 max-w-sm">
      ${TOAST_ICONS[type]}
      <div class="flex-1">
        <div class="font-semibold">${title}</div>
        ${message ? `<div class="text-sm opacity-90 mt-1">${message}</div>` : ''}
      </div>
      <button class="toast-close opacity-70 hover:opacity-100 transition-opacity">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
    </div>
  `;

  container.appendChild(toast);

  // Animate in
  setTimeout(() => {
    toast.classList.remove('translate-x-full', 'opacity-0');
  }, 10);

  // Remove toast function
  const removeToast = () => {
    toast.classList.add('translate-x-full', 'opacity-0');
    setTimeout(() => {
      toast.remove();
      if (container && container.children.length === 0) {
        container.remove();
      }
    }, 300);
  };

  // Close button handler
  const closeButton = toast.querySelector('.toast-close');
  if (closeButton) {
    closeButton.addEventListener('click', removeToast);
  }

  // Auto remove after duration
  if (duration > 0) {
    setTimeout(removeToast, duration);
  }

  return removeToast;
}

// Convenience methods
export const toast = {
  success: (title: string, message?: string, duration?: number) =>
    showToast({ title, message, duration, type: 'success' }),
  
  error: (title: string, message?: string, duration?: number) =>
    showToast({ title, message, duration, type: 'error' }),
  
  info: (title: string, message?: string, duration?: number) =>
    showToast({ title, message, duration, type: 'info' }),
  
  warning: (title: string, message?: string, duration?: number) =>
    showToast({ title, message, duration, type: 'warning' }),
};
