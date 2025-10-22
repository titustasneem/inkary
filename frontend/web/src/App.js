import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { NotificationProvider } from './contexts/NotificationContext';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Stories from './pages/Stories';
import StoryDetail from './pages/StoryDetail';
import StoryEditor from './pages/StoryEditor';
import Profile from './pages/Profile';
import Library from './pages/Library';
import Notifications from './pages/Notifications';
import Search from './pages/Search';
import Settings from './pages/Settings';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NotificationProvider>
          <Router>
            <div className="App">
              <Routes>
                <Route path="/auth" element={<Auth />} />
                <Route path="/" element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="stories" element={<Stories />} />
                  <Route path="story/:id" element={<StoryDetail />} />
                  <Route path="write" element={<StoryEditor />} />
                  <Route path="edit/:id" element={<StoryEditor />} />
                  <Route path="profile/:userId" element={<Profile />} />
                  <Route path="library" element={<Library />} />
                  <Route path="notifications" element={<Notifications />} />
                  <Route path="search" element={<Search />} />
                  <Route path="settings" element={<Settings />} />
                </Route>
              </Routes>
            </div>
          </Router>
        </NotificationProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
