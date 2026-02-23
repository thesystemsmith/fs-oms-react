const mockInventory = [
    { id: 1, name: 'iPhone 15', category: 'Electronics', price: 999, stock: 45 },
    { id: 2, name: 'Nike Air Max', category: 'Footwear', price: 129, stock: 3 },
    { id: 3, name: 'MacBook Pro', category: 'Electronics', price: 2499, stock: 0 },
    { id: 4, name: 'Levi Jeans', category: 'Clothing', price: 59, stock: 120 },
]

function InventoryPage() {
    return (
        <div className="page">
            <h1>Inventory</h1>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                    </tr>
                </thead>
                <tbody>
                    {mockInventory.map(item => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.category}</td>
                            <td>${item.price}</td>
                            <td>{item.stock}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default InventoryPage