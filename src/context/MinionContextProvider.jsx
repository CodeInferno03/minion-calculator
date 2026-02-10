import PropTypes from "prop-types";
import * as React from "react";
import { MinionContext } from "./contexts";

export default function MinionContextProvider({ children }) {
  const [data, setData] = React.useState([]);

  const [filters, setFilters] = React.useState({
    name: "",
    tierMin: 1,
    tierMax: 12,
    profitMin: null,
    profitMax: null,
  });
  return (
    <MinionContext.Provider value={{ data, setData, filters, setFilters }}>
      {children}
    </MinionContext.Provider>
  );
}

MinionContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
