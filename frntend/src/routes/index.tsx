import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

// Layout Components
import Layout from "../components/layout/layout";
import LandingPage from "../components/landing/landingPage";
import AuthForm from "../components/auth/authForm";

// Dashboard Components
import UserDashboard from "../components/dashboard/userDashboard";
import AdvisorDashboard from "../components/dashboard/advisorDashboard";
import AdminDashboard from "../components/dashboard/adminDashboard";

// Route Components
import ProtectedRoute from "./ProtectedRoute";
import RoleBasedRoute from "./RoleBasedRoute";

// Page Components
import DocumentsPage from "./pages/DocumentsPage";
import VideoCallsPage from "./pages/VideoCallsPage";
import AIServicesPage from "./pages/AIServicesPage";
import BlockchainPage from "./pages/BlockchainPage";
import ConsultationsPage from "./pages/ConsultationsPage";
import AdminUsersPage from "./pages/AdminUsersPage";
import AdminReportsPage from "./pages/AdminReportsPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";

const AppRoutes: React.FC = () => {
  const { isAuthenticated, user } = useAuthStore();

  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <LandingPage />
          )
        }
      />
      <Route
        path="/auth"
        element={
          isAuthenticated ? <Navigate to="/dashboard" replace /> : <AuthForm />
        }
      />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Layout>
              <RoleBasedRoute
                userRole={user?.role}
                admin={<AdminDashboard />}
                advisor={<AdvisorDashboard />}
                user={<UserDashboard />}
                fallback={<UserDashboard />}
              />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Common Protected Routes */}
      <Route
        path="/documents"
        element={
          <ProtectedRoute>
            <Layout>
              <DocumentsPage />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/video-calls"
        element={
          <ProtectedRoute>
            <Layout>
              <VideoCallsPage />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/ai-services"
        element={
          <ProtectedRoute>
            <Layout>
              <AIServicesPage />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/blockchain"
        element={
          <ProtectedRoute>
            <Layout>
              <BlockchainPage />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Advisor Only Routes */}
      <Route
        path="/consultations"
        element={
          <ProtectedRoute>
            <RoleBasedRoute
              userRole={user?.role}
              advisor={
                <Layout>
                  <ConsultationsPage />
                </Layout>
              }
              fallback={<Navigate to="/dashboard" replace />}
            />
          </ProtectedRoute>
        }
      />

      {/* Admin Only Routes */}
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute>
            <RoleBasedRoute
              userRole={user?.role}
              admin={
                <Layout>
                  <AdminUsersPage />
                </Layout>
              }
              fallback={<Navigate to="/dashboard" replace />}
            />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/reports"
        element={
          <ProtectedRoute>
            <RoleBasedRoute
              userRole={user?.role}
              admin={
                <Layout>
                  <AdminReportsPage />
                </Layout>
              }
              fallback={<Navigate to="/dashboard" replace />}
            />
          </ProtectedRoute>
        }
      />

      {/* User Profile Routes */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Layout>
              <ProfilePage />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Layout>
              <SettingsPage />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* 404 Route */}
      <Route
        path="*"
        element={<Navigate to={isAuthenticated ? "/dashboard" : "/"} replace />}
      />
    </Routes>
  );
};

export default AppRoutes;
