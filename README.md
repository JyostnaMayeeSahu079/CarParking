# 🚖 Auto Cab Allocation System

A smart **React-based Auto Cab Allocation System** that automatically assigns the nearest available cab to a user using a **Greedy Algorithm**. The project also simulates live cab movement on a 2D grid and allows dynamic cab addition.

---

## 📌 Features

* ✅ Automatic nearest cab allocation
* ✅ Real-time cab movement simulation
* ✅ Dynamic cab addition
* ✅ Interactive 10x10 grid visualization
* ✅ User location tracking
* ✅ Available and busy cab indication
* ✅ Responsive UI using React

---

## 🛠️ Technologies Used

* ⚛️ React.js
* 🎨 CSS (Inline Styling)
* 🧠 Greedy Algorithm
* 📍 Euclidean Distance Formula

---

## 📂 Project Structure

```bash
src/
 ├── App.js
 ├── index.js
 └── styles.css (optional)
```

---

## 🚀 How It Works

1. User enters X and Y coordinates.
2. System calculates the nearest available cab.
3. Closest cab gets assigned automatically.
4. Cab starts moving step-by-step toward the user.
5. Once reached, cab becomes available again.

---

## 📐 Distance Formula Used

The system calculates distance using:

genui{"math_block_widget_always_prefetch_v2":{"content":"d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}"}}

---

## 🎮 Grid Symbols

| Symbol | Meaning         |
| ------ | --------------- |
| 📍     | User Location   |
| 🚖     | Available Cab   |
| 🚗     | Busy/Moving Cab |

---

## ▶️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone <your-repository-link>
```

### 2️⃣ Navigate to Project Folder

```bash
cd auto-cab-allocation
```

### 3️⃣ Install Dependencies

```bash
npm install
```

### 4️⃣ Run the Project

```bash
npm start
```

The app will run on:

```bash
http://localhost:3000
```

---

## 📸 Preview


<img width="300" height="300" alt="Screenshot 2026-05-28 121740" src="https://github.com/user-attachments/assets/5802e04a-6725-4f39-8539-d6bc62d2c9cc" />
<img width="300" height="300" alt="Screenshot 2026-05-28 121816" src="https://github.com/user-attachments/assets/868d77d9-d9d4-4965-8cbf-15fe011e37bf" />

<img width="300" height="300" alt="Screenshot 2026-05-28 121829" src="https://github.com/user-attachments/assets/183e1fe9-9c89-4b25-ac06-fdc6c39b0466" />

<img width="300" height="300" alt="Screenshot 2026-05-28 121842" src="https://github.com/user-attachments/assets/56a4c342-cba5-4404-b705-171d29734047" />


<img width="300" height="300" alt="Screenshot 2026-05-28 121912" src="https://github.com/user-attachments/assets/95d0138d-dc72-4d14-be9d-ce0bb2f49ae9" />



---

## ✨ Future Improvements

* 🔹 Authentication System
* 🔹 Google Maps Integration
* 🔹 Real GPS Tracking
* 🔹 Cab Booking History
* 🔹 Fare Calculation
* 🔹 Backend Integration (Node.js + MongoDB)
* 🔹 Driver Management System

---

## 🧠 Algorithm Used

### Greedy Algorithm

The system selects the cab with the minimum distance from the user location for faster allocation.

---

## 📚 Learning Outcomes

Through this project, you can learn:

* React Hooks (`useState`, `useEffect`)
* State Management
* Real-time UI Updates
* Grid-based Simulation
* Greedy Algorithms
* Component Rendering

---

## 👨‍💻 Author

**Jyostnamayee Sahu**

Computer Science Engineering Student

---

## 📄 License

This project is open-source and available under the MIT License.
