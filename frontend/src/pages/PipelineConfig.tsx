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
} from '@mui/material';
import {
  Add as AddIcon,
  PlayArrow as PlayIcon,
  Pause as PauseIcon,
  Refresh as RefreshIcon,
} from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import { pipelineApi } from '@/services/api';
import { Pipeline } from '@/types/pipeline';

const PipelineConfig = () => {
  const { data: pipelines, isLoading } = useQuery({
    queryKey: ['pipelines'],
    queryFn: () => pipelineApi.getAllPipelines(),
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'success';
      case 'RUNNING': return 'info';
      case 'PAUSED': return 'warning';
      case 'ERROR': return 'error';
      default: return 'default';
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', mb: 1 }}>
            Pipeline Configuration
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Configure and manage data pipelines
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />}>
          Create Pipeline
        </Button>
      </Box>

      {/* Summary */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                Total Pipelines
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {pipelines?.length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                Active
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'success.main' }}>
                {pipelines?.filter((p: Pipeline) => p.status === 'ACTIVE' || p.status === 'RUNNING').length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                Paused
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'warning.main' }}>
                {pipelines?.filter((p: Pipeline) => p.status === 'PAUSED').length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} md={3}>
          <Card>
            <CardContent>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                Errors
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'error.main' }}>
                {pipelines?.filter((p: Pipeline) => p.status === 'ERROR').length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Pipelines Table */}
      <Paper sx={{ borderRadius: 3 }}>
        <Box sx={{ p: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            All Pipelines
          </Typography>
          {isLoading ? (
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Loading pipelines...
            </Typography>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Pipeline Name</TableCell>
                    <TableCell>Source</TableCell>
                    <TableCell>Target</TableCell>
                    <TableCell>Schedule</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Duration</TableCell>
                    <TableCell align="right">Records</TableCell>
                    <TableCell align="right">Success Rate</TableCell>
                    <TableCell>Last Run</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pipelines?.map((pipeline: Pipeline) => (
                    <TableRow key={pipeline.id} hover>
                      <TableCell>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {pipeline.name}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            {pipeline.description}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip label={pipeline.source} size="small" variant="outlined" />
                      </TableCell>
                      <TableCell>
                        <Chip label={pipeline.target} size="small" variant="filled" color="primary" />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{pipeline.schedule}</Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={pipeline.status}
                          size="small"
                          color={getStatusColor(pipeline.status) as any}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body2">
                          {Math.round(pipeline.avgDuration / 1000)}s
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body2">
                          {pipeline.recordsProcessed.toLocaleString()}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body2" sx={{
                          fontWeight: 600,
                          color: pipeline.successRate >= 95 ? 'success.main' : 'warning.main'
                        }}>
                          {pipeline.successRate.toFixed(1)}%
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {new Date(pipeline.lastRun).toLocaleString()}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                          <Button size="small" variant="outlined" startIcon={<PlayIcon fontSize="small" />}>
                            Run
                          </Button>
                          {pipeline.status === 'ACTIVE' ? (
                            <Button size="small" variant="outlined" startIcon={<PauseIcon fontSize="small" />}>
                              Pause
                            </Button>
                          ) : (
                            <Button size="small" variant="outlined" startIcon={<RefreshIcon fontSize="small" />}>
                              Enable
                            </Button>
                          )}
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default PipelineConfig;
