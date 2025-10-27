import * as React from "react"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { NavMain } from "./navmain";
import { BookCheck,  Calculator,  CreditCard,  CreditCardIcon,  DollarSign,  FileText, LayoutDashboardIcon, Settings2Icon, SquareDashedBottomCode, Ticket, User, Users, Users2 } from "lucide-react";



// This is sample data.
const data = {

    management: [
      { title: "Customers", url: "/dashboard", icon: Users2},
      {title: "Verification", icon: Users},
      {title: "Registration", icon: BookCheck },
      {title: "Agents", icon: User },
      {title: "Merchants", icon: Calculator },
      {title: "Reports", icon: FileText },

    ],

    finance: [
      {title: "All Transections", icon: DollarSign },
      {title: "Payment methods", icon: CreditCard },
      {title: "Debit methods", icon: CreditCardIcon },
    ],
    support:[
      {title: "Support Tickets", icon: Ticket}
    ],
};

export function AppSidebar({ ...props }) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuSubItem>
          <SidebarMenuButton asChild className="">
            <div>
              <LayoutDashboardIcon/>
              <span className="font-bold text-xl">Dashboard</span>
            </div>
          </SidebarMenuButton>
          </SidebarMenuSubItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        {/* management section */}
        <div>
          <h4 className="px-4 text-gray-950  text-lg font-semibold">Users and Verfications</h4>
          <NavMain items={data.management}/>
        </div>
        {/* financial section */}
        <div>
          <h4 className="px-4 text-gray-950  text-lg font-semibold">Transections</h4>
          <NavMain items={data.finance}/>
        </div>
        {/* support section */}
        <div>
          <h4 className="px-4 text-gray-950  text-lg font-semibold">Support</h4>
          <NavMain items={data.support}/>
        </div>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
