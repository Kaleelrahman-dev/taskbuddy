# TaskBuddy – Responsive Task Management Application

TaskBuddy is a modern task management application built using **Next.js 16**, **TypeScript**, **Firebase**, and **MUI**.  
It allows users to authenticate, create tasks, organize them with drag-and-drop, switch views, and track complete history activity.

---

# 📌 Overview of Implemented Features

## 1. 🔐 User Authentication

- Login using **Firebase Google Sign-In**.
- Secure user session handling.
- Auto-create user profile in Firestore.

## 2. 📝 Task Management

- Create, edit, delete tasks.
- Add description, category (work/personal/etc.), tags, and due dates.
- File attachment support via **Firebase Storage**.
- Mark tasks as completed or pending.

## 3. 🧩 Drag & Drop (Kanban Board)

- Tasks can be rearranged using **drag-and-drop** powered by `dnd-kit`.
- Move tasks across columns: **Todo → In Progress → Completed**.
- Smooth animations for sorting and dragging.

## 4. 🗂️ Board View & List View

- List view: simple sortable task list.
- Board view: Kanban-style layout.
- Toggle between views anytime.

## 5. 🔍 Filters & Search

- Filter tasks by:
  - Category
  - Tags
  - Date range
- Search tasks by title.
- Sorting based on due dates (ASC/DESC).

## 6. 📜 Task History / Activity Log

Every task maintains a detailed history:

- Created
- Updated
- Status changed
- Files added/removed
- Moved between categories
- Deleted

All entries include timestamp + user reference.

## 7. 🧺 Batch Actions

- Delete multiple tasks at once.
- Mark multiple tasks as complete.
- Bulk move tasks to another column.

## 8. 📱 Responsive UI

- Mobile-first design following the shared Figma layout.
- Fully responsive: mobile, tablet, desktop.
- Built using **MUI** responsive system.

## 9. ⚙️ Rendering Methods (Next.js)

- **CSR** for live task data with Firebase.
- **SSR** for protected routes.
- **SSG/ISR** for static content like Help/About.

---
