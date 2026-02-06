import { useState, useEffect, useRef } from 'react';
import {
  Search as SearchIcon
} from '@mui/icons-material';
import {
  Box,
  Container,
  TextField,
  Paper,
  Tabs,
  Tab,
  Typography,
  Card,
  CardContent,
  Chip,
  Button,
  InputAdornment,
  CircularProgress,
  Alert,
  MenuItem,
  Fade,
  Zoom
} from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { searchApi } from '@/services/api';
import {
  CatalogResult,
  RuleResult,
  MarketplaceResult,
  WikiResult,
  PipelineResult
} from '@/types/search';

// Tab panel component
function TabPanel({ children, value, index }: { children: React.ReactNode; value: number; index: number }) {
  return (
    <div role="tabpanel" hidden={value !== index}>
      <Fade in={value === index} timeout={300}>
        <Box sx={{ py: 3 }}>{value === index && children}</Box>
      </Fade>
    </div>
  );
}

// Result card components with modern design
const CatalogResultCard: React.FC<{ result: CatalogResult }> = ({ result }) => (
  <Card
    sx={{
      mb: 1.5,
      border: '1px solid',
      borderColor: 'divider',
      transition: 'all 0.2s',
      '&:hover': {
        borderColor: 'primary.main',
        transform: 'translateY(-2px)',
      },
    }}
  >
    <CardContent sx={{ p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'primary.main' }}>
              {result.tableName}
            </Typography>
            <Chip
              label={result.domain}
              size="small"
              sx={{
                height: 20,
                fontSize: '0.7rem',
                bgcolor: 'primary.main',
                color: 'white',
                fontWeight: 500,
              }}
            />
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
            {result.description}
          </Typography>
        </Box>
      </Box>
      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 1 }}>
        {result.tags.map((tag) => (
          <Chip
            key={tag}
            label={tag}
            size="small"
            variant="outlined"
            sx={{ fontSize: '0.65rem', height: 20 }}
          />
        ))}
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="caption" color="text.secondary">
          Owner: <strong>{result.owner}</strong>
        </Typography>
        <Chip
          label={`Matched: ${result.matchType}`}
          size="small"
          sx={{ bgcolor: 'action.hover', fontSize: '0.7rem' }}
        />
      </Box>
    </CardContent>
  </Card>
);

const RuleResultCard: React.FC<{ result: RuleResult }> = ({ result }) => (
  <Card
    sx={{
      mb: 1.5,
      border: '1px solid',
      borderColor: 'divider',
      transition: 'all 0.2s',
      '&:hover': {
        borderColor: 'primary.main',
        transform: 'translateY(-2px)',
      },
    }}
  >
    <CardContent sx={{ p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
            {result.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
            {result.description}
          </Typography>
        </Box>
      </Box>
      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 1.5 }}>
        <Chip label={result.type} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />
        <Chip
          label={result.severity}
          size="small"
          sx={{
            bgcolor: result.severity === 'HIGH' ? 'error.main' : result.severity === 'MEDIUM' ? 'warning.main' : 'info.main',
            color: 'white',
            fontSize: '0.7rem',
          }}
        />
        <Chip
          label={result.status}
          size="small"
          sx={{
            bgcolor: result.status === 'ACTIVE' ? 'success.main' : 'default',
            color: result.status === 'ACTIVE' ? 'white' : 'inherit',
            fontSize: '0.7rem',
          }}
        />
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="caption" color="text.secondary">
            Target: <strong>{result.targetTable}.{result.targetColumn}</strong>
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ ml: 2 }}>
            Pass Rate: <strong>{result.passRate}%</strong>
          </Typography>
        </Box>
        <Typography variant="caption" color="text.secondary">
          by {result.createdBy}
        </Typography>
      </Box>
    </CardContent>
  </Card>
);

