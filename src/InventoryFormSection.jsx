import './InventoryFormSection.css';
import InventoryForm from './InventoryForm';

const InventoryFormSection = () => {
    return (
        <div className='InventoryFormSection'>
            <h3>Add an Item to the Inventory</h3>
            <InventoryForm />
        </div>
    )
};

export default InventoryFormSection;