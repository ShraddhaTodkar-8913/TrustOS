import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import FarmerOnboarding from "./pages/FarmerOnboarding";
import IdentityVerification from "./pages/IdentityVerification";
import FarmDetails from "./pages/FarmDetails";
import SoilAnalysis from "./pages/SoilAnalysis";
import ProfileConfirmation from "./pages/ProfileConfirmation";
import HistoricalData from "./pages/HistoricalData";
import CultivationPlanning from "./pages/CultivationPlanning";
import RiskMonitoringDashboard from "./pages/RiskMonitoringDashboard";
import PreventiveActionChecklist from "./pages/PreventiveActionChecklist";
import FieldAction from "./pages/FieldAction";
import HostHistory from "./pages/HostHistory";
import RecomendedActions from "./pages/RecomendedActions";
import RiskAssessment from "./pages/RiskAssessment";
import ConduciveDashboard from "./pages/ConduciveDashboard";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<FarmerOnboarding />} />
        <Route path="/identity" element={<IdentityVerification />} />
        <Route path="/plot-identification" element={<FarmDetails />} />
        <Route path="/report" element={<SoilAnalysis />} />
        <Route path="/soil-water-report" element={<SoilAnalysis />} />
        <Route path="/soil-report" element={<SoilAnalysis />} />
        <Route path="/cultivation-report" element={<CultivationPlanning />} />
        <Route path="/cultivation-water" element={<CultivationPlanning />} />
        <Route path="/confirmation" element={<ProfileConfirmation />} />
        <Route path="/crop-history" element={<HistoricalData />} />
        <Route path="/risk-monitoring" element={<RiskMonitoringDashboard />} />
        <Route path="/preventive-action" element={<PreventiveActionChecklist />} />
        <Route path="/field-action" element={<FieldAction />} />
        <Route path="/host-history" element={<HostHistory />} />
        <Route path="/recommended-actions" element={<RecomendedActions />} />
        <Route path="/risk-assessment" element={<RiskAssessment />} />
        <Route path="/conducive-dashboard" element={<ConduciveDashboard />} />

      </Routes>
    </BrowserRouter>
  );
};

export default App;