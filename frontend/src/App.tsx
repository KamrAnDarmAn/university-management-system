// import React, { useState, useEffect } from 'react';
// import { HomePage } from './components/HomePage';
// import { LoginPage } from './components/LoginPage';
// import { StudentDashboard } from './components/StudentDashboard';
// import { FacultyDashboard } from './components/FacultyDashboard';
// import { AdminDashboard } from './components/AdminDashboard';
// import { Toaster } from 'sonner';
//
// export type UserRole = 'STUDENT' | 'FACULTY' | 'ADMIN' | null;
// type Page = 'home' | 'login' | 'dashboard';
//
// export default function App() {
//   const [currentPage, setCurrentPage] = useState<Page>('home');
//   const [userRole, setUserRole] = useState<UserRole>(null);
//   const [isDarkMode, setIsDarkMode] = useState(false);
//
//   useEffect(() => {
//     // Check for saved theme preference
//     const savedTheme = localStorage.getItem('theme');
//     if (savedTheme === 'dark') {
//       setIsDarkMode(true);
//       document.documentElement.classList.add('dark');
//     }
//   }, []);
//
//   const toggleTheme = () => {
//     setIsDarkMode(!isDarkMode);
//     if (!isDarkMode) {
//       document.documentElement.classList.add('dark');
//       localStorage.setItem('theme', 'dark');
//     } else {
//       document.documentElement.classList.remove('dark');
//       localStorage.setItem('theme', 'light');
//     }
//   };
//
//   const handleLogin = (role: UserRole) => {
//     setUserRole(role);
//     setCurrentPage('dashboard');
//   };
//
//   const handleLogout = () => {
//     setUserRole(null);
//     setCurrentPage('home');
//   };
//
//   const renderCurrentPage = () => {
//     switch (currentPage) {
//       case 'home':
//         return (
//           <HomePage
//             onLoginClick={() => setCurrentPage('login')}
//             onThemeToggle={toggleTheme}
//             isDarkMode={isDarkMode}
//           />
//         );
//       case 'login':
//         return (
//           <LoginPage
//             onLogin={handleLogin}
//             onBack={() => setCurrentPage('home')}
//             isDarkMode={isDarkMode}
//             onThemeToggle={toggleTheme}
//           />
//         );
//       case 'dashboard':
//         if (userRole === 'STUDENT') {
//           return <StudentDashboard onLogout={handleLogout} isDarkMode={isDarkMode} onThemeToggle={toggleTheme} />;
//         } else if (userRole === 'FACULTY') {
//           return <FacultyDashboard onLogout={handleLogout} isDarkMode={isDarkMode} onThemeToggle={toggleTheme} />;
//         } else if (userRole === 'ADMIN') {
//           return <AdminDashboard onLogout={handleLogout} isDarkMode={isDarkMode} onThemeToggle={toggleTheme} />;
//         }
//         break;
//       default:
//         return(
//             <HomePage
//                 onLoginClick={() => setCurrentPage('login')}
//                 onThemeToggle={toggleTheme}
//                 isDarkMode={isDarkMode}
//            />
//         );
//     }
//   };
//
//   return (
//     <div className="min-h-screen bg-background text-foreground">
//       {renderCurrentPage()}
//       <Toaster />
//     </div>
//   );
// }

import { Route, Routes, useNavigate } from "react-router-dom";
import { LoginPage } from "./components/LoginPage";
import { HomePage } from "./components/HomePage";
import { useSession } from "./store/useSession";
import { AdminDashboard } from "./components/AdminDashboard";
import { FacultyDashboard } from "./components/FacultyDashboard";
import { StudentDashboard } from "./components/StudentDashboard";
import { useEffect } from "react";
import { ThemeProvider } from "@/components/theme-provider"

const App = () => {
  const navigate = useNavigate()
  const session = useSession(state => state)
  useEffect(() => {
    console.log(session.user)
    if (session.user) {
      switch (session.user.user.role) {
        case 'STUDENT':
          navigate('/student/dashboard')
          break;
        case 'FACULTY':
          navigate('/faculty/dashboard')
          break;
        case 'ADMIN':
          navigate('/admin/dashboard')
          break;
      }
    }
  }, [])
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">

    <Routes>
      <Route index element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />

      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
      <Route path="/student/dashboard" element={<StudentDashboard />} />

    </Routes>
    </ThemeProvider>
  )
}

export default App;