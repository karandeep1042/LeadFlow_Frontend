import { Box, Typography, Stack, Chip, Tooltip } from '@mui/material';
import { Shield, Building2, UserCheck, User, KeyRound } from 'lucide-react';

const DEMO_ACCOUNTS = [
  {
    role: 'platform_admin',
    label: 'Platform Admin',
    email: 'platformadmin@gmail.com',
    password: 'Password@123',
    icon: Shield,
    color: '#7c3aed',
    bg: '#f5f3ff',
    border: '#ddd6fe',
    description: 'Manage SaaS tenants & system settings',
  },
  {
    role: 'brokerage_admin',
    label: 'Mortgage Broker Admin',
    email: 'brokerageadmin1@yopmail.com',
    password: 'Password@123',
    icon: Building2,
    color: '#2563eb',
    bg: '#eff6ff',
    border: '#bfdbfe',
    description: 'Manage team, webhooks & email automations',
  },
  {
    role: 'advisor',
    label: 'Mortgage Advisor',
    email: 'org1.advisor1@yopmail.com',
    password: 'Password@123',
    icon: UserCheck,
    color: '#059669',
    bg: '#ecfdf5',
    border: '#a7f3d0',
    description: 'Manage live pipeline & document verification',
  },
  {
    role: 'client',
    label: 'Mortgage Client (Borrower)',
    email: 'org1.client2@yopmail.com',
    password: 'Password@123',
    icon: User,
    color: '#d97706',
    bg: '#fffbeb',
    border: '#fde68a',
    description: 'Client document upload & status tracking',
  },
];

export const DemoAccountsBar = ({ onLogin, activeEmail = '', disabled = false }) => (
  <Box
    sx={{
      mt: 3,
      p: 2,
      width: '100%',
      boxSizing: 'border-box',
      borderRadius: 3,
      backgroundColor: '#f8fafc',
      border: '1px dashed #cbd5e1',
    }}
  >
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        columnGap: 1,
        rowGap: 0.5,
        mb: 1.5,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <KeyRound size={16} style={{ color: '#2563eb' }} />
        <Typography
          variant="caption"
          sx={{
            fontWeight: 700,
            color: '#334155',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          Quick Demo Login
        </Typography>
      </Box>
      <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.75rem', whiteSpace: 'nowrap' }}>
        Password@123
      </Typography>
    </Box>

    <Stack
      direction="row"
      useFlexGap
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))',
        gap: 1,
        minWidth: 0,
      }}
    >
      {DEMO_ACCOUNTS.map((account) => {
        const IconComponent = account.icon;
        const isSelected = activeEmail === account.email;

        return (
          <Tooltip key={account.role} title={`${account.description} (${account.email})`} arrow>
            <Chip
              icon={<IconComponent size={14} style={{ color: account.color, marginLeft: 6 }} />}
              label={account.label}
              onClick={() => onLogin(account)}
              disabled={disabled}
              aria-label={`Log in as ${account.label}`}
              variant={isSelected ? 'filled' : 'outlined'}
              sx={{
                cursor: 'pointer',
                width: '100%',
                height: 'auto',
                minWidth: 0,
                justifyContent: 'flex-start',
                borderColor: isSelected ? account.color : account.border,
                backgroundColor: isSelected ? account.bg : '#ffffff',
                color: isSelected ? account.color : '#334155',
                fontWeight: 600,
                fontSize: '0.75rem',
                py: 0.5,
                transition: 'all 0.15s ease',
                '& .MuiChip-label': {
                  whiteSpace: 'normal',
                  overflowWrap: 'anywhere',
                  lineHeight: 1.25,
                },
                '&:hover': {
                  backgroundColor: account.bg,
                  borderColor: account.color,
                },
              }}
            />
          </Tooltip>
        );
      })}
    </Stack>
  </Box>
);

export default DemoAccountsBar;
