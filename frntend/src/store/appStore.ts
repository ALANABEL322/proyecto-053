import { create } from "zustand";

interface Document {
  id: string;
  title: string;
  content: string;
  status: "draft" | "review" | "approved" | "signed";
  createdAt: Date;
  updatedAt: Date;
  author: string;
  blockchainHash?: string;
}

interface VideoCall {
  id: string;
  title: string;
  description: string;
  scheduledAt: Date;
  duration: number;
  participants: string[];
  status: "scheduled" | "active" | "completed";
  type: "consultation" | "meeting" | "review";
  recordingUrl?: string;
  documentId?: string;
}

interface AppState {
  // Documents
  documents: Document[];
  selectedDocument: Document | null;

  // Video calls
  videoCalls: VideoCall[];
  activeCall: VideoCall | null;

  // UI State
  sidebarOpen: boolean;
  currentView: string;
  notifications: Notification[];

  // Actions
  addDocument: (
    document: Omit<Document, "id" | "createdAt" | "updatedAt">
  ) => void;
  updateDocument: (id: string, updates: Partial<Document>) => void;
  deleteDocument: (id: string) => void;
  selectDocument: (document: Document | null) => void;

  scheduleVideoCall: (call: Omit<VideoCall, "id">) => void;
  joinVideoCall: (callId: string) => void;
  endVideoCall: () => void;

  toggleSidebar: () => void;
  setCurrentView: (view: string) => void;
  addNotification: (notification: Omit<Notification, "id">) => void;
  removeNotification: (id: string) => void;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  timestamp: Date;
  read: boolean;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Initial state
  documents: [],
  selectedDocument: null,
  videoCalls: [],
  activeCall: null,
  sidebarOpen: true,
  currentView: "dashboard",
  notifications: [],

  // Document actions
  addDocument: (documentData) => {
    const newDocument: Document = {
      ...documentData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    set((state) => ({
      documents: [...state.documents, newDocument],
    }));
  },

  updateDocument: (id, updates) => {
    set((state) => ({
      documents: state.documents.map((doc) =>
        doc.id === id ? { ...doc, ...updates, updatedAt: new Date() } : doc
      ),
    }));
  },

  deleteDocument: (id) => {
    set((state) => ({
      documents: state.documents.filter((doc) => doc.id !== id),
      selectedDocument:
        state.selectedDocument?.id === id ? null : state.selectedDocument,
    }));
  },

  selectDocument: (document) => {
    set({ selectedDocument: document });
  },

  // Video call actions
  scheduleVideoCall: (callData) => {
    const newCall: VideoCall = {
      ...callData,
      id: Date.now().toString(),
    };

    set((state) => ({
      videoCalls: [...state.videoCalls, newCall],
    }));
  },

  joinVideoCall: (callId) => {
    const call = get().videoCalls.find((c) => c.id === callId);
    if (call) {
      set({
        activeCall: { ...call, status: "active" },
      });
    }
  },

  endVideoCall: () => {
    const { activeCall } = get();
    if (activeCall) {
      set((state) => ({
        activeCall: null,
        videoCalls: state.videoCalls.map((call) =>
          call.id === activeCall.id ? { ...call, status: "completed" } : call
        ),
      }));
    }
  },

  // UI actions
  toggleSidebar: () => {
    set((state) => ({ sidebarOpen: !state.sidebarOpen }));
  },

  setCurrentView: (view) => {
    set({ currentView: view });
  },

  addNotification: (notificationData) => {
    const notification: Notification = {
      ...notificationData,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false,
    };

    set((state) => ({
      notifications: [...state.notifications, notification],
    }));
  },

  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter((notif) => notif.id !== id),
    }));
  },
}));
