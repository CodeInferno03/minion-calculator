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

function MinionTable() {
  const [data, setData] = React.useState(undefined);
  React.useEffect(() => {
    const minionData = minions
      .map((minion) => minionNpcProfit(24 * 7 * 3600, minion))
      .flat()
      .filter((element) => element.tier <= 11)
      .sort((a, b) => b.profit.average - a.profit.average);

    setData(minionData);
  }, []);

  const formatNum = (num) => {
    return num.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const columnHeaders = ["Name", "Tier", "NPC sell range", "Avg NPC profit"];

  return (
    <Box sx={{ width: "100%" }}>
      <Paper
        sx={{ width: "100%", mb: 2, display: "flex", flexDirection: "column" }}
      >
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
              {data?.map((minion, i) => (
                <TableRow
                  key={i}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell align="center">{minion.name}</TableCell>
                  <TableCell align="center">{minion.tier}</TableCell>
                  <TableCell align="center">
                    {formatNum(minion.profit.lower)} - {" "}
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
