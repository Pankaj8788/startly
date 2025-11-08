import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Paper from '@material-ui/core/Paper';
import CardHeader from '@material-ui/core/CardHeader';

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
  },
  paper: {
    padding: theme.spacing(2),
    textAlign: 'center',
    color: theme.palette.text.secondary,
  },
}));

const PieActiveArc = () => {
  const classes = useStyles();

  // Dummy data
  const data = {
    series: [4344, 5435, 1443, 4443],
    labels: ['America', 'Asia', 'Europe', 'Africa']
  };

  return (
    <div className={classes.root}>
      <Paper className={classes.paper}>
        <CardHeader
          title="Current Visits"
          className={classes.cardHeader}
        />
        {/* Your chart code with dummy data */}
        <div>
          <p>America: {data.series[0]}</p>
          <p>Asia: {data.series[1]}</p>
          <p>Europe: {data.series[2]}</p>
          <p>Africa: {data.series[3]}</p>
          {/* You can replace the above with your actual chart code */}
        </div>
      </Paper>
    </div>
  );
}

export default PieActiveArc;
