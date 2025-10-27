import { AppSidebar } from '@/components/app-sidebar'
import DashboardPage from '@/components/DashboardPage'
import SideHeader from '@/components/side-header'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import React from 'react'
import { Outlet } from 'react-router'

export default function Dashboard() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <SideHeader />
        <div className='min-h-screen p-3'>
        <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
