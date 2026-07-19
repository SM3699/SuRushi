import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../../slices/OrdersSlice";

const Orders = () => {
  const dispatch = useDispatch();
  const orders = useSelector(
    state => state.orders.orders
  );

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  if (orders.length === 0) {

    return (
      <div className="orders">
        <div className="no-orders">
          <h2>No Orders</h2>
          <p>You haven't placed any orders today.</p>
        </div>
      </div>
    );
  }

  return (
    <div >
      <h2>Orders ({orders.length})</h2>

      <table className="order-table">

        <thead>

          <tr>

            <th>Type</th>
            <th>Stock</th>
            <th>Product</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Status</th>
            <th>Date</th>

          </tr>

        </thead>

        <tbody>

          {orders.map(order => (

            <tr key={order._id}>

              <td>
                <span style={{ color: order.mode === "BUY" ? "green" : "red", fontWeight: "bold", }}>
                  {order.mode}
                </span>
              </td>
              <td>{order.name}</td>
              <td>{order.product}</td>
              <td>{order.qty}</td>
              <td>₹{order.price}</td>
              <td>{order.status}</td>
              <td>{new Date(order.createdAt).toLocaleString()}</td>

            </tr>

          ))}

        </tbody>
      </table>
    </div>
  );
};

export default Orders;