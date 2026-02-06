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
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Alert,
  CircularProgress,
  Tab,
  Tabs,
  LinearProgress,
  Stack,
} from '@mui/material';
import {
  Analytics as AnalyticsIcon,
  Refresh as RefreshIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import { profilingApi } from '@/services/api';
import { catalogApi } from '@/services/api';
import { ColumnStatistics, QualityIssue } from '@/types/profiling';
import { Table as TableType } from '@/types/catalog';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;
  return (
    <div role="tabpanel" hidden={value !== index} {...other}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
};

const DataProfiling = () => {
  const [selectedTableId, setSelectedTableId] = useState<string>('');
  const [tabValue, setTabValue] = useState(0);

  // Fetch all tables for dropdown
  const { data: tables, isLoading: tablesLoading } = useQuery({
    queryKey: ['tables'],
    queryFn: () => catalogApi.getTables(),
  });

  // Fetch profiling reports
  const { data: reports, isLoading: reportsLoading, refetch: refetchReports } = useQuery({
    queryKey: ['profiling-reports'],
    queryFn: () => profilingApi.getAllReports(),
  });

  // Fetch specific report when table is selected
  const { data: report, isLoading: reportLoading, refetch: refetchReport } = useQuery({
    queryKey: ['profiling-report', selectedTableId],
    queryFn: () => profilingApi.getTableReport(selectedTableId),
    enabled: !!selectedTableId,
  });

  const handleTableChange = (event: any) => {
    setSelectedTableId(event.target.value);
    setTabValue(0);
  };

  const handleRefresh = async () => {
    if (selectedTableId) {
      await refetchReport();
    } else {
      await refetchReports();
    }
  };

  const currentReport = selectedTableId ? report : reports?.[0];

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'HIGH':
        return <ErrorIcon color="error" fontSize="small" />;
      case 'MEDIUM':
        return <WarningIcon color="warning" fontSize="small" />;
      case 'LOW':
        return <InfoIcon color="info" fontSize="small" />;
      default:
        return <InfoIcon color="disabled" fontSize="small" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'HIGH':
        return 'error';
      case 'MEDIUM':
        return 'warning';
      case 'LOW':
        return 'info';
      default:
        return 'default';
    }
  };

  const renderQualityScore = (score: number) => {
    const getColor = (s: number) => {
      if (s >= 90) return '#4caf50';
      if (s >= 75) return '#ff9800';
      return '#f44336';
    };

    return (
      <Box sx={{ position: 'relative', display: 'inline-block' }}>
        <CircularProgress
          variant="determinate"
          value={score}
          size={120}
          thickness={8}
          sx={{ color: getColor(score) }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            {Math.round(score)}%
          </Typography>
        </Box>
      </Box>
    );
  };

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', mb: 1 }}>
            Data Profiling
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Statistical analysis and quality metrics for your data assets
          </Typography>
        </Box>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={handleRefresh}
          disabled={tablesLoading || reportsLoading || reportLoading}
        >
          Refresh
        </Button>
      </Box>

      {/* Table Selector */}
      <Paper sx={{ p: 2, mb: 3, borderRadius: 3 }}>
        <FormControl fullWidth size="small">
          <InputLabel>Select Table</InputLabel>
          <Select
            value={selectedTableId}
            label="Select Table"
            onChange={handleTableChange}
            disabled={tablesLoading}
          >
            <MenuItem value="">
              <em>View All Reports</em>
            </MenuItem>
            {tables?.map((table: TableType) => (
              <MenuItem key={table.id} value={table.id}>
                {table.name} ({table.domain})
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Paper>

      {/* Loading State */}
      {(reportsLoading || reportLoading) && (
        <Box sx={{ width: '100%', mb: 3 }}>
          <LinearProgress />
        </Box>
      )}

      {/* Main Content */}
      {currentReport && (
        <Grid container spacing={2}>
          {/* Summary Cards */}
          <Grid item xs={12} md={3}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <AnalyticsIcon sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Table
                  </Typography>
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {currentReport.tableName}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {currentReport.domain}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                  Row Count
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  {currentReport.rowCount.toLocaleString()}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                  Columns
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 700, color: 'secondary.main' }}>
                  {currentReport.columnCount}
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={3}>
            <Card sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                  Data Quality Score
                </Typography>
                {renderQualityScore(currentReport.completenessScore)}
              </CardContent>
            </Card>
          </Grid>

          {/* Tabs Content */}
          <Grid item xs={12}>
            <Paper sx={{ borderRadius: 3 }}>
              <Tabs
                value={tabValue}
                onChange={(_, newValue) => setTabValue(newValue)}
                sx={{ borderBottom: '1px solid', borderColor: 'divider', px: 2 }}
              >
                <Tab label="Overview" />
                <Tab label={`Column Statistics (${currentReport.columnStatistics.length})`} />
                <Tab label={`Quality Issues (${currentReport.qualityIssues.length})`} />
                <Tab label="Correlations" />
              </Tabs>

              {/* Overview Tab */}
              <TabPanel value={tabValue} index={0}>
                <Grid container spacing={2} sx={{ px: 2 }}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                      Profile Summary
                    </Typography>
                    <Stack spacing={2}>
                      <Box>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          Total Rows
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 600 }}>
                          {currentReport.rowCount.toLocaleString()}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          Total Columns
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 600 }}>
                          {currentReport.columnCount}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          Null Values
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 600, color: 'warning.main' }}>
                          {currentReport.nullCount.toLocaleString()}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          Duplicate Records
                        </Typography>
                        <Typography variant="h5" sx={{ fontWeight: 600, color: 'error.main' }}>
                          {currentReport.duplicateCount.toLocaleString()}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          Last Profiled
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 500 }}>
                          {new Date(currentReport.profiledAt).toLocaleString()}
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                      Quality Issues by Severity
                    </Typography>
                    <Stack spacing={2}>
                      {currentReport.qualityIssues.filter((i) => i.severity === 'HIGH').length > 0 && (
                        <Alert severity="error">
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            High Severity
                          </Typography>
                          <Typography variant="body2">
                            {currentReport.qualityIssues.filter((i) => i.severity === 'HIGH').length} issues
                          </Typography>
                        </Alert>
                      )}
                      {currentReport.qualityIssues.filter((i) => i.severity === 'MEDIUM').length > 0 && (
                        <Alert severity="warning">
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            Medium Severity
                          </Typography>
                          <Typography variant="body2">
                            {currentReport.qualityIssues.filter((i) => i.severity === 'MEDIUM').length} issues
                          </Typography>
                        </Alert>
                      )}
                      {currentReport.qualityIssues.filter((i) => i.severity === 'LOW').length > 0 && (
                        <Alert severity="info">
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            Low Severity
                          </Typography>
                          <Typography variant="body2">
                            {currentReport.qualityIssues.filter((i) => i.severity === 'LOW').length} issues
                          </Typography>
                        </Alert>
                      )}
                      {currentReport.qualityIssues.length === 0 && (
                        <Alert icon={<CheckCircleIcon fontSize="inherit" />} severity="success">
                          No quality issues detected!
                        </Alert>
                      )}
                    </Stack>
                  </Grid>
                </Grid>
              </TabPanel>

              {/* Column Statistics Tab */}
              <TabPanel value={tabValue} index={1}>
                <Box sx={{ px: 2 }}>
                  <TableContainer>
                    <MuiTable>
                      <TableHead>
                        <TableRow>
                          <TableCell>Column</TableCell>
                          <TableCell>Type</TableCell>
                          <TableCell align="right">Null %</TableCell>
                          <TableCell align="right">Distinct</TableCell>
                          <TableCell align="right">Unique</TableCell>
                          <TableCell>Min / Max</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {currentReport.columnStatistics.map((col: ColumnStatistics, index: number) => (
                          <TableRow key={index} hover>
                            <TableCell sx={{ fontWeight: 500 }}>{col.name}</TableCell>
                            <TableCell>
                              <Chip label={col.dataType} size="small" variant="outlined" />
                            </TableCell>
                            <TableCell align="right">
                              <Chip
                                label={`${col.nullPercentage.toFixed(1)}%`}
                                size="small"
                                color={col.nullPercentage > 5 ? 'warning' : 'success'}
                              />
                            </TableCell>
                            <TableCell align="right">{col.distinctCount?.toLocaleString()}</TableCell>
                            <TableCell align="right">{col.uniqueCount?.toLocaleString()}</TableCell>
                            <TableCell>
                              {col.minValue !== undefined && col.maxValue !== undefined ? (
                                <Typography variant="body2">
                                  {col.minValue} / {col.maxValue}
                                </Typography>
                              ) : col.minLength !== undefined && col.maxLength !== undefined ? (
                                <Typography variant="body2">
                                  {col.minLength} / {col.maxLength} chars
                                </Typography>
                              ) : (
                                <Typography variant="body2" color="text.secondary">
                                  N/A
                                </Typography>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </MuiTable>
                  </TableContainer>
                </Box>
              </TabPanel>

              {/* Quality Issues Tab */}
              <TabPanel value={tabValue} index={2}>
                <Box sx={{ px: 2 }}>
                  {currentReport.qualityIssues.length === 0 ? (
                    <Alert icon={<CheckCircleIcon fontSize="inherit" />} severity="success">
                      No quality issues detected! The data looks healthy.
                    </Alert>
                  ) : (
                    <Stack spacing={2}>
                      {currentReport.qualityIssues.map((issue: QualityIssue, index: number) => (
                        <Alert
                          key={index}
                          severity={getSeverityColor(issue.severity) as any}
                          icon={getSeverityIcon(issue.severity)}
                        >
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {issue.type} - {issue.column}
                          </Typography>
                          <Typography variant="body2">{issue.description}</Typography>
                          <Typography variant="caption" sx={{ mt: 1, display: 'block' }}>
                            Affected Rows: {issue.affectedRows.toLocaleString()} ({issue.percentage.toFixed(2)}%)
                          </Typography>
                        </Alert>
                      ))}
                    </Stack>
                  )}
                </Box>
              </TabPanel>

              {/* Correlations Tab */}
              <TabPanel value={tabValue} index={3}>
                <Box sx={{ px: 2 }}>
                  {currentReport.correlations.length === 0 ? (
                    <Alert severity="info">
                      No numeric columns found for correlation analysis.
                    </Alert>
                  ) : (
                    <>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                        Column Correlations
                      </Typography>
                      <TableContainer>
                        <MuiTable>
                          <TableHead>
                            <TableRow>
                              <TableCell>Column 1</TableCell>
                              <TableCell>Column 2</TableCell>
                              <TableCell align="right">Coefficient</TableCell>
                              <TableCell>Strength</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {currentReport.correlations.map((corr, index) => (
                              <TableRow key={index} hover>
                                <TableCell>{corr.column1}</TableCell>
                                <TableCell>{corr.column2}</TableCell>
                                <TableCell align="right">
                                  <Typography
                                    variant="body2"
                                    sx={{
                                      fontWeight: 600,
                                      color:
                                        Math.abs(corr.correlationCoefficient) > 0.4
                                          ? 'success.main'
                                          : Math.abs(corr.correlationCoefficient) > 0.2
                                            ? 'warning.main'
                                            : 'text.secondary',
                                    }}
                                  >
                                    {corr.correlationCoefficient.toFixed(3)}
                                  </Typography>
                                </TableCell>
                                <TableCell>
                                  <Chip
                                    label={corr.strength}
                                    size="small"
                                    color={
                                      corr.strength === 'STRONG'
                                        ? 'success'
                                        : corr.strength === 'MODERATE'
                                          ? 'warning'
                                          : 'default'
                                    }
                                  />
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </MuiTable>
                      </TableContainer>
                    </>
                  )}
                </Box>
              </TabPanel>
            </Paper>
          </Grid>
        </Grid>
      )}
    </Container>
  );
};

export default DataProfiling;
