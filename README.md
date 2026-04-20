# ProGen Lab Portfolio

This is a modern, responsive, 3D-animated portfolio designed for the ProGen Lab AI & Data Science team from Sri Shakthi Institute of Engineering and Technology.

## 🚀 How to Run the Website Locally

This project is built using:
* **React 18**
* **Vite** (Dev Server and Bundler)
* **Three.js & React Three Fiber** (for the 3D background shapes)
* **Framer Motion** (for smooth scroll animations)

### Prerequisites
You need to have **Node.js** installed on your computer. If you have not installed it yet, please download it from [Node.js Official Website](https://nodejs.org/).

### Steps

1. **Open your Terminal (or PowerShell / CMD).**
2. **Navigate** to your project folder:
   ```bash
   cd d:\projects\portfolio
   ```
3. **Install Dependencies** (you only need to do this once):
   ```bash
   npm install
   ```
4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
5. **View the Website**: 
   Once the server starts running, it will give you a local URL (usually `http://localhost:5173`). Ctrl+Click on that link, or paste it into your browser.

## 📂 Project Structure Overview
* `public/` - Contains static assets like `volvo.txt` and all the `event-photos`.
* `src/components/` - Contains the React components (`AboutUs`, `Projects`, `Achievements`, etc).
* `src/index.css` - Contains CSS Variables defining your Light & Dark themes, as well as layout styling.

If you add new photos to the `public/event-photos` folder, just update the array inside `src/components/Achievements.jsx` to have them automatically appear in the gallery slider!
