import { PageMeta } from "@/components/shared/page-meta";
import ForgotPassword from "./index";

export default function ForgotPasswordPage() {
  return (
    <>
      <PageMeta
        title="Forgot Password | Store Management"
        description="Request a password reset link for your account"
      />
      <ForgotPassword />
    </>
  );
}
