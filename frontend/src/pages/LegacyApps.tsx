import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  Chip,
  Stack,
  Divider,
} from '@mui/material';
import {
  Business as BusinessIcon,
  Code as CodeIcon,
  Link as LinkIcon,
  Email as EmailIcon,
} from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import { legacyApi } from '@/services/api';
import { LegacyApplication } from '@/types/legacy';

const LegacyApps = () => {
  const { data: applications, isLoading } = useQuery({
    queryKey: ['legacy-apps'],
    queryFn: () => legacyApi.getAllApplications(),
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'success';
      case 'DEPRECATED': return 'error';
      case 'MIGRATION_PLANNED': return 'warning';
      default: return 'info';
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', mb: 1 }}>
            Legacy Applications
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Register and document legacy/classic applications
          </Typography>
        </Box>
        <Button variant="contained">
          Register Application
        </Button>
      </Box>

      {/* Applications Grid */}
      {isLoading ? (
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Loading applications...
        </Typography>
      ) : (
        <Grid container spacing={2}>
          {applications?.map((app: LegacyApplication) => (
            <Grid item xs={12} md={6} lg={4} key={app.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flex: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {app.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {app.description}
                      </Typography>
                    </Box>
                    <Chip
                      label={app.status.replace('_', ' ')}
                      size="small"
                      color={getStatusColor(app.status) as any}
                    />
                  </Box>

                  <Stack spacing={1} sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CodeIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                      <Typography variant="body2">{app.technology}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <BusinessIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                      <Typography variant="body2">{app.owner}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <EmailIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                      <Typography variant="body2">{app.contactEmail}</Typography>
                    </Box>
                  </Stack>

                  <Divider sx={{ my: 2 }} />

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary', mb: 1, display: 'block' }}>
                      Data Dependencies ({app.dataDependencies.length})
                    </Typography>
                    <Stack direction="row" spacing={0.5} flexWrap="wrap">
                      {app.dataDependencies.map((dep, idx) => (
                        <Chip key={idx} label={dep} size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 22 }} />
                      ))}
                    </Stack>
                  </Box>

                  <Grid container spacing={1} sx={{ mb: 2 }}>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        Pipelines: {app.associatedPipelines}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        Deployed: {app.deploymentYear}
                      </Typography>
                    </Grid>
                  </Grid>

                  {app.migrationPlan && (
                    <Box sx={{ mb: 2, p: 1, bgcolor: 'warning.lighter', borderRadius: 1 }}>
                      <Typography variant="caption" sx={{ fontWeight: 600 }}>
                        Migration: {app.migrationPlan}
                      </Typography>
                    </Box>
                  )}

                  <Stack direction="row" spacing={1} sx={{ mt: 'auto' }}>
                    <Button size="small" variant="outlined" href={app.documentationUrl} target="_blank" startIcon={<LinkIcon />}>
                      Docs
                    </Button>
                    <Button size="small" variant="outlined">
                      View Details
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default LegacyApps;
