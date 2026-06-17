import React from "react";
import { useApp } from "../context/AppContext";

export default function Toast() {
  const { notification } = useApp();
  if (!notification) return null;

  const colors = {
    success: "bg-green-600",
    info: "bg-blue-600",
    error: "bg-red-600",
  };

  return (
    <div
      className={`fixed top-20 right-4 z-50 px-5 py-3 rounded-lg text-white text-sm font-semibold
        shadow-xl fade-in ${colors[notification.type] || "bg-green-600"}`}
    >
      {notification.msg}
    </div>
  );
}
