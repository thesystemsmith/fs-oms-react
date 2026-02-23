//dummy data to render on products page, this will be replaced with axios call during api integration
const mockProducts = [
    { id: 1, name: 'iPhone 15', category: 'Electronics', price: 999, stock: 45 },
    { id: 2, name: 'Nike Air Max', category: 'Footwear', price: 129, stock: 3 },
    { id: 3, name: 'MacBook Pro', category: 'Electronics', price: 2499, stock: 0 },
    { id: 4, name: 'Levi Jeans', category: 'Clothing', price: 59, stock: 120 },
]

function ProductsPage() {
    return (
        <div className="page">
            <div className="page">
                <h1>Products</h1>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockProducts.map(product => (
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td>{product.name}</td>
                                <td>{product.category}</td>
                                <td>${product.price}</td>
                                <td>{product.stock}</td>
                                <td>{product.stock === 0 ? 'Out of Stock' : product.stock < 10 ? 'Low Stock' : 'In Stock'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ProductsPage