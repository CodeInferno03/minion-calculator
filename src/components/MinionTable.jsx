import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";

import minions from "../data/minions.json";
import { minionNpcProfit } from "../utils/minionProfit";
import TitleBar from "./TitleBar";
import { MinionContext } from "../context/contexts";
import { formatNum } from "../utils/parseProfit";

function MinionTable() {
  const { data, setData, filters } = React.useContext(MinionContext);
  const displayData = React.useMemo(() => {
    if (!data) return;

    let filtered = data;

    if (filters.name) {
      const q = filters.name.toLowerCase();
      filtered = filtered.filter((m) => m.name.toLowerCase().includes(q));
    }

    filtered = filtered.filter(
      (m) => m.tier >= filters.tierMin && m.tier <= filters.tierMax,
    );

    if (filters.profitMin != null) {
      filtered = filtered.filter((m) => m.profit.average >= filters.profitMin);
    }

    if (filters.profitMax != null) {
      filtered = filtered.filter((m) => m.profit.average <= filters.profitMax);
    }

    return filtered;
  }, [data, filters]);

  React.useEffect(() => {
    const minionData = minions
      .map((minion) => minionNpcProfit(30 * 24 * 3600, minion))
      .flat()
      .filter((element) => element.tier)
      .sort((a, b) => {
        if (b.profit.average === a.profit.average) {
          return b.tier - a.tier;
        }
        return b.profit.average - a.profit.average;
      })
      .map((element, index) => ({
        ...element,
        ranking: index + 1,
      }));

    setData(minionData);
  }, []);

  const columnHeaders = [
    "Ranking",
    "Name",
    "Tier",
    "NPC sell range",
    "Avg NPC profit",
  ];

  return (
    <Box sx={{ width: "100%" }}>
      <TitleBar />
      <Paper sx={{ mb: 2, display: "flex", flexDirection: "column" }}>
        <TableContainer
          sx={{
            border: "1em solid rgba(255, 255, 255, 0.35)",
            boxShadow: "0 0 0 1px rgba(255, 255, 255, 0.15) inset",
            backdropFilter: "blux(10px)",
            WebkitBackdropFilter: "blur(10px)",
          }}
        >
          <Table>
            <TableHead>
              <TableRow>
                {columnHeaders.map((header, i) => (
                  <TableCell key={i} sx={{ fontWeight: "bold" }} align="center">
                    {header}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {displayData?.map((minion, i) => (
                <TableRow
                  key={i}
                  sx={{
                    "&:last-child td, &:last-child th": { border: 0 },
                    "&:hover": {
                      backgroundColor: "rgba(79, 209, 197, 0.06)",
                    },
                  }}
                >
                  <TableCell align="center">{minion.ranking}</TableCell>
                  <TableCell align="center">{minion.name}</TableCell>
                  <TableCell align="center">{minion.tier}</TableCell>
                  <TableCell align="center">
                    {formatNum(minion.profit.lower)} -{" "}
                    {formatNum(minion.profit.upper)}
                  </TableCell>
                  <TableCell align="center">
                    {formatNum(minion.profit.average)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
}

export default MinionTable;
