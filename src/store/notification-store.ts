import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import type { Notification } from "@/types/common";
import { MOCK_NOTIFICATIONS } from "@/mock/dashboard";

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  isOpen: boolean;
}

interface NotificationActions {
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
  setOpen: (open: boolean) => void;
  addNotification: (n: Notification) => void;
}

export const useNotificationStore = create<NotificationState & NotificationActions>()(
  immer((set) => ({
    notifications: MOCK_NOTIFICATIONS,
    unreadCount: MOCK_NOTIFICATIONS.filter((n) => !n.isRead).length,
    isOpen: false,

    markAsRead: (id) =>
      set((s) => {
        const n = s.notifications.find((n) => n.id === id);
        if (n && !n.isRead) { n.isRead = true; s.unreadCount = Math.max(0, s.unreadCount - 1); }
      }),

    markAllAsRead: () =>
      set((s) => {
        s.notifications.forEach((n) => { n.isRead = true; });
        s.unreadCount = 0;
      }),

    removeNotification: (id) =>
      set((s) => {
        const idx = s.notifications.findIndex((n) => n.id === id);
        if (idx !== -1) {
          if (!s.notifications[idx].isRead) s.unreadCount = Math.max(0, s.unreadCount - 1);
          s.notifications.splice(idx, 1);
        }
      }),

    addNotification: (n) =>
      set((s) => {
        s.notifications.unshift(n);
        if (!n.isRead) s.unreadCount += 1;
      }),

    setOpen: (open) => set((s) => { s.isOpen = open; }),
  }))
);
