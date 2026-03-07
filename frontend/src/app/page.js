"use client";
import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { KanbanBoard, initialTasks } from "@/components/KanbanBoard";
import { Dashboard, MyTasks, ActivityLog, Team, Settings } from "@/components/Pages";

export default function Home() {
  const [activePage, setActivePage] = useState("Projects");
  const [tasks, setTasks] = useState(initialTasks);

  const renderContent = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard />;
      case "Projects":
        return <KanbanBoard tasks={tasks} setTasks={setTasks} />;
      case "My Tasks":
        return <MyTasks tasks={tasks} />;
      case "Activity Log":
        return <ActivityLog />;
      case "Team":
        return <Team />;
      case "Settings":
        return <Settings />;
      default:
        return (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-500 h-full">
            <h2 className="text-2xl font-semibold mb-2 text-slate-800">{activePage}</h2>
            <p className="max-w-md text-center">This page is under construction for the MVP. Try navigating back to Projects to manage tasks.</p>
          </div>
        );
    }
  };

  return (
    <main className="flex w-full h-screen overflow-hidden bg-slate-50 text-slate-900">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      {renderContent()}
    </main>
  );
}
