# Employee Generator Project

## Overview
This project is a simple **Express + MongoDB application** that allows you to generate 10 dummy employee records with unique names. The employees are stored in a MongoDB collection called `employees` in the `company` database.

The frontend displays a **button** to generate employees and a **table** to show them immediately.

---

## Features
- Clear the `employees` collection every time new data is generated.
- Generate 10 dummy employees with:
    - Name (unique)
    - Salary (random)
    - Programming Language (random)
    - City (random)
    - Manager status (random boolean)
- Display generated employees in a table on the frontend.
- Fully functional with MongoDB for persistent storage.

---

## Project Structure
│
├─ main.js # Express backend
├─ index.html # Frontend with button & table
├─ package.json # Node.js dependencies
├─ README.md # Project documentation


---

## Requirements
- Node.js (v14+ recommended)
- MongoDB (running locally on default port)

---

## Setup

1. **Clone or download the project**
2. **Install dependencies**:

```bash
npm install
