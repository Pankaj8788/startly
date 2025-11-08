import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Grid,
  Paper,
  Button,
  Chip,
  Divider,
  Stack,
  Avatar,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import EmailIcon from "@mui/icons-material/Email";
import BoltIcon from "@mui/icons-material/Bolt";
import UpdateIcon from "@mui/icons-material/Update";
import ShieldIcon from "@mui/icons-material/Security";
import CollapseAllIcon from "@mui/icons-material/UnfoldLess";
import ExpandAllIcon from "@mui/icons-material/UnfoldMore";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CancelIcon from "@mui/icons-material/Cancel";
import GavelIcon from "@mui/icons-material/Gavel";
import WrenchIcon from "@mui/icons-material/Build";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CloseCircleIcon from "@mui/icons-material/HighlightOff";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import PhoneIcon from "@mui/icons-material/Phone";
import ChatIcon from "@mui/icons-material/Chat";
import HeadsetMicIcon from "@mui/icons-material/HeadsetMic";
import ClockIcon from "@mui/icons-material/AccessTime";
import CashRefundIcon from "@mui/icons-material/MonetizationOn";
import ProgressWrenchIcon from "@mui/icons-material/BuildCircle";
import ShieldCheckIcon from "@mui/icons-material/VerifiedUser";
import iPaisaLogo from "../Assets/iPaisaLogo/iPaisaLogo2.png";

const iconMap = {
  "shield-account": <ShieldIcon color="primary" />,
  database: <BoltIcon color="secondary" />,
  cog: <BoltIcon color="action" />,
  security: <ShieldIcon color="success" />,
  "share-variant": <BoltIcon color="info" />,
  "account-check": <ShieldIcon color="warning" />,
  "baby-face": <BoltIcon color="error" />,
  update: <UpdateIcon color="primary" />,
  "lightning-bolt": <BoltIcon color="warning" />,
  "arrow-expand-all": <ExpandAllIcon />,
  "arrow-collapse-all": <CollapseAllIcon />,
  "information-outline": <InfoOutlinedIcon color="primary" />,
  "progress-wrench": <ProgressWrenchIcon color="info" />,
  "account-plus": <AccountCircleIcon color="primary" />,
  cancel: <CancelIcon color="error" />,
  "cash-refund": <CashRefundIcon color="success" />,
  "close-circle": <CloseCircleIcon color="error" />,
  gavel: <GavelIcon color="secondary" />,
  wrench: <WrenchIcon color="action" />,
  "shield-check": <ShieldCheckIcon color="primary" />,
  "clock-outline": <ClockIcon color="primary" />,
  headset: <HeadsetMicIcon color="primary" />,
  chat: <ChatIcon color="primary" />,
  email: <EmailIcon color="primary" />,
  phone: <PhoneIcon color="primary" />,
};

