import { useState } from 'react';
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
  Tab,
  Tabs,
  LinearProgress,
} from '@mui/material';
import {
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Pending as PendingIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import { qualityApi } from '@/services/api';
import { QualityRule } from '@/types/quality';

const RulesQuality = () => {
  const [tabValue, setTabValue] = useState(0);

  const { data: rules, isLoading: rulesLoading } = useQuery({
    queryKey: ['quality-rules'],
    queryFn: () => qualityApi.getAllRules(),
  });

  const { data: metrics } = useQuery({
    queryKey: ['quality-metrics'],
    queryFn: () => qualityApi.getQualityMetrics(),
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'success';
      case 'DRAFT': return 'default';
      case 'PENDING_REVIEW': return 'warning';
      case 'INACTIVE': return 'error';
      default: return 'info';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL': return 'error';
      case 'HIGH': return 'warning';
      case 'MEDIUM': return 'info';
      case 'LOW': return 'success';
      default: return 'default';
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', mb: 1 }}>
            Rules & Quality
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Create, manage, and monitor data quality rules
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />}>
          Create Rule
        </Button>
      </Box>

      {/* Metrics Cards */}
      {metrics && (
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                  Total Rules
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {metrics.totalRules}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                  Active Rules
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'success.main' }}>
                  {metrics.activeRules}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                  Avg Pass Rate
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {metrics.avgPassRate}%
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                  Executions (24h)
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {metrics.totalExecutions}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Main Content */}
      <Paper sx={{ borderRadius: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(_, newValue) => setTabValue(newValue)}
          sx={{ borderBottom: '1px solid', borderColor: 'divider', px: 2 }}
        >
          <Tab label="All Rules" />
          <Tab label="Active" />
          <Tab label="Draft" />
          <Tab label="Pending Review" />
        </Tabs>

        {rulesLoading ? (
          <Box sx={{ p: 3 }}>
            <LinearProgress />
          </Box>
        ) : (
          <Box sx={{ p: 2 }}>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Rule Name</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell>Target</TableCell>
                    <TableCell>Severity</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Pass Rate</TableCell>
                    <TableCell align="right">Failed Records</TableCell>
                    <TableCell>Last Run</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rules?.filter((rule: QualityRule) => {
                    if (tabValue === 0) return true;
                    if (tabValue === 1) return rule.status === 'ACTIVE';
                    if (tabValue === 2) return rule.status === 'DRAFT';
                    if (tabValue === 3) return rule.status === 'PENDING_REVIEW';
                    return true;
                  }).map((rule: QualityRule) => (
                    <TableRow key={rule.id} hover>
                      <TableCell>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {rule.name}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            {rule.description}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip label={rule.type} size="small" variant="outlined" />
                      </TableCell>
                      <TableCell>
                        <Box>
                          <Typography variant="body2">{rule.targetTable}</Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            {rule.targetColumn}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={rule.severity}
                          size="small"
                          color={getSeverityColor(rule.severity) as any}
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={rule.status.replace('_', ' ')}
                          size="small"
                          color={getStatusColor(rule.status) as any}
                          icon={
                            rule.status === 'ACTIVE' ? <CheckCircleIcon fontSize="small" /> :
                            rule.status === 'PENDING_REVIEW' ? <PendingIcon fontSize="small" /> :
                            rule.status === 'DRAFT' ? <PendingIcon fontSize="small" /> :
                            <ErrorIcon fontSize="small" />
                          }
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body2" sx={{
                          fontWeight: 600,
                          color: rule.passRate >= 95 ? 'success.main' : rule.passRate >= 90 ? 'warning.main' : 'error.main'
                        }}>
                          {rule.passRate}%
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body2" sx={{ color: rule.failedRecords > 0 ? 'error.main' : 'text.primary' }}>
                          {rule.failedRecords.toLocaleString()}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {rule.lastRun ? new Date(rule.lastRun).toLocaleString() : 'Never'}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default RulesQuality;
