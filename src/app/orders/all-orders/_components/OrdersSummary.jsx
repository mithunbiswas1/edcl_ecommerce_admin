// components/OrdersSummary.jsx
import Image from "next/image";
import { OrdersSummaryData } from "@/data/OrdersSummaryData";

export default function OrdersSummary() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-white p-4 rounded-lg">
      {OrdersSummaryData.map((order) => (
        <div
          key={order.id}
          className="bg-white rounded-lg p-4 flex justify-between items-center border border-gray-200"
        >
          <div>
            <div className="flex items-center space-x-2 mb-2">
              {order.icon && (
                <Image
                  src={order.icon}
                  alt={order.title}
                  width={24}
                  height={24}
                />
              )}
              <h3 className="text-base font-medium text-gray-600">
                {order.title}
              </h3>
            </div>
            <p className="text-2xl font-semibold text-primary">{order.value}</p>
            <p className="text-sm text-gray-400">{order.subtitle}</p>
          </div>
          <p className="text-green-500 font-medium">{order.change} ↑</p>
        </div>
      ))}
    </div>
  );
}
