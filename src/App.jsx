import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { isDayAccessible, VALENTINE_DAYS } from './utils/dateUtils';
import Home from './pages/Home';
import RoseDay from './pages/RoseDay';
import ProposeDay from './pages/ProposeDay';
import ChocolateDay from './pages/ChocolateDay';
import TeddyDay from './pages/TeddyDay';
import PromiseDay from './pages/PromiseDay';
import HugDay from './pages/HugDay';
import KissDay from './pages/KissDay';
import ValentineDay from './pages/ValentineDay';

// Protected route component
const ProtectedRoute = ({ dayId, children }) => {
  const day = VALENTINE_DAYS.find(d => d.id === dayId);
  
  if (!day) {
    return <Navigate to="/" replace />;
  }
  
  if (!isDayAccessible(day.date)) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route 
          path="/day/rose" 
          element={
            <ProtectedRoute dayId="rose">
              <RoseDay />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/day/propose" 
          element={
            <ProtectedRoute dayId="propose">
              <ProposeDay />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/day/chocolate" 
          element={
            <ProtectedRoute dayId="chocolate">
              <ChocolateDay />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/day/teddy" 
          element={
            <ProtectedRoute dayId="teddy">
              <TeddyDay />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/day/promise" 
          element={
            <ProtectedRoute dayId="promise">
              <PromiseDay />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/day/hug" 
          element={
            <ProtectedRoute dayId="hug">
              <HugDay />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/day/kiss" 
          element={
            <ProtectedRoute dayId="kiss">
              <KissDay />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/day/valentine" 
          element={
            <ProtectedRoute dayId="valentine">
              <ValentineDay />
            </ProtectedRoute>
          } 
        />
        
        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
