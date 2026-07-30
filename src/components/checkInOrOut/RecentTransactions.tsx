import { Eye } from "lucide-react";

const transactions = [
    {
        id: "TXN001",
        equipmentId: "CAT-EX-1023",
        equipment: "320 Hydraulic Excavator",
        customer: "ABC Constructions",
        action: "Check Out",
        date: "30 Jul 2026, 09:15 AM",
        status: "Active",
    },
    {
        id: "TXN002",
        equipmentId: "CAT-WL-2045",
        equipment: "950 GC Wheel Loader",
        customer: "XYZ Builders",
        action: "Check In",
        date: "29 Jul 2026, 04:45 PM",
        status: "Completed",
    },
    {
        id: "TXN003",
        equipmentId: "CAT-BL-3087",
        equipment: "420 Backhoe Loader",
        customer: "Metro Infra",
        action: "Check Out",
        date: "29 Jul 2026, 11:20 AM",
        status: "Active",
    },
];

export default function RecentTransactions() {
    return (
        <div className="bg-white rounded-xl shadow p-6">

            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">
                    Recent Transactions
                </h2>

                <button className="text-yellow-600 hover:text-yellow-700 font-medium">
                    View All
                </button>
            </div>

            <div className="overflow-x-auto">

                <table className="w-full text-left">

                    <thead>
                        <tr className="border-b text-gray-500 text-sm">

                            <th className="py-3">Equipment ID</th>
                            <th>Equipment</th>
                            <th>Customer</th>
                            <th>Action</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th className="text-center">Actions</th>

                        </tr>
                    </thead>

                    <tbody>

                        {transactions.map((item) => (
                            <tr
                                key={item.id}
                                className="border-b hover:bg-gray-50 transition"
                            >
                                <td className="py-4 font-medium">
                                    {item.equipmentId}
                                </td>

                                <td>{item.equipment}</td>

                                <td>{item.customer}</td>

                                <td>
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-semibold ${item.action === "Check In"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-yellow-100 text-yellow-700"
                                            }`}
                                    >
                                        {item.action}
                                    </span>
                                </td>

                                <td>{item.date}</td>

                                <td>
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-semibold ${item.status === "Completed"
                                            ? "bg-blue-100 text-blue-700"
                                            : "bg-green-100 text-green-700"
                                            }`}
                                    >
                                        {item.status}
                                    </span>
                                </td>

                                <td className="text-center">
                                    <button className="p-2 rounded-lg hover:bg-gray-100">
                                        <Eye size={18} />
                                    </button>
                                </td>

                            </tr>
                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}