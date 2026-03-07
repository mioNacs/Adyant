"use client";

import { CheckCircle2, Clock, Users, FolderKanban, User, Bell } from "lucide-react";

export function Dashboard() {
    const stats = [
        { label: "Total Projects", value: "3", icon: FolderKanban, color: "text-blue-600", bg: "bg-blue-100" },
        { label: "Tasks Completed", value: "24", icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-100" },
        { label: "Upcoming Deadlines", value: "5", icon: Clock, color: "text-orange-600", bg: "bg-orange-100" },
        { label: "Team Members", value: "8", icon: Users, color: "text-purple-600", bg: "bg-purple-100" },
    ];

    return (
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50 h-full w-full">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Dashboard Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.bg} ${stat.color}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 w-full max-w-4xl">
                <h2 className="text-lg font-semibold text-slate-800 mb-4">Recent Project Activity</h2>
                <div className="space-y-4">
                    <p className="text-sm text-slate-500 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Navneet moved "Build login page" to In Progress.</p>
                    <p className="text-sm text-slate-500 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-teal-500"></span> Avesh completed "Database schema layout".</p>
                    <p className="text-sm text-slate-500 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Kirti added a comment on "Kanban board layout".</p>
                </div>
            </div>
        </div>
    );
}

export function MyTasks({ tasks = {} }) {
    const myTasksList = Object.entries(tasks).flatMap(([colId, colTasks]) =>
        colTasks.map(task => ({
            id: task.id,
            title: task.title,
            project: "Adyant Launch MVP",
            assignee: task.assignee,
            priority: task.priority.charAt(0).toUpperCase() + task.priority.slice(1),
            status: colId === 'in_progress' ? 'In Progress' : colId === 'todo' ? 'To Do' : colId.charAt(0).toUpperCase() + colId.slice(1),
            due: task.dueDate
        }))
    );

    return (
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50 h-full w-full">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">My Tasks</h1>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden w-full max-w-5xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[700px]">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-sm font-medium text-slate-500">
                                <th className="py-3 px-6 font-medium">Task Name</th>
                                <th className="py-3 px-6 font-medium">Project</th>
                                <th className="py-3 px-6 font-medium">Assignee</th>
                                <th className="py-3 px-6 font-medium">Status</th>
                                <th className="py-3 px-6 font-medium">Priority</th>
                                <th className="py-3 px-6 font-medium">Due Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {myTasksList.map((task) => (
                                <tr key={task.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
                                    <td className="py-4 px-6 text-sm font-medium text-slate-800">{task.title}</td>
                                    <td className="py-4 px-6 text-sm text-slate-500">{task.project}</td>
                                    <td className="py-4 px-6 text-sm font-medium text-slate-700">{task.assignee}</td>
                                    <td className="py-4 px-6 text-sm text-slate-600"><span className="px-2.5 py-1 bg-slate-100 border border-slate-200 rounded-md text-xs font-semibold">{task.status}</span></td>
                                    <td className="py-4 px-6 text-sm text-slate-600">{task.priority}</td>
                                    <td className="py-4 px-6 text-sm text-slate-600">{task.due}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export function ActivityLog() {
    const logs = [
        { user: "Navneet Raj", action: "created a new project", target: "Adyant Launch MVP", time: "2 hours ago" },
        { user: "Navneet Raj", action: "invited", target: "Avesh, Alok, Kirti", time: "3 hours ago" },
        { user: "System", action: "automated backup completed", target: "", time: "Yesterday" },
        { user: "Alok", action: "pushed a commit to", target: "backend/auth", time: "2 days ago" },
    ];

    return (
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50 h-full w-full">
            <div className="max-w-3xl">
                <h1 className="text-2xl font-bold text-slate-900 mb-6">Activity Log</h1>
                <div className="bg-white p-6 md:p-8 rounded-xl border border-slate-200 shadow-sm relative">
                    <div className="absolute top-8 bottom-8 left-[39px] w-px bg-slate-200 hidden md:block"></div>
                    <div className="space-y-8">
                        {logs.map((log, idx) => (
                            <div key={idx} className="relative flex items-start gap-4 md:gap-6">
                                <span className="relative z-10 w-3 h-3 rounded-full bg-blue-500 ring-4 ring-white mt-1 hidden md:block"></span>
                                <div className="flex-1">
                                    <p className="text-sm text-slate-800 font-medium">
                                        {log.user} <span className="font-normal text-slate-500">{log.action}</span> {log.target && <span className="text-slate-900 font-medium">{log.target}</span>}
                                    </p>
                                    <p className="text-xs text-slate-400 mt-1">{log.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export function Team() {
    const members = [
        { name: "Navneet Raj", role: "Owner - Fullstack", initials: "NR", bg: "bg-blue-600" },
        { name: "Avesh", role: "Frontend Dev", initials: "A", bg: "bg-teal-500" },
        { name: "Alok", role: "Backend Dev", initials: "A", bg: "bg-rose-500" },
        { name: "Kirti", role: "UI/UX", initials: "K", bg: "bg-purple-500" },
        { name: "Iva", role: "Foundation", initials: "I", bg: "bg-indigo-500" },
    ];

    return (
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50 h-full w-full">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 w-full max-w-5xl">
                <h1 className="text-2xl font-bold text-slate-900">Team Members</h1>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors">
                    Invite Member
                </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full max-w-5xl">
                {members.map((member, idx) => (
                    <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${member.bg}`}>
                            {member.initials}
                        </div>
                        <div>
                            <h3 className="font-medium text-slate-900">{member.name}</h3>
                            <p className="text-xs text-slate-500">{member.role}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function Settings() {
    return (
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50 h-full w-full">
            <h1 className="text-2xl font-bold text-slate-900 mb-6">Settings</h1>

            <div className="max-w-3xl space-y-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-start gap-6">
                    <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                        <User className="w-5 h-5" />
                    </div>
                    <div className="flex-1 w-full">
                        <h3 className="font-semibold text-slate-800 mb-1">Profile Information</h3>
                        <p className="text-sm text-slate-500 mb-4">Update your account details and profile picture.</p>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
                                <input type="text" defaultValue="Navneet Raj" className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-slate-700 mb-1">Email Address</label>
                                <input type="email" defaultValue="navneet@example.com" className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                            </div>
                            <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors mt-2">Save Changes</button>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-start gap-6">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                        <Bell className="w-5 h-5" />
                    </div>
                    <div className="flex-1 w-full">
                        <h3 className="font-semibold text-slate-800 mb-1">Notifications</h3>
                        <p className="text-sm text-slate-500 mb-4">Manage how you receive updates and alerts.</p>
                        <div className="space-y-3">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500" />
                                <span className="text-sm text-slate-700">Email notifications for task assignments</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500" />
                                <span className="text-sm text-slate-700">Push notifications for @mentions</span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
