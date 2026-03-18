import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "@/context/AppContext";
import { Dashboard } from "@/pages/Dashboard";
import { NewIncident } from "@/pages/NewIncident";
import { IncidentDetail } from "@/pages/IncidentDetail";
import { NotFound } from "@/pages/NotFound";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50">
          {/* Navbar */}
          <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-3">
            <a href="/" className="font-bold text-gray-900 text-lg">🚨 Incident Logger</a>
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">Internal Tool</span>
          </nav>

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/incidents/new" element={<NewIncident />} />
            <Route path="/incidents/:id" element={<IncidentDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;