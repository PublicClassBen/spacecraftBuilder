import { useContext } from 'react';
import './currentInventory.css';
import InventoryListContext from './InventoryListContext'
import ItemCard from './ItemCard';

const CurrentInventory = () => {
    const {inventory} = useContext(InventoryListContext);
    return (
        <div className='CurrentInventory'>
            {inventory.map((item) => (
                <ItemCard key={item.id} id={item.id} name={item.name} quantity={item.quantity} purpose={item.purpose} />
            ))}
        </div>
        )
};

export default CurrentInventory;