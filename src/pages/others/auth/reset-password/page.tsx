import { PageMeta } from "@/components/shared/page-meta";
import { getPageTitle } from "@/constants/branding";
import ResetPassword from "./index";

export default function ResetPasswordPage() {
  return (
    <>
      <PageMeta
        title={getPageTitle("Reset Password")}
        description="Set a new password for your account"
      />
      <ResetPassword />
    </>
  );
}
