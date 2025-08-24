import './SpacecraftBuilderPage.css';
import InventoryFormSection from './InventoryFormSection';
import CurrentInventorySection from './CurrentInventorySection';
import InventoryProvider from './InventoryListProvider';

const SpacecraftBuilderPage = () => {
 return (
    <InventoryProvider>
        <div className='SpacecraftBuilderPage'>
            <InventoryFormSection />
            <CurrentInventorySection />
        </div>
    </InventoryProvider>
 )
}

export default SpacecraftBuilderPage;