import { PageMeta } from "@/components/shared/page-meta";
import ResetPassword from "./index";

export default function ResetPasswordPage() {
  return (
    <>
      <PageMeta
        title="Reset Password | Store Management"
        description="Set a new password for your account"
      />
      <ResetPassword />
    </>
  );
}
