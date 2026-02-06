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
  Stack,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Alert,
} from '@mui/material';
import {
  Storage as StorageIcon,
  CloudUpload as CloudUploadIcon,
  Transform as TransformIcon,
  Refresh as RefreshIcon,
  ArrowForward as ArrowForwardIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  ArrowRight as ArrowRightIcon,
  Code as CodeIcon,
  TableChart as TableChartIcon,
  ExpandMore as ExpandMoreIcon,
} from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import { lineageApi } from '@/services/api';
import {
  LineageNode,
  UpstreamSystem,
  ColumnLineage,
  TableDependency,
  ColumnRule,
  TransformationSQL,
} from '@/types/lineage';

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

const DataLineage = () => {
  const [selectedTable] = useState<string>('tbl_001');
  const [tabValue, setTabValue] = useState(0);

  // Fetch lineage data
  const { data: lineage } = useQuery({
    queryKey: ['lineage', selectedTable],
    queryFn: () => lineageApi.getLineageGraph(selectedTable),
  });

  const { data: metrics } = useQuery({
    queryKey: ['lineage-metrics'],
    queryFn: () => lineageApi.getLineageMetrics(),
  });

  // Fetch column-level lineage
  const { data: columnLineage } = useQuery({
    queryKey: ['column-lineage', selectedTable],
    queryFn: () => lineageApi.getColumnLineage(selectedTable),
  });

  // Fetch table dependencies
  const { data: tableDependencies } = useQuery({
    queryKey: ['table-dependencies'],
    queryFn: () => lineageApi.getTableDependencies(),
  });

  // Fetch column transformation rules
  const { data: columnRules } = useQuery({
    queryKey: ['column-rules'],
    queryFn: () => lineageApi.getColumnTransformationRules(),
  });

  // Fetch transformation SQL
  const { data: transformationSQL } = useQuery({
    queryKey: ['transformation-sql', selectedTable],
    queryFn: () => lineageApi.getTransformationSQL(selectedTable),
  });

  const getLayerColor = (layer: string) => {
    switch (layer) {
      case 'BRONZE':
        return '#CD7F32';
      case 'SILVER':
        return '#C0C0C0';
      case 'GOLD':
        return '#FFD700';
      case 'EXTERNAL':
        return '#6366f1';
      default:
        return '#9e9e9e';
    }
  };

  const getLayerIcon = (layer: string) => {
    switch (layer) {
      case 'BRONZE':
        return <StorageIcon sx={{ color: getLayerColor(layer) }} />;
      case 'SILVER':
        return <StorageIcon sx={{ color: getLayerColor(layer) }} />;
      case 'GOLD':
        return <StorageIcon sx={{ color: getLayerColor(layer) }} />;
      case 'EXTERNAL':
        return <CloudUploadIcon sx={{ color: getLayerColor(layer) }} />;
      default:
        return <StorageIcon />;
    }
  };

  const getTransformationTypeColor = (type: string) => {
    switch (type) {
      case 'DIRECT':
        return 'info';
      case 'CLEAN':
        return 'success';
      case 'CALCULATE':
        return 'primary';
      case 'AGGREGATE':
        return 'warning';
      case 'MERGE':
        return 'secondary';
      case 'ENRICHMENT':
        return 'info';
      default:
        return 'default';
    }
  };

  const renderFlowVisualization = () => {
    if (!lineage) return null;

    // Group nodes by layer
    const externalNodes = lineage.nodes.filter(n => n.layer === 'EXTERNAL');
    const bronzeNodes = lineage.nodes.filter(n => n.layer === 'BRONZE');
    const silverNodes = lineage.nodes.filter(n => n.layer === 'SILVER');
    const goldNodes = lineage.nodes.filter(n => n.layer === 'GOLD');

    return (
      <Box sx={{ overflowX: 'auto', py: 2 }}>
        <Stack direction="row" spacing={4} alignItems="flex-start" sx={{ minWidth: 900 }}>
          {/* External Sources */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600, textAlign: 'center' }}>
              Upstream Systems
            </Typography>
            <Stack spacing={2}>
              {externalNodes.map((node) => (
                <Card
                  key={node.id}
                  sx={{
                    border: '2px solid',
                    borderColor: getLayerColor(node.layer),
                    bgcolor: 'action.hover',
                  }}
                >
                  <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      {getLayerIcon(node.layer)}
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {node.label}
                      </Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {node.system}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Box>

          {/* Arrow */}
          <ArrowForwardIcon sx={{ mt: 8, color: 'text.secondary' }} />

          {/* Bronze Layer */}
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="subtitle2"
              sx={{
                mb: 2,
                fontWeight: 600,
                textAlign: 'center',
                color: getLayerColor('BRONZE'),
              }}
            >
              Bronze Layer
            </Typography>
            <Stack spacing={2}>
              {bronzeNodes.map((node) => (
                <Card
                  key={node.id}
                  sx={{
                    border: '2px solid',
                    borderColor: getLayerColor(node.layer),
                  }}
                >
                  <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      {getLayerIcon(node.layer)}
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {node.label}
                      </Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {node.metadata?.rowCount?.toLocaleString()} rows
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Box>

          {/* Arrow */}
          <ArrowForwardIcon sx={{ mt: 8, color: 'text.secondary' }} />

          {/* Silver Layer */}
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="subtitle2"
              sx={{
                mb: 2,
                fontWeight: 600,
                textAlign: 'center',
                color: getLayerColor('SILVER'),
              }}
            >
              Silver Layer
            </Typography>
            <Stack spacing={2}>
              {silverNodes.map((node) => (
                <Card
                  key={node.id}
                  sx={{
                    border: '2px solid',
                    borderColor: getLayerColor(node.layer),
                  }}
                >
                  <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      {getLayerIcon(node.layer)}
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {node.label}
                      </Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {node.metadata?.rowCount?.toLocaleString()} rows
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Box>

          {/* Arrow */}
          <ArrowForwardIcon sx={{ mt: 8, color: 'text.secondary' }} />

          {/* Gold Layer */}
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="subtitle2"
              sx={{
                mb: 2,
                fontWeight: 600,
                textAlign: 'center',
                color: getLayerColor('GOLD'),
              }}
            >
              Gold Layer
            </Typography>
            <Stack spacing={2}>
              {goldNodes.map((node) => (
                <Card
                  key={node.id}
                  sx={{
                    border: '2px solid',
                    borderColor: getLayerColor(node.layer),
                  }}
                >
                  <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      {getLayerIcon(node.layer)}
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        {node.label}
                      </Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {node.metadata?.rowCount?.toLocaleString()} rows
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Box>
        </Stack>
      </Box>
    );
  };

  const renderColumnLineage = () => {
    if (!columnLineage || columnLineage.length === 0) {
      return (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            No column-level lineage data available for this table.
          </Typography>
        </Box>
      );
    }

    // Group by source layer for better organization
    const groupedBySource = columnLineage.reduce((acc, col) => {
      const key = `${col.sourceTable} (${col.sourceLayer})`;
      if (!acc[key]) acc[key] = [];
      acc[key].push(col);
      return acc;
    }, {} as Record<string, ColumnLineage[]>);

    return (
      <Stack spacing={3}>
        {Object.entries(groupedBySource).map(([source, columns]) => (
          <Card key={source} variant="outlined">
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                From: {source}
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600 }}>Source Column</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}></TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Target Column</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Transformation</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Data Type</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {columns.map((col) => (
                      <TableRow key={col.sourceColumnId} hover>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography sx={{ fontWeight: 500 }}>
                              {col.sourceColumnName}
                            </Typography>
                            {col.isPrimaryKey && (
                              <Chip label="PK" size="small" color="primary" sx={{ height: 20, fontSize: '0.7rem' }} />
                            )}
                          </Box>
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            {col.sourceTable}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <ArrowRightIcon sx={{ color: getLayerColor(col.sourceLayer) }} />
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography sx={{ fontWeight: 500 }}>
                              {col.targetColumnName}
                            </Typography>
                            <Chip
                              label={col.targetLayer}
                              size="small"
                              sx={{
                                height: 20,
                                fontSize: '0.65rem',
                                bgcolor: getLayerColor(col.targetLayer),
                                color: 'white',
                              }}
                            />
                          </Box>
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            {col.targetTable}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                            <Chip
                              label={col.transformationLogic.type}
                              size="small"
                              color={getTransformationTypeColor(col.transformationLogic.type) as any}
                              sx={{ width: 'fit-content' }}
                            />
                            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
                              {col.transformationLogic.businessRule}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>
                            {col.dataType}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        ))}
      </Stack>
    );
  };

  const renderColumnLineageDetails = () => {
    if (!columnLineage || columnLineage.length === 0) return null;

    return (
      <Stack spacing={2}>
        {columnLineage.map((col) => (
          <Accordion key={col.sourceColumnId} defaultExpanded={false}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                    <Typography sx={{ fontWeight: 600 }}>
                      {col.sourceColumnName}
                    </Typography>
                    <ArrowRightIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                    <Typography sx={{ fontWeight: 600 }}>
                      {col.targetColumnName}
                    </Typography>
                    {col.isPrimaryKey && (
                      <Chip label="PK" size="small" color="primary" sx={{ height: 20 }} />
                    )}
                  </Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {col.sourceTable} ({col.sourceLayer}) → {col.targetTable} ({col.targetLayer})
                  </Typography>
                </Box>
                <Chip
                  label={col.transformationLogic.type}
                  size="small"
                  color={getTransformationTypeColor(col.transformationLogic.type) as any}
                />
              </Box>
            </AccordionSummary>
            <AccordionDetails>
              <Stack spacing={2}>
                {/* SQL Expression */}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    SQL Expression:
                  </Typography>
                  <Box
                    sx={{
                      bgcolor: 'grey.900',
                      color: 'success.light',
                      p: 1.5,
                      borderRadius: 1,
                      fontFamily: 'monospace',
                      fontSize: '0.85rem',
                      overflowX: 'auto',
                    }}
                  >
                    {col.transformationLogic.sqlExpression}
                  </Box>
                </Box>

                {/* Business Rule */}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    Business Rule:
                  </Typography>
                  <Alert severity="info" sx={{ mt: 1 }}>
                    {col.transformationLogic.businessRule}
                  </Alert>
                </Box>

                {/* Applied Rules */}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    Applied Rules:
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap">
                    {col.transformationLogic.appliedRules.map((rule, idx) => (
                      <Chip key={idx} label={rule} size="small" variant="outlined" />
                    ))}
                  </Stack>
                </Box>

                {/* Transformations */}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    Transformation Steps:
                  </Typography>
                  <Stack spacing={0.5}>
                    {col.transformations.map((trans, idx) => (
                      <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CheckCircleIcon sx={{ fontSize: 16, color: 'success.main' }} />
                        <Typography variant="body2">{trans}</Typography>
                      </Box>
                    ))}
                  </Stack>
                </Box>

                {/* Data Type */}
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    Data Type: <Typography component="span" sx={{ fontFamily: 'monospace', bgcolor: 'action.hover', px: 1, py: 0.5, borderRadius: 0.5 }}>
                      {col.dataType}
                    </Typography>
                  </Typography>
                </Box>
              </Stack>
            </AccordionDetails>
          </Accordion>
        ))}
      </Stack>
    );
  };

  const renderTableDependencies = () => {
    if (!tableDependencies?.dependencies) return null;

    return (
      <Stack spacing={2}>
        {tableDependencies.dependencies.map((dep: TableDependency, idx: number) => (
          <Card key={idx} variant="outlined">
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TableChartIcon sx={{ color: getLayerColor(dep.layer) }} />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {dep.table}
                  </Typography>
                  <Chip
                    label={dep.layer}
                    size="small"
                    sx={{
                      bgcolor: getLayerColor(dep.layer),
                      color: 'white',
                    }}
                  />
                </Box>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    Depends On:
                  </Typography>
                  <Stack direction="row" spacing={0.5} flexWrap="wrap">
                    {dep.dependsOn.map((table, i) => (
                      <Chip key={i} label={table} size="small" variant="outlined" />
                    ))}
                  </Stack>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    Upstream Systems:
                  </Typography>
                  <Stack direction="row" spacing={0.5} flexWrap="wrap">
                    {dep.upstreamSystems.map((system, i) => (
                      <Chip
                        key={i}
                        label={system}
                        size="small"
                        color="primary"
                        variant="filled"
                      />
                    ))}
                  </Stack>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        ))}
      </Stack>
    );
  };

  const renderTransformationRules = () => {
    if (!columnRules?.columnRules) return null;

    return (
      <Stack spacing={2}>
        {columnRules.columnRules.map((rule: ColumnRule, idx: number) => (
          <Card key={idx} variant="outlined">
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <TransformIcon color="primary" />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {rule.columnName}
                </Typography>
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  <Chip label={rule.sourceLayer} size="small" sx={{ bgcolor: getLayerColor(rule.sourceLayer), color: 'white' }} />
                  <ArrowRightIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                  <Chip label={rule.targetLayer} size="small" sx={{ bgcolor: getLayerColor(rule.targetLayer), color: 'white' }} />
                </Box>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    Rules Applied:
                  </Typography>
                  <Stack spacing={0.5}>
                    {rule.rules.map((r, i) => (
                      <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <CheckCircleIcon sx={{ fontSize: 14, color: 'success.main' }} />
                        <Typography variant="body2">{r}</Typography>
                      </Box>
                    ))}
                  </Stack>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                      SQL Logic:
                    </Typography>
                    <Box
                      sx={{
                        bgcolor: 'grey.900',
                        color: 'success.light',
                        p: 1,
                        borderRadius: 1,
                        fontFamily: 'monospace',
                        fontSize: '0.8rem',
                        overflowX: 'auto',
                      }}
                    >
                      {rule.sqlLogic}
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    Data Quality Check:
                  </Typography>
                  <Box
                    sx={{
                      bgcolor: 'warning.lighter',
                      color: 'text.primary',
                      p: 1,
                      borderRadius: 1,
                      fontFamily: 'monospace',
                      fontSize: '0.8rem',
                      overflowX: 'auto',
                    }}
                  >
                    {rule.dataQualityCheck}
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        ))}
      </Stack>
    );
  };

  const renderTransformationSQL = () => {
    if (!transformationSQL || transformationSQL.length === 0) {
      return (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            No transformation SQL available for this table.
          </Typography>
        </Box>
      );
    }

    return (
      <Stack spacing={2}>
        {transformationSQL.map((sql: TransformationSQL, idx: number) => (
          <Card key={idx} variant="outlined">
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CodeIcon color="primary" />
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {sql.description}
                  </Typography>
                </Box>
                <Chip label={sql.layer} size="small" color="primary" variant="outlined" />
              </Box>

              <Box
                sx={{
                  bgcolor: 'grey.900',
                  color: 'success.light',
                  p: 2,
                  borderRadius: 1,
                  fontFamily: 'monospace',
                  fontSize: '0.85rem',
                  overflowX: 'auto',
                  maxHeight: 400,
                  overflowY: 'auto',
                  whiteSpace: 'pre',
                  lineHeight: 1.6,
                }}
              >
                {sql.sql}
              </Box>
            </CardContent>
          </Card>
        ))}
      </Stack>
    );
  };

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', mb: 1 }}>
            Data Lineage
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Track data flow from upstream systems through Bronze → Silver → Gold layers
          </Typography>
        </Box>
        <Button variant="outlined" startIcon={<RefreshIcon />} onClick={() => window.location.reload()}>
          Refresh
        </Button>
      </Box>

      {/* Metrics Cards */}
      {metrics && (
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <StorageIcon sx={{ mr: 1, color: '#CD7F32' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Bronze
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {metrics.bronzeTables}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <StorageIcon sx={{ mr: 1, color: '#C0C0C0' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Silver
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {metrics.silverTables}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <StorageIcon sx={{ mr: 1, color: '#FFD700' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Gold
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {metrics.goldTables}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <CloudUploadIcon sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Upstream Systems
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {metrics.upstreamSystems}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Main Content */}
      {lineage && (
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Paper sx={{ borderRadius: 3 }}>
              <Tabs
                value={tabValue}
                onChange={(_, newValue) => setTabValue(newValue)}
                sx={{ borderBottom: '1px solid', borderColor: 'divider', px: 2 }}
              >
                <Tab label="Data Flow" />
                <Tab label="Column Lineage" />
                <Tab label="Column Details" />
                <Tab label="Table Dependencies" />
                <Tab label="Transformation Rules" />
                <Tab label="Transformation SQL" />
                <Tab label="Upstream Systems" />
                <Tab label="All Nodes" />
              </Tabs>

              {/* Data Flow Tab */}
              <TabPanel value={tabValue} index={0}>
                <Box sx={{ px: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    Data Flow: {lineage.tableName}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                    Current Layer: {lineage.currentLayer}
                  </Typography>
                  {renderFlowVisualization()}
                </Box>
              </TabPanel>

              {/* Column Lineage Tab */}
              <TabPanel value={tabValue} index={1}>
                <Box sx={{ px: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    Column-Level Lineage: {lineage.tableName}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                    Track how individual columns transform through the data pipeline
                  </Typography>
                  {renderColumnLineage()}
                </Box>
              </TabPanel>

              {/* Column Details Tab */}
              <TabPanel value={tabValue} index={2}>
                <Box sx={{ px: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    Column Transformation Details: {lineage.tableName}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                    Detailed view of SQL expressions, business rules, and transformation steps
                  </Typography>
                  {renderColumnLineageDetails()}
                </Box>
              </TabPanel>

              {/* Table Dependencies Tab */}
              <TabPanel value={tabValue} index={3}>
                <Box sx={{ px: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    Table Dependencies
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                    View how tables depend on each other across different layers
                  </Typography>
                  {renderTableDependencies()}
                </Box>
              </TabPanel>

              {/* Transformation Rules Tab */}
              <TabPanel value={tabValue} index={4}>
                <Box sx={{ px: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    Column Transformation Rules
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                    Business rules, SQL logic, and data quality checks
                  </Typography>
                  {renderTransformationRules()}
                </Box>
              </TabPanel>

              {/* Transformation SQL Tab */}
              <TabPanel value={tabValue} index={5}>
                <Box sx={{ px: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    Transformation SQL Scripts
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                    Actual SQL scripts used for data transformations
                  </Typography>
                  {renderTransformationSQL()}
                </Box>
              </TabPanel>

              {/* Upstream Systems Tab */}
              <TabPanel value={tabValue} index={6}>
                <Box sx={{ px: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    Upstream Source Systems
                  </Typography>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>System Name</TableCell>
                          <TableCell>Type</TableCell>
                          <TableCell>Connection</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell align="right">Tables</TableCell>
                          <TableCell>Last Sync</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {lineage.upstreamSystems.map((system: UpstreamSystem) => (
                          <TableRow key={system.id} hover>
                            <TableCell sx={{ fontWeight: 500 }}>
                              {system.name}
                            </TableCell>
                            <TableCell>
                              <Chip label={system.type} size="small" variant="outlined" />
                            </TableCell>
                            <TableCell>{system.connectionType}</TableCell>
                            <TableCell>
                              <Chip
                                label={system.status}
                                size="small"
                                color={system.status === 'ACTIVE' ? 'success' : 'error'}
                                icon={system.status === 'ACTIVE' ? <CheckCircleIcon fontSize="small" /> : <ErrorIcon fontSize="small" />}
                              />
                            </TableCell>
                            <TableCell align="right">{system.tableCount}</TableCell>
                            <TableCell>
                              <Typography variant="body2">
                                {new Date(system.lastSync).toLocaleString()}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </TabPanel>

              {/* All Nodes Tab */}
              <TabPanel value={tabValue} index={7}>
                <Box sx={{ px: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                    All Lineage Nodes
                  </Typography>
                  <Grid container spacing={2}>
                    {lineage.nodes.map((node: LineageNode) => (
                      <Grid item xs={12} md={6} lg={4} key={node.id}>
                        <Card
                          sx={{
                            border: '2px solid',
                            borderColor: getLayerColor(node.layer),
                            height: '100%',
                          }}
                        >
                          <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                              {getLayerIcon(node.layer)}
                              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                {node.label}
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', gap: 0.5, mb: 1 }}>
                              <Chip label={node.layer} size="small" sx={{ bgcolor: getLayerColor(node.layer), color: 'white' }} />
                              <Chip label={node.type} size="small" variant="outlined" />
                            </Box>
                            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                              System: {node.system}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1 }}>
                              Domain: {node.domain}
                            </Typography>
                            {node.metadata && (
                              <>
                                <Divider sx={{ my: 1 }} />
                                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                  Rows: {node.metadata.rowCount?.toLocaleString()}
                                </Typography>
                              </>
                            )}
                          </CardContent>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </TabPanel>
            </Paper>
          </Grid>
        </Grid>
      )}
    </Container>
  );
};

export default DataLineage;
