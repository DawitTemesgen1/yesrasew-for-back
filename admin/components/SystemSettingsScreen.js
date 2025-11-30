import React from 'react';
import {
  Box, Grid, Card, CardContent, Typography, TextField, Button,
  FormControlLabel, Switch, Box as MuiBox
} from '@mui/material';

const SystemSettingsScreen = ({ t }) => {
  return (
    <Box>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {t('generalSettings')}
              </Typography>
              <MuiBox sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <MuiBox>
                  <Typography variant="subtitle2" gutterBottom>
                    {t('siteMaintenance')}
                  </Typography>
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label={t('siteOnline')}
                  />
                  <MuiBox sx={{ mt: 2 }}>
                    <TextField
                      fullWidth
                      label={t('maintenanceMessage')}
                      multiline
                      rows={2}
                      defaultValue="Site is under maintenance. Please check back later."
                    />
                  </MuiBox>
                </MuiBox>

                <MuiBox>
                  <Typography variant="subtitle2" gutterBottom>
                    {t('userRegistration')}
                  </Typography>
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label={t('allowNewRegistrations')}
                  />
                  <FormControlLabel
                    control={<Switch />}
                    label={t('requireEmailVerification')}
                  />
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label={t('allowSocialLogin')}
                  />
                </MuiBox>

                <MuiBox>
                  <Typography variant="subtitle2" gutterBottom>
                    {t('listingSettings')}
                  </Typography>
                  <FormControlLabel
                    control={<Switch />}
                    label={t('requireAdminApproval')}
                  />
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label={t('allowFeaturedListings')}
                  />
                  <MuiBox sx={{ mt: 2 }}>
                    <TextField
                      fullWidth
                      label={t('maxListingsPerUser')}
                      type="number"
                      defaultValue="10"
                    />
                  </MuiBox>
                </MuiBox>

                <MuiBox>
                  <Typography variant="subtitle2" gutterBottom>
                    {t('siteInformation')}
                  </Typography>
                  <TextField
                    fullWidth
                    label={t('siteName')}
                    defaultValue="YesraSew"
                    sx={{ mb: 2 }}
                  />
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label={t('siteDescription')}
                    defaultValue="Quality Gold Marketplace for Ethiopia"
                  />
                  <TextField
                    fullWidth
                    label={t('contactEmail')}
                    type="email"
                    defaultValue="info@yesrasew.com"
                    sx={{ mt: 2 }}
                  />
                  <TextField
                    fullWidth
                    label={t('phoneNumber')}
                    defaultValue="+251 911 234 567"
                    sx={{ mt: 2 }}
                  />
                </MuiBox>

                <Button variant="contained" color="primary">
                  {t('saveSettings')}
                </Button>
              </MuiBox>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {t('systemInfo')}
              </Typography>
              <MuiBox sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <MuiBox>
                  <Typography variant="body2" color="text.secondary">
                    {t('serverStatus')}
                  </Typography>
                  <Typography variant="body2" component="span" sx={{ ml: 1 }}>
                    Online
                  </Typography>
                </MuiBox>
                <MuiBox>
                  <Typography variant="body2" color="text.secondary">
                    {t('databaseStatus')}
                  </Typography>
                  <Typography variant="body2" component="span" sx={{ ml: 1 }}>
                    Connected
                  </Typography>
                </MuiBox>
                <MuiBox>
                  <Typography variant="body2" color="text.secondary">
                    {t('lastBackup')}
                  </Typography>
                  <Typography variant="body2" component="span" sx={{ ml: 1 }}>
                    2 hours ago
                  </Typography>
                </MuiBox>
                <MuiBox>
                  <Typography variant="body2" color="text.secondary">
                    {t('storageUsed')}
                  </Typography>
                  <Typography variant="body2" component="span" sx={{ ml: 1 }}>
                    2.3 GB / 10 GB
                  </Typography>
                </MuiBox>
                <MuiBox>
                  <Typography variant="body2" color="text.secondary">
                    {t('systemVersion')}
                  </Typography>
                  <Typography variant="body2" component="span" sx={{ ml: 1 }}>
                    v2.1.0
                  </Typography>
                </MuiBox>
                <MuiBox>
                  <Typography variant="body2" color="text.secondary">
                    {t('uptime')}
                  </Typography>
                  <Typography variant="body2" component="span" sx={{ ml: 1 }}>
                    45 days, 12 hours
                  </Typography>
                </MuiBox>
              </MuiBox>
            </CardContent>
          </Card>

          <Card sx={{ mt: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {t('performanceSettings')}
              </Typography>
              <MuiBox sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label={t('enableCaching')}
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label={t('enableCompression')}
                />
                <FormControlLabel
                  control={<Switch />}
                  label={t('debugMode')}
                />
                <MuiBox sx={{ mt: 2 }}>
                  <TextField
                    fullWidth
                    label={t('cacheTimeout')}
                    type="number"
                    defaultValue="3600"
                    helperText={t('seconds')}
                  />
                </MuiBox>
              </MuiBox>
            </CardContent>
          </Card>

          <Card sx={{ mt: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {t('securitySettings')}
              </Typography>
              <MuiBox sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label={t('enableTwoFactor')}
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label={t('forceSSL')}
                />
                <FormControlLabel
                  control={<Switch />}
                  label={t('enableCaptcha')}
                />
                <MuiBox sx={{ mt: 2 }}>
                  <TextField
                    fullWidth
                    label={t('sessionTimeout')}
                    type="number"
                    defaultValue="30"
                    helperText={t('minutes')}
                  />
                </MuiBox>
              </MuiBox>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SystemSettingsScreen;
