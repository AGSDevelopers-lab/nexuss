import { create } from "zustand";
interface AppStore {
  isLoading: boolean;
  commandPaletteOpen: boolean;
  notificationPanelOpen: boolean;

  setLoading: (loading: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setNotificationPanelOpen: (open: boolean) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  isLoading: false,
  commandPaletteOpen: false,
  notificationPanelOpen: false,
  setLoading: (loading) =>
    set({
      isLoading: loading,
    }),
  setCommandPaletteOpen: (open) =>
    set({
      commandPaletteOpen: open,
    }),
  setNotificationPanelOpen: (open) =>
    set({
      notificationPanelOpen: open,
    }),
}));