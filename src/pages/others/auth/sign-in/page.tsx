import { PageMeta } from "@/components/shared/page-meta";
import { getPageTitle } from "@/constants/branding";
import SignIn from "./index";

export default function SignInPage() {
  return (
    <>
      <PageMeta
        title={getPageTitle("Sign In")}
        description="Sign in to your store management dashboard."
      />
      <SignIn />
    </>
  );
}
