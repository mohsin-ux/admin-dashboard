import { PageMeta } from "@/components/shared/page-meta";
import ChangePassword from "./index";

export default function ChangePasswordPage() {
  return (
    <>
      <PageMeta
        title="Change Password | Store Management"
        description="Change your account password"
      />
      <ChangePassword />
    </>
  );
}
