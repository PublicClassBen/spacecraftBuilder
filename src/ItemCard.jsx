import ItemAction from "./ItemAction";
import { useContext } from "react";
import InventoryListContext from "./InventoryListContext";
import './ItemCard.css';

const ItemCard = ({name, quantity, purpose, id}) => {
    const {inventory, setInventory} = useContext(InventoryListContext);
    const deleteItemCard = () => {
        setInventory(inventory.filter(item => id !== item.id));
    }
    return (
        <div className='CurrentInventoryItem'>
            <div className="CurrentInventoryItem-CardInfo">
            <h3>{name}</h3>
            <p>Quantity: {quantity}</p>
            <p>Purpose: {purpose}</p>
            </div>
            <div className="CurrentInventoryItem-DeleteCard">
                <ItemAction title='Delete' action={deleteItemCard} />
            </div>
        </div>
    )
}

export default ItemCard;