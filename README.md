<<<<<<< HEAD
# Hospital Patient Management System

## 📋 Project Overview

A comprehensive web-based Hospital Patient Management System demonstrating the practical application of **Data Structures and Algorithms (DSA)** in real-world scenarios. This project implements **Queue** and **Priority Queue** data structures to efficiently manage patient flow in a hospital setting.

### 🎯 Academic Objectives

- Demonstrate practical implementation of Queue (FIFO) data structure
- Showcase Priority Queue for priority-based patient management
- Analyze time complexity of various operations
- Build a complete full-stack application with DSA at its core

---

## 🏥 Problem Statement

Hospitals need an efficient system to manage patient queues where:

1. **Emergency patients** must be prioritized based on severity level
2. **Normal patients** should be served in order of arrival (FIFO)
3. The system must handle both patient types efficiently
4. Real-time updates and statistics are essential

### Why This Solution?

**Queue for Normal Patients:**
- Ensures fairness through First-In-First-Out ordering
- O(1) time complexity for adding and serving patients
- Simple and efficient for non-priority scenarios

**Priority Queue for Emergency Patients:**
- Automatically sorts patients by severity level
- Ensures critical patients are served first
- O(log n) time complexity maintains efficiency even with many patients

---

## 🔧 System Architecture

```
┌─────────────────────────────────────────────────────┐
│                   Frontend Layer                     │
│  ┌──────────┐  ┌──────────┐  ┌──────────────────┐  │
│  │  HTML    │  │   CSS    │  │   JavaScript     │  │
│  │ Structure│  │  Styling │  │  User Interface  │  │
│  └──────────┘  └──────────┘  └──────────────────┘  │
└────────────────────┬────────────────────────────────┘
                     │ HTTP/REST API
                     │ (Fetch API)
┌────────────────────▼────────────────────────────────┐
│                  Backend Layer                       │
│              Python Flask Server                     │
│  ┌──────────────────────────────────────────────┐  │
│  │           Data Structures (DSA)              │  │
│  │  ┌────────────────┐  ┌──────────────────┐   │  │
│  │  │ Normal Queue   │  │ Priority Queue   │   │  │
│  │  │ (deque)        │  │ (heapq)          │   │  │
│  │  │ FIFO Order     │  │ Severity-based   │   │  │
│  │  └────────────────┘  └──────────────────┘   │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

---

## 📊 Data Structures Used

### 1. Queue (Normal Patients) - `collections.deque`

**Implementation:**
```python
from collections import deque
normal_queue = deque()
```

**Operations:**
- **Enqueue (Add):** `normal_queue.append(patient)` - O(1)
- **Dequeue (Serve):** `normal_queue.popleft()` - O(1)
- **View:** Iterate through queue - O(n)

**Why deque?**
- Double-ended queue optimized for fast append and pop operations
- O(1) time complexity for both ends
- Perfect for FIFO queue implementation

### 2. Priority Queue (Emergency Patients) - `heapq`

**Implementation:**
```python
import heapq
emergency_heap = []
heapq.heappush(emergency_heap, patient)
```

**Operations:**
- **Insert:** `heapq.heappush(heap, patient)` - O(log n)
- **Extract Max:** `heapq.heappop(heap)` - O(log n)
- **View:** Access heap elements - O(n)

**Why heapq?**
- Min-heap implementation (inverted for max-heap behavior)
- Automatically maintains priority ordering
- Efficient O(log n) operations for insertion and removal
- Guarantees highest priority patient is always served first

---

## ⚙️ Time Complexity Analysis

| Operation | Normal Queue | Emergency Queue | Overall |
|-----------|--------------|-----------------|---------|
| Add Patient | O(1) | O(log n) | O(log n) |
| Serve Next | O(1) | O(log n) | O(log n) |
| View List | O(n) | O(n) | O(n) |
| Get Stats | O(1) | O(1) | O(1) |

**Space Complexity:** O(n) where n is the total number of patients

---

## 🚀 Installation & Setup

### Prerequisites

- Python 3.7 or higher
- Modern web browser (Chrome, Firefox, Edge)
- pip (Python package manager)

### Step 1: Install Dependencies

```bash
cd "d:\hospital patient managment system"
pip install -r requirements.txt
```

### Step 2: Start the Backend Server

```bash
python backend.py
```

You should see:
```
============================================================
Hospital Patient Management System - Backend Server
============================================================

Data Structures Used:
1. Queue (deque) - Normal Patients (FIFO)
2. Priority Queue (heapq) - Emergency Patients (Priority-based)

Time Complexity:
- Add Normal Patient: O(1)
- Add Emergency Patient: O(log n)
- Serve Next: O(log n) for emergency, O(1) for normal
- View Waiting List: O(n)

