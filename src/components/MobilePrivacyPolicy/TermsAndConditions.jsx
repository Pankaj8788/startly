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
  Alert,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import EmailIcon from "@mui/icons-material/Email";
import BoltIcon from "@mui/icons-material/Bolt";
import UpdateIcon from "@mui/icons-material/Update";
import ShieldIcon from "@mui/icons-material/Security";
import CollapseAllIcon from "@mui/icons-material/UnfoldLess";
import ExpandAllIcon from "@mui/icons-material/UnfoldMore";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CopyrightIcon from "@mui/icons-material/Copyright";
import AlertCircleIcon from "@mui/icons-material/ErrorOutline";
import CheckboxMarkedCircleIcon from "@mui/icons-material/CheckCircleOutline";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import AccountQuestionIcon from "@mui/icons-material/HelpOutline";
import ClipboardCheckIcon from "@mui/icons-material/AssignmentTurnedIn";
import BankOffIcon from "@mui/icons-material/AccountBalanceOutlined";
import ClockAlertIcon from "@mui/icons-material/AccessAlarm";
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
  information: <InfoOutlinedIcon color="primary" />,
  "file-document-outline": <InfoOutlinedIcon color="primary" />,
  copyright: <CopyrightIcon color="primary" />,
  "alert-circle": <AlertCircleIcon color="error" />,
  "checkbox-marked-circle": <CheckboxMarkedCircleIcon color="success" />,
  "lightbulb-on": <LightbulbIcon color="warning" />,
  "account-question": <AccountQuestionIcon color="primary" />,
  "clipboard-check": <ClipboardCheckIcon color="success" />,
  "bank-off": <BankOffIcon color="disabled" />,
  "clock-alert-outline": <ClockAlertIcon color="warning" />,
  alert: <AlertCircleIcon color="warning" />,
};

const TermsAndConditions = () => {
  const [policy, setPolicy] = useState(null);
  const [expanded, setExpanded] = useState([]);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    fetch("https://testapimob.ipaisa.co.in/policies/getTAndC/1", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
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
        <Typography variant="h6">Loading Terms & Conditions...</Typography>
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
              {policy.heroSection?.title || "Terms & Conditions"}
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
            Region
          </Typography>
          <Typography variant="body2">{policy.metadata?.region}</Typography>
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

      {/* Notice Section */}
      {policy.noticeSection && (
        <Alert
          severity={policy.noticeSection.type || "info"}
          icon={iconMap[policy.noticeSection.icon] || <AlertCircleIcon color="warning" />}
          sx={{ mb: 3, fontSize: 16 }}
        >
          <Typography variant="subtitle1" fontWeight={600}>
            {policy.noticeSection.title}
          </Typography>
          <Typography variant="body2">{policy.noticeSection.content}</Typography>
        </Alert>
      )}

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

      {/* Agreement Section */}
      {policy.agreementSection && (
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
            <Box>{iconMap[policy.agreementSection.icon] || <CheckboxMarkedCircleIcon color="success" />}</Box>
            <Box flex={1}>
              <Typography variant="subtitle1" fontWeight={600}>
                {policy.agreementSection.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {policy.agreementSection.content}
              </Typography>
              {policy.agreementSection.highlight && (
                <Stack direction="row" spacing={1} mt={1}>
                  <Box>{iconMap[policy.agreementSection.highlight.icon] || <LightbulbIcon color="warning" />}</Box>
                  <Typography variant="body2" color="text.secondary">
                    {policy.agreementSection.highlight.text}
                  </Typography>
                </Stack>
              )}
            </Box>
          </Stack>
        </Paper>
      )}

      {/* Contact Section */}
      {policy.contactSection && (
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
            <Box>{iconMap[policy.contactSection.icon] || <AccountQuestionIcon color="primary" />}</Box>
            <Box flex={1}>
              <Typography variant="subtitle1" fontWeight={600}>
                {policy.contactSection.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {policy.contactSection.description}
              </Typography>
            </Box>
            {policy.contactSection.button && (
              <Button
                variant="contained"
                color="primary"
                startIcon={iconMap[policy.contactSection.button.icon] || <EmailIcon />}
                href={`mailto:${policy.contactSection.support_email}`}
                sx={{ minWidth: 180 }}
              >
                {policy.contactSection.button.text}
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
            {policy.footer?.update_info?.text || policy.metadata?.last_updated_date}
          </Typography>
        </Stack>
        <Typography variant="caption" color="text.secondary">
          {policy.footer?.note}
        </Typography>
      </Stack>
    </Box>
  );
};

export default TermsAndConditions; 