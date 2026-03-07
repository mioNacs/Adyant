"use client";

import { LayoutDashboard, CheckSquare, Users, Settings, Activity, FolderKanban } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard" },
    { icon: FolderKanban, label: "Projects" },
    { icon: CheckSquare, label: "My Tasks" },
    { icon: Activity, label: "Activity Log" },
];

const bottomItems = [
    { icon: Users, label: "Team" },
    { icon: Settings, label: "Settings" },
];

export function Sidebar({ activePage, setActivePage }) {
    return (
        <aside className="w-64 h-screen border-r border-slate-200 bg-white flex flex-col shrink-0">
            <div className="p-6 flex items-center gap-3">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 text-white font-bold">
                    A
                </div>
                <span className="font-semibold text-lg tracking-wide text-slate-800">Adyant</span>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">Menu</div>
                {navItems.map((item, idx) => {
                    const isActive = activePage === item.label;
                    return (
                        <button
                            key={idx}
                            onClick={() => setActivePage(item.label)}
                            className={cn(
                                "flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm transition-all duration-200",
                                isActive
                                    ? "bg-blue-50 text-blue-600 font-medium"
                                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                            )}
                        >
                            <item.icon className="w-4 h-4" />
                            {item.label}
                        </button>
                    )
                })}
            </nav>

            <div className="px-4 py-6 border-t border-slate-200 space-y-1">
                {bottomItems.map((item, idx) => {
                    const isActive = activePage === item.label;
                    return (
                        <button
                            key={idx}
                            onClick={() => setActivePage(item.label)}
                            className={cn(
                                "flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm transition-all duration-200",
                                isActive
                                    ? "bg-blue-50 text-blue-600 font-medium"
                                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                            )}
                        >
                            <item.icon className="w-4 h-4" />
                            {item.label}
                        </button>
                    )
                })}

                <div className="mt-6 flex items-center gap-3 px-3 py-2 cursor-pointer hover:bg-slate-50 rounded-xl transition-colors">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600">
                        NR
                    </div>
                    <div className="flex flex-col text-left">
                        <span className="text-sm font-medium text-slate-800">Navneet Raj</span>
                        <span className="text-xs text-slate-500">Owner</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}
