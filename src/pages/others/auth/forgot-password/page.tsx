import { PageMeta } from "@/components/shared/page-meta";
import { getPageTitle } from "@/constants/branding";
import ForgotPassword from "./index";

export default function ForgotPasswordPage() {
  return (
    <>
      <PageMeta
        title={getPageTitle("Forgot Password")}
        description="Request a password reset link for your account"
      />
      <ForgotPassword />
    </>
  );
}
