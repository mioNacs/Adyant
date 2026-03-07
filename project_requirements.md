# Adyant - Project Requirements & Architecture

> **USP**: AI-powered project management with Generative UI — the AI doesn't just respond with text, it responds with interactive UI components for task management.

---

## 1. Core Features

### Must Have
- [ ] User authentication (Email/Password + Google + GitHub OAuth)
- [ ] Create and manage projects
- [ ] Create, edit, delete tasks
- [ ] Task assignment (self or unassigned)
- [ ] Task status management (To Do, In Progress, Review, Done)
- [ ] Due dates and priorities
- [ ] Project dashboard with task overview
- [ ] Invite members via link (expires in 3 days)
- [ ] Role management (Owner/Admin/Member/Viewer)
- [ ] Activity log with time filters

### Should Have
- [ ] Comments on tasks
- [ ] File attachments
- [ ] Labels/tags for tasks
- [ ] Sprint/milestone grouping
- [ ] Activity log/history
- [ ] Search and filter tasks

### Future Enhancements
| Feature | Description |
|---------|-------------|
| **Time Tracking** | Log hours spent on tasks, generate timesheets |
| **Calendar View** | Visualize tasks/deadlines on a calendar |
| **Gantt Chart** | Timeline view showing task dependencies and progress |
| **Export Reports** | Download project progress as PDF/CSV for stakeholders |

---

## 2. AI Features (Tambo AI SDK)

### Why Tambo?
✅ Built specifically for Generative UI in React/Next.js
✅ 500 free API calls included
✅ Supports multiple LLM providers (OpenAI, Anthropic, Google)
✅ Built-in message history management
✅ MCP-native for database/API integration

### AI Capabilities
| Feature | Example Prompt | UI Response |
|---------|---------------|-------------|
| Create Task | "Add task: Build login page, due Friday" | Task card (success) |
| Edit Task | "Change priority of API task to high" | Updated task card |
| Query Tasks | "Show my pending tasks" | Filtered task list |
| Summarize | "How is the project going?" | Progress summary card |
| Contribution | "What has Navneet done this week?" | Stats card |
| Bulk Actions | "Mark all testing tasks as done" | Batch confirmation |

### AI Access Boundaries
- ✅ All tasks in current project
- ✅ Team member names and roles
- ✅ Task history and activity logs
- ❌ Other projects user isn't part of
- ❌ Other users' private AI chat history

---

## 3. User Roles & Permissions

| Role | AI Access | Create Tasks | Assign Tasks | Manage Members | Delete Project |
|------|-----------|--------------|--------------|----------------|----------------|
| **Owner** | Full | ✅ | To anyone | ✅ | ✅ |
| **Admin** | Full | ✅ | To anyone | ✅ | ❌ |
| **Member** | Full | ✅ | Self only | ❌ | ❌ |
| **Viewer** | Read-only | ❌ | ❌ | ❌ | ❌ |

> Viewer can use AI to query/summarize but cannot create or modify tasks.

---

## 4. Project Invitation System

### Option 1: Email Invite
```
1. Owner/Admin enters team member's email
2. System sends email with invite link
3. User clicks link → signs up/logs in → joins project
```

### Option 2: Invite Link
```
1. Owner/Admin generates invite link
2. Link shared via WhatsApp/Slack/etc.
3. New user clicks link → signs up/logs in → joins as Member
```

**Common rules:**
- Owner/Admin can change role after user joins
- Links auto-expire after 3 days

---

## 5. Project Structure

```
Project
├── Settings (name, description)
├── Members (with roles)
├── Tasks
│   ├── Title, Description, Type
│   ├── Assignee, Status, Priority
│   ├── Due Date, Labels
│   ├── Subtasks
│   ├── Comments
│   └── Activity History
├── Labels (project-wide)
├── Activity Log (filterable: week/month/year/all)
└── AI Chat History (private per user, deletable)
```

---

## 6. Task Structure

> Tasks are the core unit of work. Keep it simple—no complex categorization.

### Task Fields
| Field | Required | Notes |
|-------|----------|-------|
| Title | ✅ | |
| Type | ✅ | Default: Task |
| Status | ✅ | To Do → In Progress → Review → Done |
| Description | ❌ | Rich text |
| Priority | ❌ | Low / Medium / High / Urgent |
| Assignee | ❌ | Self or unassigned only for Members |
| Due Date | ❌ | |
| Labels | ❌ | Project-defined tags |
| Parent Task | ❌ | For subtasks |

---

## 7. History & AI Chat

### Activity Log
- Captures: task CRUD, status changes, assignments, comments
- **Filters**: Last week, Last month, Last year, All time

### AI Chat History
- **Private** per user per project
- Users can delete their own chat history
- Not visible to other team members

---

## 8. Database Schemas (MongoDB)

```javascript
// Users
{ _id, email, name, avatar, authProvider, passwordHash, createdAt }

// Projects
{ _id, name, description, ownerId, 
  members: [{ userId, role }],
  labels: [{ name, color }],
  inviteCode, inviteExpiry, createdAt, updatedAt }

// Tasks
{ _id, projectId, title, description,
  type: "feature|task|bug|improvement|subtask",
  status: "todo|in_progress|review|done",
  priority: "low|medium|high|urgent",
  assigneeId, creatorId, dueDate,
  labels: [], parentTaskId,
  createdAt, updatedAt }

// Comments
{ _id, taskId, userId, content, createdAt }

// Activity Log
{ _id, projectId, taskId, userId,
  action, details: {}, createdAt }

// AI Chat History
{ _id, projectId, userId,
  messages: [{ role, content, uiComponent, timestamp }] }
```

---

## 9. Authentication

| Method | Status |
|--------|--------|
| Email + Password | ✅ Included |
| Google OAuth | ✅ Included |
| GitHub OAuth | ✅ Included |

---

## 10. Hosting & Deployment

| Component | Platform |
|-----------|----------|
| Frontend (Next.js) | Vercel |
| Database (MongoDB) | MongoDB Atlas |
| Backend (Node.js) | **Render** or **Railway** (free tier available) |

> **Backend hosting options**:
> - **Render**: Free tier, auto-deploy from GitHub, easy setup
> - **Railway**: Free tier with $5 credit/month, great DX
> - **Vercel**: Can also host API routes if backend is simple

---

## 11. Team & Responsibilities

| Name | Focus Area |
|------|------------|
| **Navneet** | AI integration, Tambo SDK setup, generative UI architecture, core system design, code reviews |
| **Avesh** | Dashboard development, component integration, routing, team coordination, feature implementation |
| **Alok** | Backend & Database — MongoDB schemas, REST API endpoints, authentication system, activity logging, API testing |
| **Kirti** | UI Components — Reusable component library, task cards, forms, responsive layouts, styling system |
| **Iva** | Pages & Foundation — Landing page, auth pages, settings, documentation, testing, cross-team support |

> All team members contribute equally to the project's success. Everyone will gain full-stack experience through collaboration and code reviews.

---

## 12. Decisions Summary

| Decision | Choice |
|----------|--------|
| AI SDK | Tambo AI SDK (500 free calls) |
| Real-time updates | Not required |
| Platform | Web only |
| Invite system | Link-based, 3-day expiry |
| AI chat | Private per user |
| Auth methods | Email + Google + GitHub |
| Backend hosting | Render or Railway |

---

## Next Steps

1. Review and finalize this requirements document
2. Create implementation plan with component breakdown
3. Set up project repository and initial structure
4. Begin development in parallel tracks

