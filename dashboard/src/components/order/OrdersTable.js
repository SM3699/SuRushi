import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../../slices/OrdersSlice";

const OrdersTable = () => {
  const dispatch = useDispatch();
  const { orders, loading } = useSelector((state) => state.orders);
  const [sideFilter, setSideFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  if (loading && orders.length === 0) {
    return <h4 className="text-muted">Loading Orders...</h4>;
  }

  if (orders.length === 0) {
    return (
      <div className="orders">
        <div className="no-orders">
          <h2>No Orders</h2>
          <p>You haven&apos;t placed any simulated orders yet.</p>
        </div>
      </div>
    );
  }

  const filtered = orders.filter((order) => {
    const matchesSide = sideFilter === "ALL" || order.mode === sideFilter;
    const matchesSearch =
      !search.trim() ||
      (order.symbol || order.name || "")
        .toLowerCase()
        .includes(search.trim().toLowerCase());
    return matchesSide && matchesSearch;
  });

  return (
    <div>
      <div className="table-toolbar">
        <h3 className="title mb-0">Orders ({filtered.length})</h3>
        <div className="toolbar-controls">
          <div className="filter-pills">
            {["ALL", "BUY", "SELL"].map((side) => (
              <button
                key={side}
                type="button"
                className={`filter-pill ${sideFilter === side ? "active" : ""}`}
                onClick={() => setSideFilter(side)}
              >
                {side}
              </button>
            ))}
          </div>
          <input
            type="text"
            className="toolbar-search"
            placeholder="Filter by symbol..."
            aria-label="Filter orders by symbol"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="order-table">
        <table>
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
            {filtered.map((order) => (
              <tr key={order._id}>
                <td>
                  <span className={order.mode === "BUY" ? "profit" : "loss"}>
                    {order.mode}
                  </span>
                </td>
                <td>{order.symbol || order.name}</td>
                <td>{order.product}</td>
                <td>{order.qty}</td>
                <td>₹{Number(order.price).toFixed(2)}</td>
                <td>{order.status}</td>
                <td>{new Date(order.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersTable;
