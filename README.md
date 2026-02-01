# Personal Productivity Hub

A unified dashboard for managing your daily tasks and tracking your personal finances.

## 🚀 How to Run this Website

If you restart your computer or close the terminal, follow these steps to start the website again:

1.  Open your Terminal (Command Prompt or PowerShell).
2.  Navigate to the project folder:
    ```bash
    cd "d:\Self Learning\Productivity"
    ```
    *(Tip: You can copy-paste the above command)*
3.  Run the start command:
    ```bash
    npm run dev
    ```
4.  Open your browser to the URL shown (usually **http://localhost:5173**).

## 🛠️ Technical Details

### Does it use a Database?
**No, it does not use a traditional external database** (like MySQL or MongoDB).

Instead, it uses **Local Storage**.
-   **What this means**: Your data (tasks and transactions) is saved directly in your web browser.
-   **Pros**: It's fast, private, and works offline. You don't need to install any database software.
-   **Cons**: If you clear your browser cache or switch to a different computer/browser, your data will not be there.

### Tech Stack
-   **Frontend**: React (via Vite)
-   **Styling**: Pure CSS (Glassmorphism design)
-   **Icons**: Lucide React
-   **Currency**: IDR (Indonesian Rupiah)

## ✨ Features
-   **Monthly Calendar**: Navigate between different months.
-   **Day Detail View**: Click any day to manage tasks and finances.
-   **Income/Expense Tracker**: Color-coded buttons and balance calculation.
-   **To-Do List**: Mark items as complete with visual strikethrough.
