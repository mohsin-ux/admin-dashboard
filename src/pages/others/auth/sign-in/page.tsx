import { PageMeta } from "@/components/shared/page-meta";
import SignIn from "./index";

export default function SignInPage() {
  return (
    <>
      <PageMeta
        title="Sign In | Store Management"
        description="Sign in to your store management dashboard."
      />
      <SignIn />
    </>
  );
}
