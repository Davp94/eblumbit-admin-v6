interface InventoryDetailProps {
    product: {
        img: string;
        descripcion: string;
        nombre: string;
    };
}

function InventoryDetail({ product }: InventoryDetailProps) {
    const addInventory = () => {
        console.log('ADD INVENTORY CLICKED')
    };

    //USER INTERFACE 
    return (
        <div>
            <img src={product.img}></img>
            <h1>{product.descripcion}</h1>
            <p>{product.nombre}</p>

            <button onClick={() => addInventory()}>Create product</button>
        </div>
    )

}

export default InventoryDetail;