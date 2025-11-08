import React, { useEffect, useState } from "react";
import { TextField, Autocomplete, Grid } from "@mui/material";
import axios from "axios";

const CitySelector = ({ fromCity, toCity, setFromCity, setToCity, jwtToken }) => {
  const [cities, setCities] = useState([]);

  useEffect(() => {
    if (!jwtToken) return;

    axios
      .get("https://testapi.ipaisa.co.in/myapp/bus/citylist", 
        { headers: { Authorization: `Bearer ${jwtToken}` },
      })
      .then((response) => {
        setCities(response.data?.cities || []);
      })
      .catch((error) => {
        console.error("Error fetching cities:", error);
      });
  }, [jwtToken]);

  return (
    <Grid container spacing={2}>
      <Grid item xs={6}>
        <Autocomplete
          options={cities}
          getOptionLabel={(option) => option.CityName}
          value={cities.find((city) => city.name === fromCity) || null}
          onChange={(event, newValue) => setFromCity(newValue?.name || "")}
          renderInput={(params) => <TextField {...params} label="From City" />}
        />
      </Grid>
      <Grid item xs={6}>
        <Autocomplete
          options={cities}
          getOptionLabel={(option) => option.name}
          value={cities.find((city) => city.name === toCity) || null}
          onChange={(event, newValue) => setToCity(newValue?.name || "")}
          renderInput={(params) => <TextField {...params} label="To City" />}
        />
      </Grid>
    </Grid>
  );
};

export default CitySelector;
