import { PageMeta } from "@/components/shared/page-meta";
import { getPageTitle } from "@/constants/branding";
import ChangePassword from "./index";

export default function ChangePasswordPage() {
  return (
    <>
      <PageMeta
        title={getPageTitle("Change Password")}
        description="Change your account password"
      />
      <ChangePassword />
    </>
  );
}
