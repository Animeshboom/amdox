import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SidebarState {
  isOpen: boolean;
  isCollapsed: boolean;
  isMobileOpen: boolean;
  toggle: () => void;
  toggleCollapse: () => void;
  setMobileOpen: (open: boolean) => void;
  close: () => void;
}

export const useSidebarStore = create<SidebarState>()(
  persist(
    (set) => ({
      isOpen: true,
      isCollapsed: false,
      isMobileOpen: false,
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      toggleCollapse: () => set((s) => ({ isCollapsed: !s.isCollapsed })),
      setMobileOpen: (open) => set({ isMobileOpen: open }),
      close: () => set({ isOpen: false, isMobileOpen: false }),
    }),
    { name: "amdox_sidebar", partialize: (s) => ({ isCollapsed: s.isCollapsed }) }
  )
);
