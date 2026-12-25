import { PageMeta } from "@/components/shared/page-meta";
import { getPageTitle } from "@/constants/branding";
import SignUp from "./index";

export default function SignUpPage() {
  return (
    <>
      <PageMeta
        title={getPageTitle("Sign Up")}
        description="Create an account for your store management dashboard."
      />
      <SignUp />
    </>
  );
}
