"use client";

import { useState } from "react";
import { MoreHorizontal, MessageSquare, Paperclip, Plus, ArrowRight, CheckCircle2, Calendar, Edit3, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export const initialTasks = {
    todo: [
        { id: "t1", title: "Build login page", priority: "high", tags: ["Frontend", "Auth"], comments: 2, files: 1, dueDate: "Tomorrow", assignee: "NR" },
        { id: "t2", title: "Design database schema", priority: "medium", tags: ["Backend"], comments: 0, files: 0, dueDate: "Mar 12", assignee: "A" },
    ],
    in_progress: [
        { id: "t3", title: "Setup Render hosting", priority: "low", tags: ["DevOps"], comments: 1, files: 0, dueDate: "Next Week", assignee: "I" },
    ],
    review: [
        { id: "t4", title: "Kanban board layout", priority: "medium", tags: ["UI/UX"], comments: 3, files: 0, dueDate: "Yesterday", assignee: "K" },
    ],
    done: [
        { id: "t5", title: "Project requirements", priority: "high", tags: ["Planning"], comments: 8, files: 3, dueDate: "Mar 5", assignee: "NR" },
    ]
};

const PriorityColors = {
    low: "bg-blue-100 text-blue-600 border-blue-200",
    medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
    high: "bg-orange-100 text-orange-600 border-orange-200",
    urgent: "bg-red-100 text-red-600 border-red-200",
};

export function KanbanBoard({ tasks, setTasks }) {
    const [newTaskCol, setNewTaskCol] = useState(null);
    const [newTaskTitle, setNewTaskTitle] = useState("");
    const [newTaskTags, setNewTaskTags] = useState("");
    const [newTaskAssignee, setNewTaskAssignee] = useState("");
    const [newTaskDueDate, setNewTaskDueDate] = useState("");
    const [dragOverCol, setDragOverCol] = useState(null);
    const [editingTaskId, setEditingTaskId] = useState(null);
    const [editingTaskTitle, setEditingTaskTitle] = useState("");
    const [editingTaskTags, setEditingTaskTags] = useState("");
    const [editingTaskAssignee, setEditingTaskAssignee] = useState("");
    const [editingTaskDueDate, setEditingTaskDueDate] = useState("");
    const [editingTaskPriority, setEditingTaskPriority] = useState("");
    const [openMenuId, setOpenMenuId] = useState(null);

    const columns = [
        { id: "todo", title: "To Do", color: "text-slate-600" },
        { id: "in_progress", title: "In Progress", color: "text-blue-600" },
        { id: "review", title: "Review", color: "text-orange-500" },
        { id: "done", title: "Done", color: "text-emerald-500" },
    ];

    const handleAddTask = (e, colId) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) {
            setNewTaskCol(null);
            return;
        }

        // Parse tags from comma separated string
        const parsedTags = newTaskTags
            .split(',')
            .map(tag => tag.trim())
            .filter(tag => tag.length > 0);

        const newTask = {
            id: "t" + Date.now(),
            title: newTaskTitle,
            priority: "medium",
            tags: parsedTags,
            comments: 0,
            files: 0,
            dueDate: newTaskDueDate || "Not set",
            assignee: newTaskAssignee || "Unassigned"
        };

        setTasks(prev => ({
            ...prev,
            [colId]: [...prev[colId], newTask]
        }));

        // Reset form
        setNewTaskTitle("");
        setNewTaskTags("");
        setNewTaskAssignee("");
        setNewTaskDueDate("");
        setNewTaskCol(null);
    };

    const cancelAddTask = () => {
        setNewTaskTitle("");
        setNewTaskTags("");
        setNewTaskAssignee("");
        setNewTaskDueDate("");
        setNewTaskCol(null);
    };

    const moveTask = (taskId, sourceColId, targetColId) => {
        if (sourceColId === targetColId) return;
        setTasks(prev => {
            const sourceList = [...prev[sourceColId]];
            const taskIndex = sourceList.findIndex(t => t.id === taskId);
            if (taskIndex === -1) return prev;

            const [task] = sourceList.splice(taskIndex, 1);

            return {
                ...prev,
                [sourceColId]: sourceList,
                [targetColId]: [...prev[targetColId], task]
            };
        });
    };

    const deleteTask = (taskId, colId) => {
        setTasks(prev => ({
            ...prev,
            [colId]: prev[colId].filter(t => t.id !== taskId)
        }));
        setOpenMenuId(null);
    };

    const startEditing = (task) => {
        setEditingTaskId(task.id);
        setEditingTaskTitle(task.title);
        setEditingTaskTags(task.tags.join(", "));
        setEditingTaskAssignee(task.assignee === "Unassigned" ? "" : task.assignee);
        setEditingTaskDueDate(task.dueDate === "Not set" ? "" : task.dueDate);
        setEditingTaskPriority(task.priority);
        setOpenMenuId(null);
    };

    const saveEditTask = (taskId, colId, e) => {
        if (e) e.preventDefault();
        if (!editingTaskTitle.trim()) return;

        const parsedTags = editingTaskTags
            .split(',')
            .map(tag => tag.trim())
            .filter(tag => tag.length > 0);

        setTasks(prev => ({
            ...prev,
            [colId]: prev[colId].map(t =>
                t.id === taskId ? {
                    ...t,
                    title: editingTaskTitle,
                    tags: parsedTags,
                    assignee: editingTaskAssignee || "Unassigned",
                    dueDate: editingTaskDueDate || "Not set",
                    priority: editingTaskPriority
                } : t
            )
        }));
        setEditingTaskId(null);
    };

    const cancelEditing = () => {
        setEditingTaskId(null);
    };

    // Drag and Drop Handlers
    const handleDragStart = (e, taskId, sourceColId) => {
        e.dataTransfer.setData("taskId", taskId);
        e.dataTransfer.setData("sourceColId", sourceColId);
        e.currentTarget.style.opacity = "0.4";
    };

    const handleDragEnd = (e) => {
        e.currentTarget.style.opacity = "1";
        setDragOverCol(null);
    };

    const handleDragOver = (e, colId) => {
        e.preventDefault();
        if (dragOverCol !== colId) {
            setDragOverCol(colId);
        }
    };

    const handleDrop = (e, targetColId) => {
        e.preventDefault();
        setDragOverCol(null);
        const taskId = e.dataTransfer.getData("taskId");
        const sourceColId = e.dataTransfer.getData("sourceColId");

        if (sourceColId && taskId && sourceColId !== targetColId) {
            moveTask(taskId, sourceColId, targetColId);
        }
    };

    return (
        <div className="flex-1 overflow-x-auto flex flex-col h-full bg-slate-50 relative">
            <div className="p-8 flex items-center justify-between border-b border-slate-200 bg-white shadow-sm z-10 shrink-0">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 mb-2">Adyant Launch MVP</h1>
                    <div className="flex items-center gap-4 text-sm text-slate-500">
                        <span className="flex items-center gap-2 font-medium text-emerald-600"><CheckCircle2 className="w-4 h-4" /> 20% Completed</span>
                        <span className="text-slate-300">|</span>
                        <span className="flex items-center gap-2">Due in 5 days</span>
                        <div className="ml-4 flex -space-x-2">
                            <div className="w-7 h-7 rounded-full border-2 border-white bg-blue-500 flex items-center justify-center text-[10px] font-bold text-white z-20">N</div>
                            <div className="w-7 h-7 rounded-full border-2 border-white bg-teal-500 flex items-center justify-center text-[10px] font-bold text-white z-10">A</div>
                            <div className="w-7 h-7 rounded-full border-2 border-white bg-rose-500 flex items-center justify-center text-[10px] font-bold text-white z-0">+3</div>
                        </div>
                    </div>
                </div>

                <div className="flex gap-3">
                    <button className="bg-white hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-lg text-sm transition-all border border-slate-200 font-medium flex items-center gap-2 shadow-sm">
                        Filter <ArrowRight className="w-4 h-4 rotate-90" />
                    </button>
                    <button
                        onClick={() => setNewTaskCol('todo')}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm shadow-sm transition-all font-medium flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" /> New Task
                    </button>
                </div>
            </div>

            <div className="flex-1 flex gap-6 p-8 overflow-x-auto relative z-10 items-start">
                {columns.map(col => (
                    <div
                        key={col.id}
                        className="min-w-[320px] max-w-[320px] flex flex-col gap-4"
                        onDragOver={(e) => handleDragOver(e, col.id)}
                        onDragLeave={() => setDragOverCol(null)}
                        onDrop={(e) => handleDrop(e, col.id)}
                    >
                        <div className="flex items-center justify-between mb-2">
                            <h3 className={cn("font-medium flex items-center gap-2", col.color)}>
                                <span className="w-2 h-2 rounded-full currentColor bg-current"></span>
                                {col.title} <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full text-xs font-semibold">{tasks[col.id].length}</span>
                            </h3>
                            <button
                                onClick={() => setNewTaskCol(col.id)}
                                className="text-slate-400 hover:text-slate-600"
                            >
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>

                        <div className={cn(
                            "flex flex-col gap-3 min-h-[150px] transition-colors rounded-xl p-1 -m-1",
                            dragOverCol === col.id ? "bg-slate-200/50" : ""
                        )}>
                            {tasks[col.id].map(task => {
                                if (editingTaskId === task.id) {
                                    return (
                                        <form key={task.id} onSubmit={(e) => saveEditTask(task.id, col.id, e)} className="bg-white border text-sm border-blue-300 ring-2 ring-blue-100 rounded-xl p-3 shadow-sm flex flex-col gap-3">
                                            <input
                                                type="text"
                                                autoFocus
                                                placeholder="Task title..."
                                                value={editingTaskTitle}
                                                onChange={(e) => setEditingTaskTitle(e.target.value)}
                                                className="w-full text-sm outline-none placeholder:text-slate-400 font-medium text-slate-800"
                                            />
                                            <input
                                                type="text"
                                                placeholder="Tags (comma separated)..."
                                                value={editingTaskTags}
                                                onChange={(e) => setEditingTaskTags(e.target.value)}
                                                className="w-full text-xs outline-none placeholder:text-slate-400 bg-slate-50 border border-slate-200 p-2 rounded-md focus:border-blue-400"
                                            />
                                            <div className="flex gap-2">
                                                <div className="flex-1">
                                                    <select
                                                        value={editingTaskAssignee}
                                                        onChange={(e) => setEditingTaskAssignee(e.target.value)}
                                                        className="w-full text-xs outline-none text-slate-600 bg-slate-50 border border-slate-200 p-2 rounded-md focus:border-blue-400 cursor-pointer"
                                                    >
                                                        <option value="">Unassigned</option>
                                                        <option value="NR">Navneet</option>
                                                        <option value="A">Avesh</option>
                                                        <option value="Alok">Alok</option>
                                                        <option value="K">Kirti</option>
                                                        <option value="I">Iva</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <div className="flex-1">
                                                    <select
                                                        value={editingTaskPriority}
                                                        onChange={(e) => setEditingTaskPriority(e.target.value)}
                                                        className="w-full text-xs outline-none text-slate-600 bg-slate-50 border border-slate-200 p-2 rounded-md focus:border-blue-400 cursor-pointer"
                                                    >
                                                        <option value="low">Low</option>
                                                        <option value="medium">Medium</option>
                                                        <option value="high">High</option>
                                                        <option value="urgent">Urgent</option>
                                                    </select>
                                                </div>
                                                <div className="flex-1 relative">
                                                    <input
                                                        type="text"
                                                        placeholder="Due... (e.g. Tomorrow)"
                                                        value={editingTaskDueDate}
                                                        onChange={(e) => setEditingTaskDueDate(e.target.value)}
                                                        className="w-full text-xs outline-none placeholder:text-slate-400 bg-slate-50 border border-slate-200 p-2 rounded-md focus:border-blue-400"
                                                    />
                                                </div>
                                            </div>
                                            <div className="flex justify-end gap-2 mt-1">
                                                <button type="button" onClick={cancelEditing} className="text-xs text-slate-500 hover:text-slate-700 px-2 py-1">Cancel</button>
                                                <button type="submit" disabled={!editingTaskTitle.trim()} className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed">Save</button>
                                            </div>
                                        </form>
                                    );
                                }

                                return (
                                    <div
                                        key={task.id}
                                        draggable
                                        onDragStart={(e) => handleDragStart(e, task.id, col.id)}
                                        onDragEnd={handleDragEnd}
                                        className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow transition-shadow group cursor-grab active:cursor-grabbing"
                                    >
                                        <div className="flex justify-between items-start mb-3">
                                            <div className="flex gap-2 flex-wrap min-h-6">
                                                {task.tags.map(tag => (
                                                    <span key={tag} className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-slate-100 text-slate-500">{tag}</span>
                                                ))}
                                            </div>

                                            <div className="relative">
                                                <button
                                                    onClick={() => setOpenMenuId(openMenuId === task.id ? null : task.id)}
                                                    className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-md hover:bg-slate-100"
                                                >
                                                    <MoreHorizontal className="w-4 h-4" />
                                                </button>

                                                {openMenuId === task.id && (
                                                    <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-slate-200 shadow-lg rounded-xl z-50 overflow-hidden py-1">
                                                        <button
                                                            onClick={() => startEditing(task)}
                                                            className="w-full text-left px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                                                        >
                                                            <Edit3 className="w-3.5 h-3.5" /> Edit Task
                                                        </button>
                                                        <div className="h-px bg-slate-100 my-1"></div>
                                                        <button
                                                            onClick={() => deleteTask(task.id, col.id)}
                                                            className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5" /> Delete Task
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <h4 className="text-sm font-medium text-slate-800 mb-2">{task.title}</h4>

                                        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                                            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                                                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                                {task.dueDate}
                                            </div>
                                            {task.assignee !== "Unassigned" && (
                                                <div className="w-6 h-6 rounded-full bg-blue-100 border border-blue-200 text-blue-700 flex items-center justify-center text-[9px] font-bold" title={`Assigned to ${task.assignee}`}>
                                                    {task.assignee}
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex justify-between items-center">
                                            <div className={cn("text-xs px-2 py-0.5 rounded-full border border-slate-200 bg-slate-50 text-slate-600", PriorityColors[task.priority])}>
                                                {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                                            </div>

                                            <div className="flex items-center gap-3 text-slate-400 text-xs">
                                                {task.comments > 0 && <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" />{task.comments}</span>}
                                                {task.files > 0 && <span className="flex items-center gap-1"><Paperclip className="w-3 h-3" />{task.files}</span>}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}

                            {newTaskCol === col.id && (
                                <form onSubmit={(e) => handleAddTask(e, col.id)} className="bg-white border text-sm border-blue-300 ring-2 ring-blue-100 rounded-xl p-3 shadow-sm flex flex-col gap-3">
                                    <input
                                        type="text"
                                        autoFocus
                                        placeholder="Task title..."
                                        value={newTaskTitle}
                                        onChange={(e) => setNewTaskTitle(e.target.value)}
                                        className="w-full text-sm outline-none placeholder:text-slate-400 font-medium text-slate-800"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Tags (comma separated)..."
                                        value={newTaskTags}
                                        onChange={(e) => setNewTaskTags(e.target.value)}
                                        className="w-full text-xs outline-none placeholder:text-slate-400 bg-slate-50 border border-slate-200 p-2 rounded-md focus:border-blue-400"
                                    />
                                    <div className="flex gap-2">
                                        <div className="flex-1">
                                            <select
                                                value={newTaskAssignee}
                                                onChange={(e) => setNewTaskAssignee(e.target.value)}
                                                className="w-full text-xs outline-none text-slate-600 bg-slate-50 border border-slate-200 p-2 rounded-md focus:border-blue-400 cursor-pointer"
                                            >
                                                <option value="">Unassigned</option>
                                                <option value="NR">Navneet</option>
                                                <option value="A">Avesh</option>
                                                <option value="Alok">Alok</option>
                                                <option value="K">Kirti</option>
                                                <option value="I">Iva</option>
                                            </select>
                                        </div>
                                        <div className="flex-1 relative">
                                            <input
                                                type="text"
                                                placeholder="Due... (e.g. Tomorrow)"
                                                value={newTaskDueDate}
                                                onChange={(e) => setNewTaskDueDate(e.target.value)}
                                                className="w-full text-xs outline-none placeholder:text-slate-400 bg-slate-50 border border-slate-200 p-2 rounded-md focus:border-blue-400"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex justify-end gap-2 mt-1">
                                        <button type="button" onClick={cancelAddTask} className="text-xs text-slate-500 hover:text-slate-700 px-2 py-1">Cancel</button>
                                        <button type="submit" disabled={!newTaskTitle.trim()} className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed">Save Task</button>
                                    </div>
                                </form>
                            )}

                            <button
                                onClick={() => setNewTaskCol(col.id)}
                                className="h-10 w-full mt-2 border border-dashed border-slate-300 rounded-xl text-slate-500 hover:text-slate-700 hover:border-slate-400 hover:bg-slate-50 transition-all flex items-center justify-center gap-2 text-sm font-medium"
                            >
                                <Plus className="w-4 h-4" /> Add Task
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
