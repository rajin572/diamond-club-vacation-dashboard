import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "../ui/sidebar";
import { NavGroup } from "./nav-group";
import { NavUser } from "./nav-user";
import BrandMark from "./BrandMark";
import { adminRoutes } from "@/Routes/admin.route";
import { adminStore } from "@/data/sample/stores";
import { IJwtPayload } from "@/types";

export function AppSidebar() {
  // TODO: read the signed-in admin with useUserData() once the login endpoint exists.
  const me = adminStore.useItems()[0];
  const userData: IJwtPayload = {
    userId: me._id,
    fullName: me.fullName,
    email: me.email,
    role: "admin",
    profileImage: null,
    phone: "",
  };
  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader className="overflow-hidden px-3 py-4 group-data-[collapsible=icon]:px-2">
        <BrandMark />
      </SidebarHeader>
      <SidebarContent>
        {adminRoutes.map((group) => (
          <NavGroup key={group.title || "main"} {...group} />
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        <NavUser user={userData} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
