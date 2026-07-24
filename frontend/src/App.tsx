import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/layout/Layout';
import LandingPage from './pages/LandingPage';
import SubmitLeadPage from './pages/SubmitLeadPage';

// Lead Intelligence
import DashboardPage from './pages/DashboardPage';
import LeadsPage from './pages/LeadsPage';
import LeadDetailPage from './pages/LeadDetailPage';
import PipelinePage from './pages/PipelinePage';
import AnalyticsPage from './pages/AnalyticsPage';

// Sales Copilot
import AIAssistantPage from './pages/AIAssistantPage';
import ProposalsPage from './pages/ProposalsPage';
import MeetingsPage from './pages/MeetingsPage';
import TasksPage from './pages/TasksPage';

// Customer Success
import CustomersPage from './pages/CustomersPage';
import ProjectsPage from './pages/ProjectsPage';
import InvoicesPage from './pages/InvoicesPage';
import DocumentsPage from './pages/DocumentsPage';

// Revenue OS
import WorkflowBuilderPage from './pages/WorkflowBuilderPage';
import AIAgentsPage from './pages/AIAgentsPage';
import KnowledgeBasePage from './pages/KnowledgeBasePage';
import IntegrationsPage from './pages/IntegrationsPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: { fontSize: '14px' },
        }}
      />
      <Routes>
        {/* Public marketing site */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/submit" element={<SubmitLeadPage />} />

        {/* Internal app — with sidebar layout */}
        <Route path="/app" element={<Layout />}>
          <Route index element={<Navigate to="/app/dashboard" replace />} />

          {/* Lead Intelligence */}
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="leads" element={<LeadsPage />} />
          <Route path="leads/:id" element={<LeadDetailPage />} />
          <Route path="pipeline" element={<PipelinePage />} />
          <Route path="analytics" element={<AnalyticsPage />} />

          {/* Sales Copilot */}
          <Route path="assistant" element={<AIAssistantPage />} />
          <Route path="proposals" element={<ProposalsPage />} />
          <Route path="meetings" element={<MeetingsPage />} />
          <Route path="tasks" element={<TasksPage />} />

          {/* Customer Success */}
          <Route path="customers" element={<CustomersPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="invoices" element={<InvoicesPage />} />
          <Route path="documents" element={<DocumentsPage />} />

          {/* Revenue OS */}
          <Route path="workflows" element={<WorkflowBuilderPage />} />
          <Route path="agents" element={<AIAgentsPage />} />
          <Route path="knowledge" element={<KnowledgeBasePage />} />
          <Route path="integrations" element={<IntegrationsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
