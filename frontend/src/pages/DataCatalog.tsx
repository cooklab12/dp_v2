import { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Card,
  CardContent,
  Chip,
  Grid,
  TextField,
  InputAdornment,
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Drawer,
  Tab,
  Tabs,
  Tooltip,
  CircularProgress,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Search as SearchIcon,
  Storage as StorageIcon,
  ExpandMore as ExpandMoreIcon,
  Info as InfoIcon,
  Visibility as VisibilityIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import { catalogApi } from '@/services/api';
import { Table as TableType } from '@/types/catalog';

const DataCatalog = () => {
  const [selectedDomain, setSelectedDomain] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTable, setSelectedTable] = useState<TableType | null>(null);
  const [detailTab, setDetailTab] = useState(0);

  // Fetch domains
  const { data: domains, isLoading: domainsLoading } = useQuery({
    queryKey: ['domains'],
    queryFn: catalogApi.getDomains,
  });

  // Fetch tables
  const { data: tables, isLoading: tablesLoading } = useQuery({
    queryKey: ['tables', selectedDomain],
    queryFn: () => catalogApi.getTables(selectedDomain),
  });

  // Fetch table details
  const { data: tableDetails } = useQuery({
    queryKey: ['tableDetails', selectedTable?.id],
    queryFn: () => catalogApi.getTableDetails(selectedTable!.id),
    enabled: !!selectedTable,
  });

  // Fetch sample data
  const { data: sampleData } = useQuery({
    queryKey: ['tableSample', selectedTable?.id],
    queryFn: () => catalogApi.getTableSample(selectedTable!.id, 5),
    enabled: !!selectedTable && detailTab === 1,
  });

  // Filter tables by search
  const filteredTables = tables?.filter(table => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      table.name.toLowerCase().includes(query) ||
      table.description.toLowerCase().includes(query) ||
      table.tags.some(tag => tag.toLowerCase().includes(query))
    );
  }) || [];

  const handleDomainClick = (domain: string) => {
    setSelectedDomain(domain === selectedDomain ? '' : domain);
  };

  const handleTableClick = (table: TableType) => {
    setSelectedTable(table);
  };

  const handleCloseDrawer = () => {
    setSelectedTable(null);
    setDetailTab(0);
  };

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', mb: 1 }}>
          Data Catalog
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Browse and explore data assets grouped by domain
        </Typography>
      </Box>

      {/* Domain and Table View */}
      <Grid container spacing={2}>
        {/* Left Sidebar - Domains */}
        <Grid item xs={12} md={3}>
          <Paper
            elevation={0}
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
              height: 'fit-content',
            }}
          >
            {/* Search */}
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Search domains..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            {/* Domain List */}
            <Box sx={{ maxHeight: 'calc(100vh - 200px)', overflowY: 'auto' }}>
              {domainsLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
                  <CircularProgress size={24} />
                </Box>
              ) : (
                <List sx={{ py: 1 }}>
                  {domains?.map((domain) => (
                    <ListItem
                      key={domain.id}
                      disablePadding
                      sx={{
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                        '&:last-child': { borderBottom: 'none' },
                      }}
                    >
                      <ListItemButton
                        onClick={() => handleDomainClick(domain.name)}
                        sx={{
                          backgroundColor: selectedDomain === domain.name ? 'action.hover' : 'transparent',
                          py: 1,
                        }}
                      >
                        <ListItemIcon>
                          <StorageIcon
                            fontSize="small"
                            sx={{
                              color: selectedDomain === domain.name ? 'primary.main' : 'text.secondary',
                            }}
                          />
                        </ListItemIcon>
                        <ListItemText
                          primary={domain.name}
                          secondary={`${domain.tableCount} tables`}
                          sx={{
                            '& .MuiListItemText-primary': {
                              fontWeight: 600,
                              fontSize: '0.875rem',
                              color: selectedDomain === domain.name ? 'primary.main' : 'text.primary',
                            },
                            '& .MuiListItemText-secondary': {
                              fontSize: '0.75rem',
                            },
                          }}
                        />
                        {selectedDomain === domain.name && (
                          <ExpandMoreIcon fontSize="small" sx={{ color: 'primary.main' }} />
                        )}
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              )}
            </Box>
          </Paper>
        </Grid>

        {/* Main Area - Tables */}
        <Grid item xs={12} md={9}>
          <Paper
            elevation={0}
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
              minHeight: 500,
            }}
          >
            {/* Search and Filter Bar */}
            <Box
              sx={{
                p: 2,
                borderBottom: '1px solid',
                borderColor: 'divider',
                display: 'flex',
                gap: 2,
                alignItems: 'center',
              }}
            >
              <TextField
                size="small"
                placeholder="Search tables..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" color="primary" />
                    </InputAdornment>
                  ),
                }}
                sx={{ flex: 1 }}
              />
              {selectedDomain && (
                <Chip
                  label={selectedDomain}
                  onDelete={() => setSelectedDomain('')}
                  deleteIcon={<CloseIcon fontSize="small" />}
                  color="primary"
                  sx={{ bgcolor: 'primary.main', color: 'white' }}
                />
              )}
            </Box>

            {/* Table List */}
            <Box>
              {tablesLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                  <CircularProgress />
                </Box>
              ) : filteredTables.length === 0 ? (
                <Box
                  sx={{
                    textAlign: 'center',
                    py: 12,
                    px: 3,
                  }}
                >
                  <StorageIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2, opacity: 0.5 }} />
                  <Typography variant="h6" sx={{ color: 'text.primary', mb: 1 }}>
                    {selectedDomain ? 'No tables found' : 'Select a domain to browse tables'}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {searchQuery ? 'Try different search terms' : 'Choose a domain from the left sidebar'}
                  </Typography>
                </Box>
              ) : (
                <Grid container spacing={2} sx={{ p: 2 }}>
                  {filteredTables.map((table) => (
                    <Grid item xs={12} sm={6} lg={4} key={table.id}>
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
                        onClick={() => handleTableClick(table)}
                      >
                        <CardContent sx={{ p: 2 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                            <Tooltip title={table.name}>
                              <Typography
                                variant="subtitle2"
                                sx={{
                                  fontWeight: 600,
                                  color: 'primary.main',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                  maxWidth: 180,
                                }}
                              >
                                {table.name}
                              </Typography>
                            </Tooltip>
                            <IconButton size="small" sx={{ p: 0.5 }}>
                              <VisibilityIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                            </IconButton>
                          </Box>
                          <Typography
                            variant="body2"
                            sx={{
                              fontSize: '0.875rem',
                              color: 'text.secondary',
                              mb: 1.5,
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                              lineHeight: 1.4,
                            }}
                          >
                            {table.description}
                          </Typography>
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1.5 }}>
                            {table.tags.map((tag) => (
                              <Chip
                                key={tag}
                                label={tag}
                                size="small"
                                variant="outlined"
                                sx={{ fontSize: '0.65rem', height: 20 }}
                              />
                            ))}
                          </Box>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'text.secondary' }}>
                            <Typography variant="caption">
                              {table.rowCount?.toLocaleString()} rows
                            </Typography>
                            <Typography variant="caption">{table.owner}</Typography>
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              )}
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Detail Drawer */}
      <Drawer
        anchor="right"
        open={!!selectedTable}
        onClose={handleCloseDrawer}
        variant="persistent"
        sx={{
          width: 600,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 600,
            boxSizing: 'border-box',
          },
        }}
      >
        {selectedTable && (
          <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          {/* Header */}
          <Box
            sx={{
              p: 2,
              borderBottom: '1px solid',
              borderColor: 'divider',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <StorageIcon color="primary" />
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {selectedTable.name}
              </Typography>
            </Box>
            <IconButton onClick={handleCloseDrawer} size="small">
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Tabs */}
          <Tabs
            value={detailTab}
            onChange={(_, newValue) => setDetailTab(newValue)}
            sx={{ borderBottom: '1px solid', borderColor: 'divider' }}
          >
            <Tab label="Overview" />
            <Tab label="Sample Data" />
          </Tabs>

          {/* Content */}
          <Box sx={{ flex: 1, overflowY: 'auto' }}>
            {detailTab === 0 && (
              <Box sx={{ p: 2 }}>
                {/* Description */}
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                  Description
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                  {selectedTable.description}
                </Typography>

                {/* Metadata */}
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                  Metadata
                </Typography>
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>Domain</Typography>
                    <Typography variant="body2">{selectedTable.domain}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>Owner</Typography>
                    <Typography variant="body2">{selectedTable.owner}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>Row Count</Typography>
                    <Typography variant="body2">{selectedTable.rowCount?.toLocaleString()}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>Last Updated</Typography>
                    <Typography variant="body2">
                      {new Date(selectedTable.lastUpdated).toLocaleString()}
                    </Typography>
                  </Grid>
                </Grid>

                {/* Tags */}
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                  Tags
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                  {selectedTable.tags.map((tag: string) => (
                    <Chip key={tag} label={tag} size="small" variant="outlined" />
                  ))}
                </Box>

                {/* Columns */}
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                  Columns ({tableDetails?.columns.length || 0})
                </Typography>
                <TableContainer
                  sx={{
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
                  }}
                >
                  <MuiTable>
                    <TableHead>
                      <TableRow>
                        <TableCell>Column Name</TableCell>
                        <TableCell>Data Type</TableCell>
                        <TableCell>Key</TableCell>
                        <TableCell>Classification</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                    {tableDetails?.columns.map((column, index) => (
                      <TableRow key={index} hover sx={{ backgroundColor: 'action.hover' }}>
                        <TableCell sx={{ fontWeight: 500 }}>
                          {column.name}
                          {column.description && (
                            <Tooltip title={column.description}>
                              <InfoIcon
                                fontSize="small"
                                sx={{
                                  ml: 1,
                                  color: 'text.disabled',
                                  verticalAlign: 'middle',
                                }}
                              />
                            </Tooltip>
                          )}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={column.dataType}
                            size="small"
                            variant="outlined"
                            sx={{ fontSize: '0.7rem', height: 20 }}
                          />
                        </TableCell>
                        <TableCell>
                          {column.isPrimaryKey && (
                            <Chip label="PK" size="small" color="primary" sx={{ height: 18, fontSize: '0.65rem' }} />
                          )}
                        </TableCell>
                        <TableCell>
                          {column.classification && (
                            <Chip
                              label={column.classification}
                              size="small"
                              color={
                                column.classification === 'PII' ? 'error' :
                                column.classification === 'Financial' ? 'warning' :
                                column.classification === 'Critical' ? 'success' :
                                'default'
                              }
                              sx={{ height: 20, fontSize: '0.7rem' }}
                            />
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                  </MuiTable>
                </TableContainer>
              </Box>
            )}

            {detailTab === 1 && (
              <Box sx={{ p: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
                  Sample Data (5 rows)
                </Typography>
                {sampleData && sampleData.length > 0 ? (
                  <TableContainer
                    sx={{
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: 2,
                      '& .MuiTableCell-root': {
                        fontSize: '0.875rem',
                      },
                    }}
                  >
                    <MuiTable>
                      <TableHead>
                        <TableRow>
                          {Object.keys(sampleData[0]).map((key) => (
                            <TableCell key={key}>{key}</TableCell>
                          ))}
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {sampleData.map((row, index) => (
                          <TableRow key={index} hover sx={{ backgroundColor: 'action.hover' }}>
                            {Object.values(row).map((value, cellIndex) => (
                              <TableCell key={cellIndex}>{value}</TableCell>
                            ))}
                          </TableRow>
                        ))}
                      </TableBody>
                    </MuiTable>
                  </TableContainer>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 4 }}>
                    <CircularProgress size={24} />
                  </Box>
                )}
              </Box>
            )}
          </Box>
        </Box>
      )}
    </Drawer>
    </Container>
  );
};

export default DataCatalog;
