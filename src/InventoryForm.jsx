import { useState, useContext } from 'react';
import InventoryListContext from './InventoryListContext';
import { v4 as uuidv4 } from 'uuid';
import './InventoryForm.css';
const InventoryForm = () => {
    const {setInventory} = useContext(InventoryListContext);
    const [valid, setValid] = useState({ name: true, qty: true, purpose: true, tos: true });
    const INIT_STARCRAFT_FORM = {
        name: '',
        qty: '',
        purpose: '',
        tos: false,
        id: -1
    };
    const [starcraftForm, setStarcraftForm] = useState(INIT_STARCRAFT_FORM);
    const handleInventoryChange = (event) => {
        const { name, type, value, checked } = event.target;
        setStarcraftForm((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : (name === 'qty' ? Number(value) || 0 : value)
        }));
    }
    const handleSubmit = (event) => {
        event.preventDefault();
        if(validate()){
            const newItem = { ...starcraftForm, id: uuidv4() }; 
            setInventory(prev => [...prev, newItem]);
            setStarcraftForm(INIT_STARCRAFT_FORM);
        }
    }

 const validate = () => {
   const next = {
     name: starcraftForm.name.trim() !== '',
     qty: String(starcraftForm.qty).trim() !== '',
     purpose: starcraftForm.purpose.trim() !== '',
     tos: !!starcraftForm.tos,
   };
   setValid(next);
   return Object.values(next).every(Boolean);
 }
    return (
        <form className='InventoryForm' onSubmit={handleSubmit}>
            <label htmlFor='name'></label>
            <input 
                name='name' 
                type='text' 
                id='name' 
                value={starcraftForm.name} 
                onChange={handleInventoryChange}
                placeholder='Name'
                style={{ border: valid.name ? '2px solid whitesmoke' : '2px solid red'}}
            />

            <label htmlFor='quantity'></label>
            <input 
                name='qty' 
                type='text' 
                id='qty' 
                value={starcraftForm.qty} 
                onChange={handleInventoryChange} 
                placeholder='Quantity'
                style={{ border: valid.qty ? '2px solid whitesmoke' : '2px solid red'}}
            />

            <label htmlFor='purpose'></label>
            <textarea
                name='purpose' 
                id='purpose' 
                value={starcraftForm.purpose} 
                onChange={handleInventoryChange} 
                placeholder='Purpose'
                style={{ border: valid.purpose ? '2px solid whitesmoke' : '2px solid red'}}
            />

            <div className="tos-row" style={{ border: valid.tos ? '2px solid whitesmoke' : '2px solid red'}}>
                <input 
                    name="tos"
                    type="checkbox"
                    id="tos"
                    checked={starcraftForm.tos}   // use checked for booleans
                    onChange={handleInventoryChange}
                />
                <label htmlFor="tos">Agree to Terms</label>
            </div>
            <input id='submit' type='submit' value='Add' />
        </form>
    )
}

export default InventoryForm;