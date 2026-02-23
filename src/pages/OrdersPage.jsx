const mockOrders = [
    { id: 1, customerName: 'John Doe', product: 'iPhone 15', quantity: 2, totalPrice: 1998, status: 'CONFIRMED' },
    { id: 2, customerName: 'Jane Smith', product: 'Nike Air Max', quantity: 1, totalPrice: 129, status: 'PENDING' },
    { id: 3, customerName: 'Bob Wilson', product: 'MacBook Pro', quantity: 1, totalPrice: 2499, status: 'DELIVERED' },
]

function OrdersPage() {
    return (
        <div className="page">
            <h1>Orders</h1>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Customer</th>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {mockOrders.map(order => (
                        <tr key={order.id}>
                            <td>{order.id}</td>
                            <td>{order.customerName}</td>
                            <td>{order.product}</td>
                            <td>{order.quantity}</td>
                            <td>${order.totalPrice}</td>
                            <td>{order.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default OrdersPage