# Work Order Timeline (Gantt Chart)

A modern, interactive Gantt chart application built with **Angular 18+**, featuring **Standalone Components** and **Signals**. This application allows users to visualize work orders across different work centers, with capabilities to create, edit, and manage schedules with conflict detection.

## Features

* **Interactive Timeline:** Scrollable Gantt chart visualization.
* **Smart Views:** Toggle between **Day**, **Week**, and **Month** views.
* **Time Travel:** Automatically centers on "Today" but allows scrolling into the past and future.
* **CRUD Operations:**
    * **Create:** Click any empty grid cell to draft a new work order.
    * **Edit:** Click any existing bar to modify details.
    * **Validation:** Prevents scheduling conflicts (overlapping dates) within the same Work Center.
* **Modern Tech Stack:** Built using Angular Signals for reactive state management.

## Prerequisites

Ensure you have the following installed:

* **Node.js** (v18 or later recommended)
* **Angular CLI** (`npm install -g @angular/cli`)

## Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd work-order-timeline
    ```

2.  **Install dependencies:**
    This project relies on `@ng-bootstrap/ng-bootstrap` and `@ng-select/ng-select`.
    ```bash
    npm install
    ```

    *If you are starting from scratch, ensure you install the required UI libraries:*
    ```bash
    npm install @ng-bootstrap/ng-bootstrap @popperjs/core @ng-select/ng-select
    ```

3.  **Bootstrap Styling:**
    Ensure `bootstrap` is added to your global styles if not already present.
    ```bash
    npm install bootstrap
    ```
    *Add to `angular.json` styles array:*
    ```json
    "styles": [
      "node_modules/bootstrap/dist/css/bootstrap.min.css",
      "src/styles.scss"
    ]
    ```

## Running the Application

Run the development server:

```bash
ng serve
```
Navigate to `http://localhost:4200` in your browser.