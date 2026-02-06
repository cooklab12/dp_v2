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
  TextField,
  InputAdornment,
  Chip,
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  TableHead,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tab,
  Tabs,
  CircularProgress,
  MenuItem,
  Divider,
  Stack,
} from '@mui/material';
import {
  Search as SearchIcon,
  Api as ApiIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  Science as BetaIcon,
  Warning as DeprecatedIcon,
  Close as CloseIcon,
  People as ConsumersIcon,
} from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import { marketplaceApi } from '@/services/api';
import { MarketplaceApi } from '@/types/marketplace';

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

const Marketplace = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedApi, setSelectedApi] = useState<MarketplaceApi | null>(null);
  const [detailTab, setDetailTab] = useState(0);

  // Fetch all APIs
  const { data: apis, isLoading } = useQuery({
    queryKey: ['marketplace-apis', selectedDomain, selectedStatus],
    queryFn: () => marketplaceApi.getAllApis(selectedDomain, selectedStatus),
  });

  const { data: domains } = useQuery({
    queryKey: ['marketplace-domains'],
    queryFn: () => marketplaceApi.getAllDomains(),
  });

  // Filter APIs by search
  const filteredApis = apis?.filter((api) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      api.name.toLowerCase().includes(query) ||
      api.description.toLowerCase().includes(query) ||
      api.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  }) || [];

  const handleApiClick = (api: MarketplaceApi) => {
    setSelectedApi(api);
    setDetailTab(0);
  };

  const handleCloseDialog = () => {
    setSelectedApi(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return 'success';
      case 'BETA':
        return 'info';
      case 'DEPRECATED':
        return 'warning';
      case 'RETIRED':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return <CheckCircleIcon fontSize="small" />;
      case 'BETA':
        return <BetaIcon fontSize="small" />;
      case 'DEPRECATED':
        return <DeprecatedIcon fontSize="small" />;
      case 'RETIRED':
        return <ErrorIcon fontSize="small" />;
      default:
        return <ApiIcon fontSize="small" />;
    }
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'GET':
        return '#10b981';
      case 'POST':
        return '#3b82f6';
      case 'PUT':
        return '#f59e0b';
      case 'DELETE':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', mb: 1 }}>
          API Marketplace
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Discover and consume APIs and data feeds across the organization
        </Typography>
      </Box>

      {/* Search and Filter Bar */}
      <Paper sx={{ p: 2, mb: 3, borderRadius: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search APIs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="primary" />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField
              fullWidth
              size="small"
              select
              label="Domain"
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
            >
              <MenuItem value="">All Domains</MenuItem>
              {domains?.map((domain) => (
                <MenuItem key={domain} value={domain}>
                  {domain}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField
              fullWidth
              size="small"
              select
              label="Status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <MenuItem value="">All Statuses</MenuItem>
              <MenuItem value="ACTIVE">Active</MenuItem>
              <MenuItem value="BETA">Beta</MenuItem>
              <MenuItem value="DEPRECATED">Deprecated</MenuItem>
              <MenuItem value="RETIRED">Retired</MenuItem>
            </TextField>
          </Grid>
        </Grid>
      </Paper>

      {/* Summary Stats */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <ApiIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Total APIs
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {apis?.length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <CheckCircleIcon sx={{ mr: 1, color: 'success.main' }} />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Active
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'success.main' }}>
                {apis?.filter((a) => a.status === 'ACTIVE').length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <BetaIcon sx={{ mr: 1, color: 'info.main' }} />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Beta
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'info.main' }}>
                {apis?.filter((a) => a.status === 'BETA').length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <ConsumersIcon sx={{ mr: 1, color: 'secondary.main' }} />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Total Consumers
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'secondary.main' }}>
                {apis?.reduce((sum, a) => sum + a.consumers, 0) || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* API Cards */}
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : filteredApis.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 12 }}>
          <ApiIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2, opacity: 0.5 }} />
          <Typography variant="h6" sx={{ color: 'text.primary', mb: 1 }}>
            No APIs found
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Try adjusting your search or filters
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={2}>
          {filteredApis.map((api) => (
            <Grid item xs={12} md={6} lg={4} key={api.id}>
              <Card
                sx={{
                  height: '100%',
                  border: '1px solid',
                  borderColor: 'divider',
                  transition: 'all 0.2s',
                  cursor: 'pointer',
                  '&:hover': {
                    borderColor: 'primary.main',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    transform: 'translateY(-2px)',
                  },
                }}
                onClick={() => handleApiClick(api)}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: 2,
                          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <ApiIcon sx={{ color: 'white' }} />
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {api.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          v{api.version}
                        </Typography>
                      </Box>
                    </Box>
                    <Chip
                      icon={getStatusIcon(api.status)}
                      label={api.status}
                      size="small"
                      color={getStatusColor(api.status) as any}
                    />
                  </Box>

                  <Typography
                    variant="body2"
                    sx={{
                      color: 'text.secondary',
                      mb: 2,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      lineHeight: 1.4,
                    }}
                  >
                    {api.description}
                  </Typography>

                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 2 }}>
                    {api.tags.slice(0, 3).map((tag) => (
                      <Chip key={tag} label={tag} size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 20 }} />
                    ))}
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <ConsumersIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {api.consumers} consumers
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          backgroundColor: getMethodColor(api.method),
                        }}
                      />
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {api.method}
                      </Typography>
                    </Box>
                  </Box>

                  <Divider sx={{ my: 1.5 }} />

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {api.provider}
                    </Typography>
                    <Chip label={api.domain} size="small" variant="filled" sx={{ fontSize: '0.7rem', height: 18 }} />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* API Detail Dialog */}
      <Dialog open={!!selectedApi} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        {selectedApi && (
          <>
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <ApiIcon color="primary" />
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {selectedApi.name}
                </Typography>
                <Chip
                  icon={getStatusIcon(selectedApi.status)}
                  label={selectedApi.status}
                  size="small"
                  color={getStatusColor(selectedApi.status) as any}
                />
              </Box>
              <IconButton onClick={handleCloseDialog} size="small">
                <CloseIcon />
              </IconButton>
            </DialogTitle>

            <DialogContent>
              <Tabs value={detailTab} onChange={(_, newValue) => setDetailTab(newValue)} sx={{ mb: 2 }}>
                <Tab label="Overview" />
                <Tab label="Documentation" />
                <Tab label="Examples" />
              </Tabs>

              {/* Overview Tab */}
              <TabPanel value={detailTab} index={0}>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  {selectedApi.description}
                </Typography>

                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      Version
                    </Typography>
                    <Typography variant="body2">{selectedApi.version}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      Provider
                    </Typography>
                    <Typography variant="body2">{selectedApi.provider}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      Domain
                    </Typography>
                    <Typography variant="body2">{selectedApi.domain}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      Authentication
                    </Typography>
                    <Typography variant="body2">{selectedApi.authentication}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      Method
                    </Typography>
                    <Chip
                      label={selectedApi.method}
                      size="small"
                      sx={{
                        backgroundColor: getMethodColor(selectedApi.method),
                        color: 'white',
                        fontWeight: 600,
                      }}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      SLA
                    </Typography>
                    <Typography variant="body2">{selectedApi.sla}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      Consumers
                    </Typography>
                    <Typography variant="body2">{selectedApi.consumers} active</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      Last Updated
                    </Typography>
                    <Typography variant="body2">{new Date(selectedApi.lastUpdated).toLocaleDateString()}</Typography>
                  </Grid>
                </Grid>

                <Box sx={{ mt: 2 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                    Tags
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                    {selectedApi.tags.map((tag) => (
                      <Chip key={tag} label={tag} size="small" variant="outlined" />
                    ))}
                  </Box>
                </Box>

                {selectedApi.dependencies && selectedApi.dependencies.length > 0 && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                      Dependencies
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                      {selectedApi.dependencies.map((dep) => (
                        <Chip key={dep} label={dep} size="small" color="primary" variant="outlined" />
                      ))}
                    </Box>
                  </Box>
                )}
              </TabPanel>

              {/* Documentation Tab */}
              <TabPanel value={detailTab} index={1}>
                {selectedApi.documentation ? (
                  <>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                      Overview
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                      {selectedApi.documentation.overview}
                    </Typography>

                    {selectedApi.documentation.authenticationDetails && (
                      <>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                          Authentication
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                          {selectedApi.documentation.authenticationDetails}
                        </Typography>
                      </>
                    )}

                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                      Endpoint
                    </Typography>
                    <Paper sx={{ p: 1.5, bgcolor: 'grey.100', mb: 2, borderRadius: 1 }}>
                      <Typography variant="body2" sx={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>
                        {selectedApi.endpoint}
                      </Typography>
                    </Paper>

                    {selectedApi.documentation.headers && (
                      <>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                          Headers
                        </Typography>
                        <TableContainer sx={{ mb: 2 }}>
                          <MuiTable>
                            <TableHead>
                              <TableRow>
                                <TableCell>Header</TableCell>
                                <TableCell>Value</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {Object.entries(selectedApi.documentation.headers).map(([key, value]) => (
                                <TableRow key={key}>
                                  <TableCell sx={{ fontFamily: 'monospace' }}>{key}</TableCell>
                                  <TableCell sx={{ fontFamily: 'monospace' }}>{value}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </MuiTable>
                        </TableContainer>
                      </>
                    )}

                    {selectedApi.documentation.parameters && selectedApi.documentation.parameters.length > 0 && (
                      <>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                          Parameters
                        </Typography>
                        <TableContainer sx={{ mb: 2 }}>
                          <MuiTable>
                            <TableHead>
                              <TableRow>
                                <TableCell>Name</TableCell>
                                <TableCell>Type</TableCell>
                                <TableCell>Required</TableCell>
                                <TableCell>Description</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {selectedApi.documentation.parameters.map((param) => (
                                <TableRow key={param.name}>
                                  <TableCell sx={{ fontFamily: 'monospace' }}>{param.name}</TableCell>
                                  <TableCell>
                                    <Chip label={param.type} size="small" variant="outlined" />
                                  </TableCell>
                                  <TableCell>
                                    <Chip
                                      label={param.required ? 'Required' : 'Optional'}
                                      size="small"
                                      color={param.required ? 'error' : 'default'}
                                    />
                                  </TableCell>
                                  <TableCell>{param.description}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </MuiTable>
                        </TableContainer>
                      </>
                    )}

                    {selectedApi.documentation.responses && selectedApi.documentation.responses.length > 0 && (
                      <>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                          Response Codes
                        </Typography>
                        <TableContainer>
                          <MuiTable>
                            <TableHead>
                              <TableRow>
                                <TableCell>Code</TableCell>
                                <TableCell>Description</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {selectedApi.documentation.responses.map((response) => (
                                <TableRow key={response.code}>
                                  <TableCell>
                                    <Chip
                                      label={response.code}
                                      size="small"
                                      color={response.code < 300 ? 'success' : response.code < 500 ? 'warning' : 'error'}
                                    />
                                  </TableCell>
                                  <TableCell>{response.description}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </MuiTable>
                        </TableContainer>
                      </>
                    )}
                  </>
                ) : (
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    No documentation available.
                  </Typography>
                )}
              </TabPanel>

              {/* Examples Tab */}
              <TabPanel value={detailTab} index={2}>
                {selectedApi.examples && selectedApi.examples.length > 0 ? (
                  <Stack spacing={2}>
                    {selectedApi.examples.map((example, index) => (
                      <Card key={index} variant="outlined">
                        <CardContent>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                            {example.title}
                          </Typography>

                          <Typography variant="caption" sx={{ color: 'text.secondary', mb: 0.5, display: 'block' }}>
                            Request:
                          </Typography>
                          <Paper sx={{ p: 1.5, bgcolor: 'grey.100', mb: 1.5, borderRadius: 1 }}>
                            <Typography variant="body2" sx={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>
                              {example.request}
                            </Typography>
                          </Paper>

                          <Typography variant="caption" sx={{ color: 'text.secondary', mb: 0.5, display: 'block' }}>
                            Response:
                          </Typography>
                          <Paper sx={{ p: 1.5, bgcolor: 'grey.100', borderRadius: 1 }}>
                            <Typography variant="body2" sx={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>
                              {example.response}
                            </Typography>
                          </Paper>
                        </CardContent>
                      </Card>
                    ))}
                  </Stack>
                ) : (
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    No examples available.
                  </Typography>
                )}
              </TabPanel>
            </DialogContent>

            <DialogActions sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
              <Button onClick={handleCloseDialog}>Close</Button>
              <Button variant="contained" color="primary">
                Request Access
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Container>
  );
};

export default Marketplace;