const MarketplaceResultCard: React.FC<{ result: MarketplaceResult }> = ({ result }) => (
  <Card
    sx={{
      mb: 1.5,
      border: '1px solid',
      borderColor: 'divider',
      transition: 'all 0.2s',
      '&:hover': {
        borderColor: 'primary.main',
        transform: 'translateY(-2px)',
      },
    }}
  >
    <CardContent sx={{ p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'primary.main' }}>
              {result.name}
            </Typography>
            <Chip label={result.method} size="small" sx={{ fontSize: '0.7rem', fontWeight: 600 }} />
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
            {result.description}
          </Typography>
        </Box>
        <Chip
          label={result.status}
          size="small"
          sx={{
            bgcolor: result.status === 'ACTIVE' ? 'success.main' : result.status === 'BETA' ? 'info.main' : 'default',
            color: result.status !== 'DEPRECATED' ? 'white' : 'inherit',
            fontSize: '0.7rem',
          }}
        />
      </Box>
      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 1 }}>
        {result.tags.map((tag) => (
          <Chip key={tag} label={tag} size="small" variant="outlined" sx={{ fontSize: '0.65rem', height: 20 }} />
        ))}
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="caption" color="text.secondary">
          <strong>{result.provider}</strong> • v{result.version}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {result.consumers} consumers
        </Typography>
      </Box>
    </CardContent>
  </Card>
);

const WikiResultCard: React.FC<{ result: WikiResult }> = ({ result }) => (
  <Card
    sx={{
      mb: 1.5,
      border: '1px solid',
      borderColor: 'divider',
      transition: 'all 0.2s',
      '&:hover': {
        borderColor: 'primary.main',
        transform: 'translateY(-2px)',
      },
    }}
  >
    <CardContent sx={{ p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'primary.main', mb: 0.5 }}>
            {result.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {result.body}
          </Typography>
        </Box>
      </Box>
      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 1 }}>
        {result.tags.map((tag) => (
          <Chip key={tag} label={tag} size="small" variant="outlined" sx={{ fontSize: '0.65rem', height: 20 }} />
        ))}
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Chip icon={<span>👍</span>} label={result.votes} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />
          <Chip
            label={`${result.answerCount} answers`}
            size="small"
            sx={{
              bgcolor: result.answerCount > 0 ? 'success.main' : 'warning.main',
              color: 'white',
              fontSize: '0.7rem',
            }}
          />
        </Box>
        <Typography variant="caption" color="text.secondary">
          by {result.author}
        </Typography>
      </Box>
    </CardContent>
  </Card>
);

