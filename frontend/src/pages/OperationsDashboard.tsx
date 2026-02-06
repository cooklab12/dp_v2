import {
  Box,
  Container,
  Paper,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Stack,
  Alert,
  AlertTitle,
} from '@mui/material';
import {
  Refresh as RefreshIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { operationsApi } from '@/services/api';

const COLORS = ['#1976D2', '#00897B', '#FF9800', '#F44336'];

const OperationsDashboard = () => {
  const { data: dashboard, isLoading } = useQuery({
    queryKey: ['operations-dashboard'],
    queryFn: () => operationsApi.getDashboardMetrics(),
  });

  const getAlertIcon = (severity: string) => {
    switch (severity) {
      case 'CRITICAL': return <ErrorIcon sx={{ color: 'error.main' }} />;
      case 'HIGH': return <WarningIcon sx={{ color: 'warning.main' }} />;
      case 'MEDIUM': return <InfoIcon sx={{ color: 'info.main' }} />;
      case 'LOW': return <CheckCircleIcon sx={{ color: 'success.main' }} />;
      default: return <InfoIcon />;
    }
  };

  const getAlertColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL': return 'error';
      case 'HIGH': return 'warning';
      case 'MEDIUM': return 'info';
      case 'LOW': return 'success';
      default: return 'info';
    }
  };

  if (isLoading) {
    return (
      <Container maxWidth="xl" sx={{ py: 2 }}>
        <Typography variant="h4">Operations Dashboard</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', mb: 1 }}>
            Operations Dashboard
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Monitor data quality metrics and pipeline health
          </Typography>
        </Box>
        <Button variant="outlined" startIcon={<RefreshIcon />}>
          Refresh
        </Button>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                Total Rules
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {dashboard?.totalRules}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                Active Pipelines
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>
                {dashboard?.activePipelines}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                Quality Score
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'success.main' }}>
                {dashboard?.dataQualityScore}%
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                Failed Jobs (24h)
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'error.main' }}>
                {dashboard?.failedJobs24h}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        {/* Quality Trend Chart */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Data Quality Trend (Last 30 Days)
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={dashboard?.qualityTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="score" stroke="#1976D2" fill="#1976D2" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Rules by Status */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Rules by Status
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={Object.entries(dashboard?.rulesByStatus || {}).map(([name, value]) => ({ name, value }))}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(props: any) => `${props.name}: ${(props.percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {Object.entries(dashboard?.rulesByStatus || {}).map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Top Failed Rules */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Top Failed Rules
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Rule Name</TableCell>
                    <TableCell align="right">Failures</TableCell>
                    <TableCell align="right">Pass Rate</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {dashboard?.topFailedRules.slice(0, 5).map((rule: any) => (
                    <TableRow key={rule.id} hover>
                      <TableCell>{rule.name}</TableCell>
                      <TableCell align="right">
                        <Typography variant="body2" sx={{ color: 'error.main', fontWeight: 600 }}>
                          {rule.failCount}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body2" sx={{
                          color: rule.passRate >= 95 ? 'success.main' : 'error.main',
                          fontWeight: 600
                        }}>
                          {rule.passRate.toFixed(1)}%
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        {/* Pipeline Execution Times */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Pipeline Execution Times
            </Typography>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={dashboard?.pipelineExecutionTimes}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="avgTime" fill="#1976D2" name="Avg Time (ms)" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Recent Alerts */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Recent Alerts
            </Typography>
            <Stack spacing={1}>
              {dashboard?.recentAlerts.slice(0, 5).map((alert: any) => (
                <Alert
                  key={alert.id}
                  severity={getAlertColor(alert.severity) as any}
                  icon={getAlertIcon(alert.severity)}
                  action={!alert.acknowledged && (
                    <Button size="small" variant="outlined">
                      Acknowledge
                    </Button>
                  )}
                >
                  <AlertTitle>{alert.severity}</AlertTitle>
                  {alert.message} - {new Date(alert.timestamp).toLocaleString()}
                </Alert>
              ))}
            </Stack>
          </Paper>
        </Grid>

        {/* System Health */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              System Health
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={3}>
                <Card>
                  <CardContent>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Overall Status
                    </Typography>
                    <Chip
                      label={dashboard?.systemHealth.overall}
                      color={dashboard?.systemHealth.overall === 'HEALTHY' ? 'success' : 'error'}
                      sx={{ mt: 1 }}
                    />
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={9}>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>Services</Typography>
                <Grid container spacing={1}>
                  {dashboard?.systemHealth.services.map((service: any, idx: number) => (
                    <Grid item xs={6} md={4} key={idx}>
                      <Card variant="outlined">
                        <CardContent sx={{ py: 1, px: 1.5, '&:last-child': { pb: 1 } }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                              {service.name}
                            </Typography>
                            <Chip
                              label={service.status}
                              size="small"
                              color={service.status === 'UP' ? 'success' : 'error'}
                              sx={{ height: 20, fontSize: '0.7rem' }}
                            />
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default OperationsDashboard;
