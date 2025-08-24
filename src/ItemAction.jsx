import './ItemAction.css';
const ItemAction = ({title, action}) => {
    return (
        <button className='ItemAction' type="button" onClick={action}>{title}</button>
    )
}

export default ItemAction;