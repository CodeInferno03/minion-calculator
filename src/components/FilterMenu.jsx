import * as React from "react";
import { Box, Popover, TextField, Typography, Stack } from "@mui/material";
import { MinionContext } from "../context/contexts";
import { formatNum, parseProfit } from "../utils/parseProfit";

function FilterMenu({ anchorEl, onClose }) {
  const open = Boolean(anchorEl);
  const { filters, setFilters } = React.useContext(MinionContext);

  const handleTier = (key) => (e) => {
    setFilters((f) => ({
      ...f,
      [key]: Number(e.target.value),
    }));
  };

  const handleProfit = (key) => (e) => {
    setFilters((f) => ({
      ...f,
      [key]: parseProfit(e.target.value),
    }));
  };

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      transformOrigin={{ vertical: "top", horizontal: "right" }}
    >
      <Box sx={{ p: 2, width: 280 }}>
        <Typography fontWeight="bold" mb={1}>
          Filters
        </Typography>

        <Stack spacing={2}>
          <Box>
            <Typography variant="caption">Tier range</Typography>
            <Stack direction="row" spacing={1}>
              <TextField
                size="small"
                label="Min"
                type="number"
                value={filters.tierMin}
                slotProps={{
                  htmlInput: {
                    max: 12,
                    min: 1, // Optional: set a minimum value as well
                  },
                }}
                onChange={handleTier("tierMin")}
                sx={{
                  width: "50%"
                }
                }
              />
              <TextField
                size="small"
                label="Max"
                type="number"
                value={filters.tierMax}
                slotProps={{
                  htmlInput: {
                    max: 12,
                    min: 1, // Optional: set a minimum value as well
                  },
                }}
                onChange={handleTier("tierMax")}
                sx={{ width: "50%" }}
              />
            </Stack>
          </Box>

          <Box>
            <Typography variant="caption">Avg profit</Typography>
            <Stack direction="row" spacing={1}>
              <TextField
                size="small"
                label="Min"
                placeholder="100K"
                value={formatNum(filters.profitMin) ? formatNum(filters.profitMin) : ""}
                onChange={handleProfit("profitMin")}
              />
              <TextField
                size="small"
                label="Max"
                placeholder="600K"
                value={formatNum(filters.profitMax) ? formatNum(filters.profitMax) : ""}
                onChange={handleProfit("profitMax")}
              />
            </Stack>
          </Box>
        </Stack>
      </Box>
    </Popover>
  );
}

export default FilterMenu;
