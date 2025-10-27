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
  navMain: [
    {
      title: "Customers",
      url: "/dashboard",
      icon: Users2
    },
    {
      title: "Verification",
      icon: Users
    },
    {
        title: "Registration",
        icon: BookCheck
    },
    {
      title: "Agents",
      icon: User
    },
    {
      title: "Merchants",
      icon: Calculator
    },
    {
      title: "Reports",
      icon: FileText
    },

    {
      title: "All Transections",
      icon: DollarSign
    },
    {
        title: "Payment methods",
        icon: CreditCard
    },
    {
        title: "Debit methods",
        icon: CreditCardIcon
    },
    {
        title: "Support Tickets",
        icon: Ticket
    }



   

  ],
}

export function AppSidebar({ ...props }) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuSubItem>
          <SidebarMenuButton asChild className="">
            <div>
              <LayoutDashboardIcon/>
              <span className="font-semibold text-xl">Dashboard</span>
            </div>
          </SidebarMenuButton>
          </SidebarMenuSubItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent className="font-semibold">
        <NavMain items={data.navMain}/>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
