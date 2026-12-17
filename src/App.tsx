import AppLayout from "@/components/layout/app-layout";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute"; // <-- Import it
import { RequireRole } from "@/components/auth/RequireRole";
import { ROLES } from "@/constants/roles";
import CalendarPage from "@/pages/main/calendar";
import EcommercePage from "@/pages/main/dashboard/ecommerce";
import FormElementsPage from "@/pages/main/forms/form-elements";
import { BlankPage, Error404Page } from "@/pages/main/pages";
import ProfilePage from "@/pages/main/profile";
import BasicTablesPage from "@/pages/main/tables/basic-tables";
import {
  AuthLayout,
  ChangePasswordPage,
  ForgotPasswordPage,
  ResetPasswordPage,
  SignInPage,
  SignUpPage,
} from "@/pages/others/auth";
import BarChartPage from "@/pages/others/charts/bar-chart";
import LineChartPage from "@/pages/others/charts/line-chart";
import Alerts from "@/pages/others/ui-elements/alerts";
import Avatars from "@/pages/others/ui-elements/avatars";
import Badges from "@/pages/others/ui-elements/badges";
import Buttons from "@/pages/others/ui-elements/buttons";
import Images from "@/pages/others/ui-elements/images";
import Videos from "@/pages/others/ui-elements/videos";
import "flatpickr/dist/flatpickr.css";
import { Route, Routes } from "react-router";
import { Toaster } from "sonner";
import { AuthLoader } from "@/components/auth/AuthLoader";
import ProductList from "./pages/main/products";
import SalesPage from "./pages/main/sales";
import UsersPage from "./pages/main/users";

export default function App() {
  return (
    <>
      <AuthLoader>
        <Routes>
          {/* Protected Dashboard Layout */}
          <Route element={<ProtectedRoute />}>
            {" "}
            {/* <-- Wraps everything below */}
            <Route element={<AppLayout />}>
              <Route element={<RequireRole allowed={[ROLES.ADMIN]} />}>
                <Route path="/users" element={<UsersPage />} />
                <Route index element={<EcommercePage />} />
                <Route path="/dashboard" element={<EcommercePage />} />
                <Route path="/sales" element={<SalesPage />} />
              </Route>
              <Route
                element={
                  <RequireRole
                    allowed={[ROLES.ADMIN, ROLES.INVENTORY_MANAGER]}
                  />
                }
              >
                <Route path="/products" element={<ProductList />} />
              </Route>

              {/* Others Page */}
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/calendar" element={<CalendarPage />} />
              <Route path="/blank" element={<BlankPage />} />

              {/* Forms */}
              <Route path="/form-elements" element={<FormElementsPage />} />

              {/* Tables */}
              <Route path="/basic-tables" element={<BasicTablesPage />} />

              {/* Ui Elements */}
              <Route path="/alerts" element={<Alerts />} />
              <Route path="/avatars" element={<Avatars />} />
              <Route path="/badge" element={<Badges />} />
              <Route path="/buttons" element={<Buttons />} />
              <Route path="/images" element={<Images />} />
              <Route path="/videos" element={<Videos />} />

              {/* Charts */}
              <Route path="/line-chart" element={<LineChartPage />} />
              <Route path="/bar-chart" element={<BarChartPage />} />
            </Route>
          </Route>

          {/* Public Auth Layout */}
          <Route element={<AuthLayout />}>
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/change-password" element={<ChangePasswordPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
          </Route>

          {/* Full-width / Error / Status Pages */}
          <Route path="/error-404" element={<Error404Page />} />

          {/* Fallback Route */}
          <Route path="*" element={<Error404Page />} />
        </Routes>
      </AuthLoader>
      <Toaster position="top-right" richColors />
    </>
  );
}
