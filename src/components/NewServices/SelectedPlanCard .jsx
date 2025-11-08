const SelectedPlanCard = ({ plan, onPayment }) => {
    if (!plan) return null;
  
    return (
      <Paper elevation={3} style={{ marginBottom: "1rem", padding: "1rem" }}>
        <Typography variant="h6" style={{ fontWeight: "bold" }}>
          ₹{plan.price}
        </Typography>
        <Typography>{plan.validity}</Typography>
        <Typography>
          <strong>Description:</strong> {plan.description}
        </Typography>
        <Box mt={2} display="flex" justifyContent="flex-end">
          <Button
            variant="contained"
            color="primary"
            onClick={onPayment}
          >
            Proceed to Payment
          </Button>
        </Box>
      </Paper>
    );
  };