import { useState } from "react";
import InventoryListContext from './InventoryListContext'

const  InventoryProvider = ({ children }) => {
  const [inventory, setInventory] = useState([]);

  return (
    <InventoryListContext.Provider value={{ inventory, setInventory }}>
      {children}
    </InventoryListContext.Provider>
  );
}

export default InventoryProvider;