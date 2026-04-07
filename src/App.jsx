import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import BookTicket from './pages/BookTicket';
import FlightPage from './pages/FlightPage';
import TrainPage from './pages/TrainPage';
import BusPage from './pages/BusPage';
import PNRSearch from './pages/PNRSearch';
import LiveTrack from './pages/LiveTrack';
import UserAuth from './pages/UserAuth';
import Connect from './pages/Connect';

// Simple scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <main style={{ paddingTop: '80px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<BookTicket />} />
          <Route path="/book/flight" element={<FlightPage />} />
          <Route path="/book/train" element={<TrainPage />} />
          <Route path="/book/bus" element={<BusPage />} />
          <Route path="/pnr" element={<PNRSearch />} />
          <Route path="/track" element={<LiveTrack />} />
          <Route path="/user" element={<UserAuth />} />
          <Route path="/connect" element={<Connect />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
