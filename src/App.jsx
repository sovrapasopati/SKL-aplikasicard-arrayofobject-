import { Routes, Route } from 'react-router-dom';
import SantriList from './components/SantriList';
import DetailPage from './pages/DetailPage';
import { daftarSantri } from './data/santriData';
import './App.css';

function HomePage() {
  return (
    <div className="app-wrapper">
      <div className="app-header">
        <h1 className="app-title">Dashboard Santri Teladan</h1>
      </div>
      <SantriList data={daftarSantri} />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/santri/:id" element={<DetailPage />} />
    </Routes>
  );
}

export default App;
