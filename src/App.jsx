import { BrowserRouter, Routes, Route } from 'react-router-dom';
import GuestHome from './pages/guest/GuestHome';
import RatingScreen from './pages/guest/RatingScreen';
import SmartCheck from './pages/guest/SmartCheck';
import VisitHistory from './pages/guest/VisitHistory';
import GuestLogin from './pages/guest/GuestLogin';
import ManagerPanel from './pages/manager/ManagerPanel';
import ManagerLogin from './pages/manager/ManagerLogin';
import ManagerProfile from './pages/manager/ManagerProfile';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GuestHome />} />
        <Route path="/rating" element={<RatingScreen />} />
        <Route path="/check" element={<SmartCheck />} />
        <Route path="/history" element={<VisitHistory />} />
        <Route path="/login" element={<GuestLogin />} />
        <Route path="/manager" element={<ManagerPanel />} />
        <Route path="/manager/login" element={<ManagerLogin />} />
        <Route path="/manager/profile" element={<ManagerProfile />} />
      </Routes>
    </BrowserRouter>
  );
}