const Policies = () => {
  const [policy, setPolicy] = useState(null);
  const [expanded, setExpanded] = useState([]);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    fetch("https://testapimob.ipaisa.co.in/policies/1")
      .then((res) => res.json())
      .then((data) => {
        setPolicy(data.body.data);
      })
      .catch(() => setPolicy(null));
  }, []);

  const handleExpandAll = () => {
    if (policy?.sections) {
      setExpanded(policy.sections.map((s) => s.id));
    }
  };
  const handleCollapseAll = () => setExpanded([]);
  const handleAccordionChange = (id) => (_e, isExp) => {
    setExpanded((prev) =>
      isExp ? [...prev, id] : prev.filter((item) => item !== id)
    );
  };

  if (!policy) {
    return (
      <Box p={4} display="flex" justifyContent="center" alignItems="center">
        <Typography variant="h6">Loading Policy...</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        py: isMobile ? 2 : 6,
        px: isMobile ? 1 : 4,
      }}
    >
      {/* Hero Section */}
      <Paper
        elevation={4}
        sx={{
          borderRadius: 4,
          p: isMobile ? 2 : 4,
          mb: 4,
          background: "linear-gradient(120deg, #ffffff 60%, #e3f2fd 100%)",
        }}
      >
        <Stack direction={isMobile ? "column" : "row"} spacing={3} alignItems="center">
          <Avatar
            sx={{ width: 72, height: 72, bgcolor: "white", fontSize: 40 }}
            src={iPaisaLogo}
            alt="iPaisa Logo"
          />
          <Box flex={1}>
            <Typography variant={isMobile ? "h5" : "h4"} fontWeight={700} gutterBottom>
              {policy.heroSection?.title || "Policy"}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
              {policy.heroSection?.subtitle}
            </Typography>
            <Chip
              label={`Effective: ${policy.heroSection?.effective_date || policy.metadata?.effective_date}`}
              color="primary"
              size="small"
              sx={{ mt: 1 }}
            />
          </Box>
        </Stack>
      </Paper>

      {/* Metadata */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={6} sm={3}>
          <Typography variant="caption" color="text.secondary">
            Version
          </Typography>
          <Typography variant="body2">{policy.metadata?.version}</Typography>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Typography variant="caption" color="text.secondary">
            App Version
          </Typography>
          <Typography variant="body2">{policy.metadata?.app_version}</Typography>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Typography variant="caption" color="text.secondary">
            Last Updated
          </Typography>
          <Typography variant="body2">{policy.metadata?.last_updated_date}</Typography>
        </Grid>
        <Grid item xs={6} sm={3}>
          <Typography variant="caption" color="text.secondary">
            Phase
          </Typography>
          <Typography variant="body2">{policy.metadata?.current_phase}</Typography>
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <Stack direction="row" spacing={2} mb={2}>
        <Button
          variant="outlined"
          startIcon={<ExpandAllIcon />}
          onClick={handleExpandAll}
        >
          Expand All
        </Button>
        <Button
          variant="outlined"
          startIcon={<CollapseAllIcon />}
          onClick={handleCollapseAll}
        >
          Collapse All
        </Button>
      </Stack>

      {/* Sections Accordion */}
      <Box mb={4}>
        {policy.sections?.map((section) => (
          <Accordion
            key={section.id}
            expanded={expanded.includes(section.id)}
            onChange={handleAccordionChange(section.id)}
            sx={{
              mb: 2,
              borderRadius: 2,
              boxShadow: 2,
              background: "rgba(255,255,255,0.95)",
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              sx={{ alignItems: "center" }}
            >
              <Stack direction="row" spacing={2} alignItems="center">
                <Box>{iconMap[section.icon] || <ShieldIcon color="primary" />}</Box>
                <Typography variant="h6" fontWeight={600}>
                  {section.title}
                </Typography>
              </Stack>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant="body1" color="text.secondary" sx={{ whiteSpace: "pre-line" }}>
                {section.content}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>

      {/* Support Section */}
      {policy.supportSection && (
        <Paper
          elevation={2}
          sx={{
            borderRadius: 3,
            p: isMobile ? 2 : 3,
            mb: 3,
            background: "linear-gradient(90deg, #e3f2fd 60%, #fff 100%)",
          }}
        >
          <Stack direction={isMobile ? "column" : "row"} spacing={2} alignItems="center">
            <Box>{iconMap[policy.supportSection.icon] || <HeadsetMicIcon color="primary" />}</Box>
            <Box flex={1}>
              <Typography variant="subtitle1" fontWeight={600}>
                {policy.supportSection.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {policy.supportSection.description}
              </Typography>
              <Stack direction="row" spacing={2} mt={1}>
                {policy.supportSection.methods?.map((method) => (
                  <Chip
                    key={method.id}
                    icon={iconMap[method.icon] || <InfoOutlinedIcon />}
                    label={method.text}
                    color="primary"
                    variant="outlined"
                  />
                ))}
              </Stack>
            </Box>
            {policy.supportSection.button && (
              <Button
                variant="contained"
                color="primary"
                startIcon={iconMap[policy.supportSection.button.icon] || <EmailIcon />}
                sx={{ minWidth: 180 }}
              >
                {policy.supportSection.button.text}
              </Button>
            )}
          </Stack>
        </Paper>
      )}

      {/* Footer */}
      <Divider sx={{ my: 3 }} />
      <Stack direction={isMobile ? "column" : "row"} spacing={2} alignItems="center" justifyContent="space-between">
        <Stack direction="row" spacing={1} alignItems="center">
          <UpdateIcon color="action" />
          <Typography variant="caption" color="text.secondary">
            Last Updated: {policy.footer?.update_info?.last_updated || policy.metadata?.last_updated_date}
          </Typography>
        </Stack>
        <Typography variant="caption" color="text.secondary">
          {policy.footer?.note}
        </Typography>
      </Stack>
    </Box>
  );
};

export default Policies; 