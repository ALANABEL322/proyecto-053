import React, { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { useAppStore } from "./store/appStore";

// Components
import AppRoutes from "./routes/index";
import NotificationToast from "./components/ui/notificationToast";

function App() {
  const { notifications } = useAppStore();

  return (
    <div className="min-h-screen bg-gray-50">
      <AnimatePresence mode="wait">
        <AppRoutes />
      </AnimatePresence>

      {/* Notification Toast */}
      {notifications.map((notification) => (
        <NotificationToast key={notification.id} notification={notification} />
      ))}
    </div>
  );
}

export default App;
