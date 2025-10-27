import React from 'react'
import { SidebarTrigger } from './ui/sidebar'
import { Button } from './ui/button'
// import { useTheme } from './ThemeProvider'
import { CircleAlertIcon, CircleUserIcon, MoonStar, Sun } from 'lucide-react';
import { Separator } from './ui/separator';
// import { DropdownMenu, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { IconLogout } from '@tabler/icons-react';



export default function SideHeader() {
    // const { theme, setTheme } = useTheme();
    return (
        <header
            className="flex h-(--header-height) shrink-0 items-center gap-2 border-b-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)"
        >
            <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6 overflow-hidden">
                <SidebarTrigger className='-ml-2 cursor-pointer' />
                <Separator orientation='vertical' className="mx-2 data-[orientation=vertical]:h-4" />
                <div className="ml-auto flex items-center gap-2 py-2 cursor-pointer">
                    <div className="flex items-center space-x-3">
                        <Avatar>
                            <AvatarImage src={"/placeholder.svg"} />
                            <AvatarFallback>
                                <CircleUserIcon size={30} />
                            </AvatarFallback>
                        </Avatar>
                        <span className='font-semibold'>Mohamed Salad Mohamed</span>
                    </div>
                </div>
            </div>
        </header>
    )
}
