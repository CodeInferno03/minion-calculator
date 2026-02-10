import * as React from "react";
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  IconButton,
  Badge,
} from "@mui/material";
import TuneIcon from "@mui/icons-material/Tune";
import SearchIcon from "@mui/icons-material/Search";
import { styled, alpha } from "@mui/material/styles";
import InputBase from "@mui/material/InputBase";
import FilterMenu from "./FilterMenu";
import { MinionContext } from "../context/contexts";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: 999,
  backgroundColor: alpha(theme.palette.common.white, 0.12),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.2),
  },
  width: "100%",
  maxWidth: 300,
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  position: "absolute",
  pointerEvents: "none",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  paddingLeft: `calc(1em + ${theme.spacing(4)})`,
  width: "100%",
}));

function TitleBar() {
  const { filters, setFilters } = React.useContext(MinionContext);
  const [anchorEl, setAnchorEl] = React.useState(null);

  const activeFilters =
    (filters.tierMin !== 1) +
    (filters.tierMax !== 12) +
    Boolean(filters.profitMin) +
    Boolean(filters.profitMax);

  return (
    <Box>
      <AppBar position="static">
        <Toolbar sx={{ gap: 2 }}>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Minions
          </Typography>

          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search minion…"
              value={filters.name}
              onChange={(e) =>
                setFilters((f) => ({ ...f, name: e.target.value }))
              }
            />
          </Search>

          <Badge
            color="error"
            badgeContent={activeFilters}
            overlap="circular"
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          >
            <IconButton
              onClick={(e) => setAnchorEl(e.currentTarget)}
              sx={{
                borderRadius: 2,
                bgcolor: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.08)",
                "&:hover": {
                  bgcolor: "rgba(79,209,197,0.15)",
                },
              }}
            >
              <TuneIcon />
            </IconButton>
          </Badge>
        </Toolbar>
      </AppBar>

      <FilterMenu anchorEl={anchorEl} onClose={() => setAnchorEl(null)} />
    </Box>
  );
}

export default TitleBar;