Server running on http://localhost:5000
============================================================
```

### Step 3: Open the Frontend

Open `index.html` in your web browser:
- **Option 1:** Double-click `index.html`
- **Option 2:** Right-click → Open with → Your browser
- **Option 3:** Drag and drop into browser window

---

## 📖 Usage Guide

### Adding Patients

1. **Normal Patient:**
   - Enter patient name and age
   - Select "Normal" as patient type
   - Click "Add Patient"
   - Patient added to normal queue (FIFO)

2. **Emergency Patient:**
   - Enter patient name and age
   - Select "Emergency" as patient type
   - Enter severity level (1-10, where 10 is most critical)
   - Click "Add Patient"
   - Patient added to priority queue

### Serving Patients

Click "Serve Next Patient" button:
- System automatically checks emergency queue first
- If emergency patients exist, serves highest severity
- If no emergency patients, serves next normal patient (FIFO)
- Displays confirmation message with patient details

### Viewing Waiting Lists

Click "View Waiting List" to:
- Refresh and display all waiting patients
- See emergency patients sorted by severity
- See normal patients in arrival order
- View real-time statistics

---

## 🎨 Features

### Core Features
✅ Add patients (Normal/Emergency)
✅ Priority-based serving (Emergency first)
✅ FIFO queue for normal patients
✅ Real-time waiting list display
✅ Live statistics dashboard
✅ Form validation and error handling

### Technical Features
✅ RESTful API architecture
✅ Responsive design (mobile-friendly)
✅ Professional hospital theme
✅ Smooth animations and transitions
✅ Auto-refresh every 10 seconds
✅ Comprehensive error messages

---

## 🧪 Testing Scenarios

### Test Case 1: Normal Patient FIFO
1. Add 3 normal patients: Alice, Bob, Charlie
2. Click "Serve Next" three times
3. **Expected:** Served in order: Alice → Bob → Charlie

### Test Case 2: Emergency Priority
1. Add 2 normal patients
2. Add 1 emergency patient (severity 8)
3. Click "Serve Next"
4. **Expected:** Emergency patient served first

### Test Case 3: Multiple Emergency Patients
1. Add emergency patient A (severity 5)
2. Add emergency patient B (severity 9)
3. Add emergency patient C (severity 7)
4. Click "Serve Next" three times
5. **Expected:** Served in order: B (9) → C (7) → A (5)

### Test Case 4: Empty Queue
1. Ensure all queues are empty
2. Click "Serve Next"
3. **Expected:** Error message "No patients waiting"

### Test Case 5: Form Validation
1. Try submitting without name
2. Try age > 150 or < 1
3. Try emergency without severity
4. **Expected:** Validation errors displayed

---

## 📁 Project Structure

```
hospital patient managment system/
│
├── backend.py              # Python Flask server with DSA logic
├── index.html              # Frontend structure
├── style.css               # Professional hospital theme
├── script.js               # Frontend logic and API calls
├── requirements.txt        # Python dependencies
└── README.md              # This file
```

---

## 🔬 DSA Concepts Demonstrated

### 1. Queue (FIFO)
- **Concept:** First In First Out data structure
- **Real-world Application:** Normal patient waiting line
- **Implementation:** Python `collections.deque`
- **Key Operations:** append() for enqueue, popleft() for dequeue

### 2. Priority Queue (Heap)
- **Concept:** Elements served based on priority, not arrival time
- **Real-world Application:** Emergency room triage
- **Implementation:** Python `heapq` (min-heap)
- **Key Operations:** heappush() for insert, heappop() for extract

### 3. Time Complexity
- Understanding Big O notation
- Analyzing algorithm efficiency
- Trade-offs between different data structures

### 4. Algorithm Design
- Choosing appropriate data structures
- Optimizing for specific use cases
- Balancing time and space complexity

---

## 🎓 Learning Outcomes

After completing this project, you will understand:

1. **Practical DSA Application:** How data structures solve real problems
2. **Queue Implementation:** FIFO ordering and its applications
3. **Priority Queue:** Heap-based priority management
4. **Time Complexity:** Analyzing and optimizing algorithms
5. **Full-Stack Development:** Connecting frontend and backend
6. **API Design:** RESTful architecture principles
7. **User Experience:** Building intuitive interfaces

---

## 🛠️ Technology Stack

### Backend
- **Language:** Python 3.x
- **Framework:** Flask (lightweight web framework)
- **Data Structures:** collections.deque, heapq
- **CORS:** Flask-CORS for cross-origin requests

### Frontend
- **Structure:** HTML5 (semantic elements)
- **Styling:** CSS3 (custom design system)
- **Logic:** Vanilla JavaScript (ES6+)
- **API Communication:** Fetch API

---

## 📝 API Endpoints

### 1. Add Patient
- **Endpoint:** `POST /add_patient`
- **Body:** `{ name, age, patient_type, severity? }`
- **Returns:** Success message and patient details

### 2. Serve Next Patient
- **Endpoint:** `GET /serve_next`
- **Returns:** Served patient details and queue type

### 3. Get Waiting List
- **Endpoint:** `GET /waiting_list`
- **Returns:** All emergency and normal patients

### 4. Get Statistics
- **Endpoint:** `GET /stats`
- **Returns:** Queue counts and totals

### 5. Clear Queues
- **Endpoint:** `POST /clear_queues`
- **Returns:** Success confirmation

---

## 🎯 Future Enhancements

- Add patient history and records
- Implement user authentication
- Add database persistence (SQLite/PostgreSQL)
- Generate reports and analytics
- Add appointment scheduling
- Implement notification system
- Multi-language support

---

## 🤝 Contributing

This is an academic project demonstrating DSA concepts. Feel free to:
- Suggest improvements
- Report bugs
- Add new features
- Enhance documentation

---

## 📄 License

This project is created for educational purposes as part of a Data Structures and Algorithms course.

---

## 👨‍💻 Author

**DSA Course Project**
Hospital Patient Management System
Demonstrating Queue and Priority Queue Implementation

---

## 📞 Support

For questions or issues:
1. Check the documentation above
2. Review the code comments
3. Test with the provided scenarios
4. Verify backend is running on port 5000

---

## 🎉 Conclusion

This Hospital Patient Management System successfully demonstrates the practical application of fundamental data structures in solving real-world problems. The project showcases:

- **Efficient queue management** using appropriate data structures
- **Time complexity optimization** for critical operations
- **Full-stack development** skills with clean architecture
- **User-centric design** with professional UI/UX

The system proves that understanding DSA is crucial for building efficient, scalable applications that solve real problems in healthcare and beyond.

---

**Thank you for exploring this project! 🏥**
=======
# hpms
>>>>>>> b39062a32bcc7ae293b10b74fc1ca442858038d8
