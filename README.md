Task 3 – Web UI Frontend for Task Management Application
Overview

This project is a React 19 + TypeScript frontend for the Task Management backend (Task 1). It provides a user-friendly web interface to manage tasks that represent shell commands executed in Kubernetes pods.

Main Features:

Create new tasks

View all tasks

Search tasks by name or ID

Delete tasks

Run shell commands in tasks and view their output

The frontend uses Ant Design for UI components and accessibility.

Prerequisites

Node.js >= 18

npm >= 9

Backend (Task 1) running on http://localhost:8080

Setup Instructions
1. Start Backend

Navigate to your backend folder and run:

cd path\to\task1-backend
.\mvnw spring-boot:run


Ensure the backend is running by opening in a browser or using curl:

curl http://localhost:8080/tasks


You should see [] or the list of tasks.

2. Setup Frontend

Navigate to the frontend folder:

cd path\to/task3-frontend


Install dependencies:

npm install


Start the frontend server:

npm start


The UI will open at:

http://localhost:5174

Frontend Usage

Create Task

Fill in ID, Name, Owner, and Command.

Click Submit.

View All Tasks

Tasks are displayed in a table.

Search Task

Enter a task name or ID in the search bar.

Click Search.

Delete Task

Click Delete next to the task in the table.

Run Command

Click Run next to a task.

Output is displayed in the table under Task Executions

The screenshots are available in screenshots folder