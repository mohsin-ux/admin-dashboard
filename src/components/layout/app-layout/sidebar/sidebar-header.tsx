import { SidebarHeader } from "@/components/ui/sidebar";
import { APP_LOGO, APP_NAME } from "@/constants/branding";
import { Link } from "react-router";

interface AppSidebarHeaderProps {
  showContent: boolean;
}

export default function AppSidebarHeader({
  showContent,
}: AppSidebarHeaderProps) {
  return (
    <SidebarHeader className="px-5 py-8">
      <Link to="/" className="flex items-center gap-3">
        <img src={APP_LOGO} alt={APP_NAME} className="size-8 shrink-0" />
        {showContent && (
          <span className="text-lg font-semibold whitespace-nowrap text-gray-800 dark:text-white/90">
            {APP_NAME}
          </span>
        )}
      </Link>
    </SidebarHeader>
  );
}
