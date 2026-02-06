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
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Badge,
  Alert,
} from '@mui/material';
import {
  CheckCircle as CheckCircleIcon,
  Pending as PendingIcon,
  Error as ErrorIcon,
  Announcement as AnnouncementIcon,
  Bookmark as BookmarkIcon,
  Timeline as TimelineIcon,
  Notifications as NotificationsIcon,
  ArrowForward as ArrowForwardIcon,
} from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '@/services/api';

const MyDashboard = () => {
  const { data: dashboard, isLoading } = useQuery({
    queryKey: ['user-dashboard'],
    queryFn: () => dashboardApi.getUserDashboard(),
  });

  const getActionIcon = (type: string) => {
    switch (type) {
      case 'ACCESS_REQUEST': return <PendingIcon color="warning" />;
      case 'RULE_REVIEW': return <CheckCircleIcon color="info" />;
      default: return <AnnouncementIcon />;
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'ERROR': return <ErrorIcon color="error" />;
      case 'SUCCESS': return <CheckCircleIcon color="success" />;
      case 'WARNING': return <AnnouncementIcon color="warning" />;
      default: return <NotificationsIcon color="info" />;
    }
  };

  if (isLoading) {
    return (
      <Container maxWidth="xl" sx={{ py: 2 }}>
        <Typography variant="h4">My Dashboard</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', mb: 1 }}>
          My Dashboard
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Your personal workspace and notifications
        </Typography>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <CheckCircleIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  My Rules
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {dashboard?.summaryMetrics.myRulesCount}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <PendingIcon sx={{ mr: 1, color: 'warning.main' }} />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Pending Actions
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {dashboard?.summaryMetrics.pendingApprovals}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <BookmarkIcon sx={{ mr: 1, color: 'success.main' }} />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Bookmarks
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {dashboard?.summaryMetrics.bookmarksCount}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <Badge badgeContent={dashboard?.summaryMetrics.unreadNotifications} color="error">
                  <NotificationsIcon sx={{ color: 'info.main' }} />
                </Badge>
                <Typography variant="body2" sx={{ color: 'text.secondary', ml: 1 }}>
                  Notifications
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>
                {dashboard?.notifications?.length || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        {/* Pending Actions */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, borderRadius: 3, height: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Pending Actions
              </Typography>
              <Chip label={`${dashboard?.pendingActions?.length || 0} items`} size="small" color="warning" />
            </Box>
            <Stack spacing={1}>
              {dashboard?.pendingActions.map((action: any) => (
                <Alert
                  key={action.id}
                  severity={action.priority === 'HIGH' ? 'warning' : 'info'}
                  icon={getActionIcon(action.type)}
                  action={
                    <Button size="small" variant="outlined" endIcon={<ArrowForwardIcon />}>
                      Review
                    </Button>
                  }
                >
                  <Typography variant="body2">{action.title}</Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {action.description}
                  </Typography>
                </Alert>
              ))}
            </Stack>
          </Paper>
        </Grid>

        {/* Notifications */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, borderRadius: 3, height: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Recent Notifications
              </Typography>
              <Button size="small">Mark All Read</Button>
            </Box>
            <List dense>
              {dashboard?.notifications.slice(0, 5).map((notif: any) => (
                <ListItemButton key={notif.id} selected={!notif.read}>
                  <ListItemIcon>
                    {getNotificationIcon(notif.type)}
                  </ListItemIcon>
                  <ListItemText
                    primary={notif.message}
                    secondary={new Date(notif.timestamp).toLocaleString()}
                  />
                </ListItemButton>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* My Rules */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              My Rules
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Rule Name</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Pass Rate</TableCell>
                    <TableCell>Last Run</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {dashboard?.myRules.map((rule: any) => (
                    <TableRow key={rule.id} hover>
                      <TableCell>{rule.name}</TableCell>
                      <TableCell>
                        <Chip label={rule.status} size="small" color={rule.status === 'ACTIVE' ? 'success' : 'default'} />
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {rule.passRate}%
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="caption">
                          {new Date(rule.lastRun).toLocaleDateString()}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        {/* Bookmarks */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                My Bookmarks
              </Typography>
              <Button size="small">View All</Button>
            </Box>
            <List dense>
              {dashboard?.bookmarks.map((bookmark: any) => (
                <ListItemButton key={bookmark.id}>
                  <ListItemIcon>
                    <BookmarkIcon color="primary" />
                  </ListItemIcon>
                  <ListItemText
                    primary={bookmark.name}
                    secondary={`${bookmark.type} • ${bookmark.domain}`}
                  />
                </ListItemButton>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Recent Activity
              </Typography>
              <TimelineIcon sx={{ color: 'text.secondary' }} />
            </Box>
            <List dense>
              {dashboard?.recentActivity.map((activity: any) => (
                <ListItem key={activity.id}>
                  <ListItemIcon>
                    <CheckCircleIcon sx={{ color: 'success.main' }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography variant="body2">
                        <strong>{activity.action}</strong> - {activity.description}
                      </Typography>
                    }
                    secondary={new Date(activity.timestamp).toLocaleString()}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default MyDashboard;
