import { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
} from '@mui/material';
import {
  Add as AddIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
} from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import { accessApi } from '@/services/api';
import { AccessRequest } from '@/types/access';

const AccessRequests = () => {
  const [tabValue, setTabValue] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);

  const { data: myRequests } = useQuery({
    queryKey: ['my-access-requests'],
    queryFn: () => accessApi.getMyRequests(),
  });

  const { data: pendingApprovals } = useQuery({
    queryKey: ['pending-approvals'],
    queryFn: () => accessApi.getPendingApprovals(),
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED': return 'success';
      case 'PENDING': return 'warning';
      case 'REJECTED': return 'error';
      case 'EXPIRED': return 'default';
      default: return 'info';
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', mb: 1 }}>
            Access Requests
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Request access to data resources
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setDialogOpen(true)}>
          Request Access
        </Button>
      </Box>

      {/* Main Content */}
      <Paper sx={{ borderRadius: 3 }}>
        <Tabs
          value={tabValue}
          onChange={(_, newValue) => setTabValue(newValue)}
          sx={{ borderBottom: '1px solid', borderColor: 'divider', px: 2 }}
        >
          <Tab label="My Requests" />
          <Tab label={`Pending Approvals (${pendingApprovals?.length || 0})`} />
        </Tabs>

        {/* My Requests Tab */}
        {tabValue === 0 && (
          <Box sx={{ p: 2 }}>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Resource</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell>Access Level</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Submitted</TableCell>
                    <TableCell>Expires</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {myRequests?.map((request: AccessRequest) => (
                    <TableRow key={request.id} hover>
                      <TableCell>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {request.resourceName}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            {request.resourceId}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip label={request.resourceType} size="small" variant="outlined" />
                      </TableCell>
                      <TableCell>
                        <Chip label={request.accessLevel} size="small" color="primary" />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={request.status}
                          size="small"
                          color={getStatusColor(request.status) as any}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {new Date(request.submittedAt).toLocaleDateString()}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {request.expiryDate ? new Date(request.expiryDate).toLocaleDateString() : 'Never'}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        {request.status === 'PENDING' && (
                          <Button size="small" variant="outlined" color="error">
                            Cancel
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}

        {/* Pending Approvals Tab */}
        {tabValue === 1 && (
          <Box sx={{ p: 2 }}>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Requester</TableCell>
                    <TableCell>Resource</TableCell>
                    <TableCell>Access Level</TableCell>
                    <TableCell>Justification</TableCell>
                    <TableCell>Submitted</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pendingApprovals?.map((request: AccessRequest) => (
                    <TableRow key={request.id} hover>
                      <TableCell>
                        <Typography variant="body2">{request.requester}</Typography>
                      </TableCell>
                      <TableCell>
                        <Box>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {request.resourceName}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            {request.resourceId}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip label={request.accessLevel} size="small" color="primary" />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                          "{request.justification}"
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {new Date(request.submittedAt).toLocaleDateString()}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Stack direction="row" spacing={1} justifyContent="flex-end">
                          <Button
                            size="small"
                            variant="contained"
                            color="success"
                            startIcon={<CheckCircleIcon />}
                          >
                            Approve
                          </Button>
                          <Button
                            size="small"
                            variant="contained"
                            color="error"
                            startIcon={<CancelIcon />}
                          >
                            Reject
                          </Button>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        )}
      </Paper>

      {/* Request Access Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>Request Access</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            select
            label="Resource Type"
            sx={{ mb: 2, mt: 1 }}
          >
            <MenuItem value="TABLE">Table</MenuItem>
            <MenuItem value="API">API</MenuItem>
            <MenuItem value="PIPELINE">Pipeline</MenuItem>
          </TextField>
          <TextField
            fullWidth
            label="Resource Name"
            placeholder="Search for a resource..."
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            select
            label="Access Level"
            sx={{ mb: 2 }}
          >
            <MenuItem value="READ">Read</MenuItem>
            <MenuItem value="WRITE">Write</MenuItem>
            <MenuItem value="ADMIN">Admin</MenuItem>
          </TextField>
          <TextField
            fullWidth
            select
            label="Duration"
            sx={{ mb: 2 }}
          >
            <MenuItem value="TEMPORARY">Temporary</MenuItem>
            <MenuItem value="PERMANENT">Permanent</MenuItem>
          </TextField>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Business Justification"
            placeholder="Explain why you need access..."
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained">Submit Request</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default AccessRequests;
