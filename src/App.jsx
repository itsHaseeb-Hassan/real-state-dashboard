
import {  Routes, Route } from "react-router-dom";
import {DashboardLayout } from "./components/DashboardLayout"
import Dashboard from "./pages/Dashboard";
import Properties from "./pages/Properties";
import Agents from "./pages/Agents";
import Contacts from "./pages/Contact"
import NotFound from "./pages/NotFound";

const App = () => (
  <div>
        <DashboardLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/properties" element={<Properties />} />
            <Route path="/agents" element={<Agents />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </DashboardLayout>
        </div>
);

export default App;