const PipelineResultCard: React.FC<{ result: PipelineResult }> = ({ result }) => (
  <Card
    sx={{
      mb: 1.5,
      border: '1px solid',
      borderColor: 'divider',
      transition: 'all 0.2s',
      '&:hover': {
        borderColor: 'primary.main',
        transform: 'translateY(-2px)',
      },
    }}
  >
    <CardContent sx={{ p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
            {result.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
            {result.description}
          </Typography>
        </Box>
        <Chip
          label={result.status}
          size="small"
          sx={{
            bgcolor: result.status === 'ACTIVE' ? 'success.main' : result.status === 'ERROR' ? 'error.main' : 'default',
            color: result.status === 'ACTIVE' || result.status === 'ERROR' ? 'white' : 'inherit',
            fontSize: '0.7rem',
          }}
        />
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="caption" color="text.secondary">
          {result.sourceType} → {result.targetType} • {result.domain}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {new Date(result.lastRun).toLocaleString()}
        </Typography>
      </Box>
    </CardContent>
  </Card>
);

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [filters] = useState<{ domain?: string; type?: string }>({});
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Debounce search input for suggestions only
  useEffect(() => {
    const timer = setTimeout(() => {
      // Don't auto-search on type, only for suggestions
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Search query with React Query - only enabled when search is triggered
  const { data: searchResults, isLoading, isError } = useQuery({
    queryKey: ['search', debouncedQuery, filters],
    queryFn: () => searchApi.universalSearch(debouncedQuery, filters),
    enabled: hasSearched && debouncedQuery.length > 0,
    staleTime: 5000,
  });

  // Suggestions query
  const { data: suggestions } = useQuery({
    queryKey: ['suggestions', searchQuery],
    queryFn: () => searchApi.getSuggestions(searchQuery),
    enabled: searchQuery.length >= 2 && suggestionsOpen,
    staleTime: 5000,
  });

  const handleSearch = () => {
    setDebouncedQuery(searchQuery);
    setHasSearched(true);
    setSuggestionsOpen(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
      setSuggestionsOpen(false);
    }
  };

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleSuggestionClick = (suggestion: string) => {
    const searchText = suggestion.replace(/^(Table|Rule|API|Wiki|Pipeline): /, '');
    setSearchQuery(searchText);
    setDebouncedQuery(searchText);
    setSuggestionsOpen(false);
  };

  // Tab labels with counts
  const tabLabels = [
    `Catalog ${searchResults?.dataCatalog?.length ? `(${searchResults.dataCatalog.length})` : ''}`,
    `Rules ${searchResults?.rules?.length ? `(${searchResults.rules.length})` : ''}`,
    `APIs ${searchResults?.marketplace?.length ? `(${searchResults.marketplace.length})` : ''}`,
    `Wiki ${searchResults?.wiki?.length ? `(${searchResults.wiki.length})` : ''}`,
    `Pipelines ${searchResults?.pipelines?.length ? `(${searchResults.pipelines.length})` : ''}`,
  ];

  // Get total results count
  const getTotalCount = () => {
    if (!searchResults) return 0;
    return (searchResults.dataCatalog?.length || 0) +
           (searchResults.rules?.length || 0) +
           (searchResults.marketplace?.length || 0) +
           (searchResults.wiki?.length || 0) +
           (searchResults.pipelines?.length || 0);
  };

  return (
    <Container maxWidth={false} sx={{ py: 8, px: { xs: 2, md: 4 } }}>
      {/* Clean Google-Style Hero Section */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 6,
          mt: 2
        }}
      >
        {/* Logo-style Title */}
        <Box
          sx={{
            mb: 4,
            display: 'flex',
            alignItems: 'center',
            gap: 2
          }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              background: 'linear-gradient(135deg, #2563eb 0%, #0891b2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '24px',
              fontWeight: 700,
            }}
          >
            DP
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              color: 'text.primary',
              letterSpacing: '-0.02em',
              background: 'linear-gradient(135deg, #2563eb 0%, #0891b2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Data Portal Enterprise
          </Typography>
        </Box>

        {/* Search Section - Centered */}
        <Box sx={{ width: '100%', maxWidth: 650, position: 'relative' }}>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <TextField
              inputRef={searchInputRef}
              fullWidth
              placeholder="Search for tables, rules, APIs, wiki articles, or pipelines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSuggestionsOpen(true)}
              onBlur={() => setTimeout(() => setSuggestionsOpen(false), 200)}
              onKeyPress={handleKeyPress}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                ),
                sx: {
                  backgroundColor: 'background.paper',
                  borderRadius: 6,
                  height: 52,
                  fontSize: '1rem',
                  boxShadow: '0 1px 6px rgba(32,33,36,0.28)',
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'transparent',
                    borderWidth: 0,
                  },
                  '&:hover': {
                    boxShadow: '0 1px 6px rgba(32,33,36,0.28), 0 2px 4px rgba(32,33,36,0.15)',
                  },
                  '&.Mui-focused': {
                    boxShadow: '0 1px 6px rgba(32,33,36,0.28), 0 2px 4px rgba(32,33,36,0.15)',
                  },
                },
              }}
            />
            <Button
              variant="contained"
              onClick={handleSearch}
              endIcon={<SearchIcon />}
              sx={{
                height: 52,
                minWidth: 120,
                borderRadius: 6,
                fontWeight: 600,
                textTransform: 'none',
                px: 3,
                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
                transition: 'all 0.2s ease',
                '&:hover': {
                  background: 'linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%)',
                  boxShadow: '0 6px 16px rgba(37, 99, 235, 0.4)',
                  transform: 'translateY(-1px)',
                },
                '&:active': {
                  transform: 'translateY(0)',
                  boxShadow: '0 2px 8px rgba(37, 99, 235, 0.3)',
                },
              }}
            >
              Search
            </Button>
          </Box>

          {/* Suggestions dropdown */}
          {suggestionsOpen && suggestions && suggestions.length > 0 && (
            <Paper
              elevation={4}
              sx={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                zIndex: 10,
                mt: 1,
                maxHeight: 300,
                overflow: 'auto',
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              {suggestions.map((suggestion, index) => (
                <MenuItem
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  sx={{
                    borderBottom: index !== suggestions.length - 1 ? '1px solid' : 'none',
                    borderColor: 'divider',
                    py: 1.5,
                  }}
                >
                  <Typography variant="body2">{suggestion}</Typography>
                </MenuItem>
              ))}
            </Paper>
          )}
        </Box>
      </Box>

      {/* Loading state */}
      {isLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      )}

      {/* Error state */}
      {isError && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
          An error occurred while searching. Please try again later.
        </Alert>
      )}

      {/* Results */}
      {searchResults && !isLoading && (
        <Zoom in={true} timeout={300}>
          <Box sx={{ maxWidth: 1400, mx: 'auto' }}>
            {/* Result count */}
            {getTotalCount() > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Found <strong>{getTotalCount()}</strong> results for "<strong>{debouncedQuery}</strong>"
                </Typography>
              </Box>
            )}

            {/* Empty state */}
            {getTotalCount() === 0 && debouncedQuery && (
              <Box
                sx={{
                  textAlign: 'center',
                  py: 12,
                  px: 3,
                }}
              >
                <SearchIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2, opacity: 0.5 }} />
                <Typography variant="h6" sx={{ color: 'text.primary', mb: 1 }}>
                  No results found
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Try different keywords or clear filters to broaden your search
                </Typography>
              </Box>
            )}

            {/* Tabs */}
            {getTotalCount() > 0 && (
              <Paper
                elevation={0}
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 3,
                  overflow: 'hidden',
                }}
              >
                <Tabs
                  value={tabValue}
                  onChange={handleTabChange}
                  variant="scrollable"
                  scrollButtons="auto"
                  sx={{
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    backgroundColor: 'background.paper',
                  }}
                >
                  {tabLabels.map((label, index) => (
                    <Tab key={index} label={label} />
                  ))}
                </Tabs>

                {/* Data Catalog Results */}
                <TabPanel value={tabValue} index={0}>
                  {searchResults.dataCatalog?.map((result) => (
                    <CatalogResultCard key={result.id} result={result} />
                  ))}
                </TabPanel>

                {/* Rules Results */}
                <TabPanel value={tabValue} index={1}>
                  {searchResults.rules?.map((result) => (
                    <RuleResultCard key={result.id} result={result} />
                  ))}
                </TabPanel>

                {/* Marketplace Results */}
                <TabPanel value={tabValue} index={2}>
                  {searchResults.marketplace?.map((result) => (
                    <MarketplaceResultCard key={result.id} result={result} />
                  ))}
                </TabPanel>

                {/* Wiki Results */}
                <TabPanel value={tabValue} index={3}>
                  {searchResults.wiki?.map((result) => (
                    <WikiResultCard key={result.id} result={result} />
                  ))}
                </TabPanel>

                {/* Pipelines Results */}
                <TabPanel value={tabValue} index={4}>
                  {searchResults.pipelines?.map((result) => (
                    <PipelineResultCard key={result.id} result={result} />
                  ))}
                </TabPanel>
              </Paper>
            )}
          </Box>
        </Zoom>
      )}

    </Container>
  );
};

export default Explore;
