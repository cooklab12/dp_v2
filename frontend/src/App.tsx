import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider, CssBaseline } from '@mui/material';
import Layout from './components/Layout';
import Explore from './pages/Explore';
import DataCatalog from './pages/DataCatalog';
import DataProfiling from './pages/DataProfiling';
import Marketplace from './pages/Marketplace';
import DataLineage from './pages/DataLineage';
import KnowledgeWiki from './pages/KnowledgeWiki';
import RulesQuality from './pages/RulesQuality';
import OperationsDashboard from './pages/OperationsDashboard';
import PipelineConfig from './pages/PipelineConfig';
import LegacyApps from './pages/LegacyApps';
import AccessRequests from './pages/AccessRequests';
import MyDashboard from './pages/MyDashboard';
import theme from './themes/theme';

// Create React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Explore />} />
              <Route path="catalog" element={<DataCatalog />} />
              <Route path="rules" element={<RulesQuality />} />
              <Route path="operations" element={<OperationsDashboard />} />
              <Route path="profiling" element={<DataProfiling />} />
              <Route path="marketplace" element={<Marketplace />} />
              <Route path="wiki" element={<KnowledgeWiki />} />
              <Route path="lineage" element={<DataLineage />} />
              <Route path="pipelines" element={<PipelineConfig />} />
              <Route path="legacy" element={<LegacyApps />} />
              <Route path="access" element={<AccessRequests />} />
              <Route path="dashboard" element={<MyDashboard />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
