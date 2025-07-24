import React from "react";
import useOrderStore from "../store/useOrderStore";
import { Link } from "react-router-dom";

export default function OrderDetails() {
  const { orders } = useOrderStore();
  const selectOrder = useOrderStore((state) => state.selectOrder);
  const updateOrderStatus = useOrderStore((state) => state.updateOrderStatus);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Your Orders</h1>
      <div className="overflow-x-auto rounded-lg shadow border border-gray-200">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left py-3 px-4 font-medium text-gray-600">
                # Order ID
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-600">
                Date
              </th>
              <th className="text-left py-3 px-4 font-medium text-gray-600">
                Status
              </th>
              <th className="text-right py-3 px-4 font-medium text-gray-600">
                NetTotal
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="4" className="py-8 px-4 text-center text-gray-500">
                  You have no orders yet.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr
                  key={order.id}
                  onClick={() => selectOrder(order)}
                  className="cursor-pointer hover:bg-gray-50 border-b border-gray-200"
                >
                  <td className="py-4 px-4 font-medium text-blue-600">
                    {order.id}
                  </td>
                  <td className="py-4 px-4 text-gray-700">{order.date}</td>
                  <td className="py-4 px-4">
                    <span
                      className={`inline-block px-2 py-1 text-xs rounded-full cursor-pointer ${
                        order.status === "Completed"
                          ? "bg-green-100 text-green-800"
                          : order.status === "Processing"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                      onClick={() =>
                        updateOrderStatus(
                          order.id,
                          order.status === "Processing"
                            ? "Completed"
                            : "Processing"
                        )
                      }
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right font-medium text-gray-800">
                    {order.netTotal.toFixed(2)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
          <tfoot>
            <tr className="bg-gray-100">
              <td
                colSpan="4"
                className="py-2 px-4 text-gray-600 text-sm text-center mt-4"
              >
                Total Orders: {orders.length}
              </td>
            </tr>
          </tfoot>
        </table>
        <div className="text-right px-4 py-2"></div>
      </div>
      <div className="text-center mt-6">
        <img
          className="w-1/5 mx-auto rounded-lg "
          src="https://i.etsystatic.com/26367730/r/il/d8353c/3219177167/il_fullxfull.3219177167_ncpf.jpg"
          alt=""
        />
      </div>
      <div className=" text-center text-gray-500 text-sm mt-1">
        <p>Solution By @Joyy</p>
        <p>Contact us : +959 650 377 024</p>
        <p>Address : 123, Main Street, Anytown, 12345</p>
        <p>Email : joyy@example.com</p>
      </div>
    </div>
  );
}
