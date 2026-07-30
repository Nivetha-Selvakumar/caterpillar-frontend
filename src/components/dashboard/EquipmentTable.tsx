import { useState } from "react";
import {
    Search,
    Eye,
    Pencil,
} from "lucide-react";

const equipmentData = [
    {
        id: "EQ-1001",
        type: "Excavator",
        site: "Site A",
        status: "Running",
        utilization: "91%",
        maintenance: "12 Aug 2026",
    },
    {
        id: "EQ-1002",
        type: "Bulldozer",
        site: "Site B",
        status: "Idle",
        utilization: "42%",
        maintenance: "20 Aug 2026",
    },
    {
        id: "EQ-1003",
        type: "Wheel Loader",
        site: "Site C",
        status: "Maintenance",
        utilization: "0%",
        maintenance: "Today",
    },
    {
        id: "EQ-1004",
        type: "Crane",
        site: "Site A",
        status: "Running",
        utilization: "83%",
        maintenance: "18 Aug 2026",
    },
    {
        id: "EQ-1005",
        type: "Motor Grader",
        site: "Site D",
        status: "Running",
        utilization: "74%",
        maintenance: "15 Aug 2026",
    },
];

export default function EquipmentTable() {

    const [search, setSearch] = useState("");

    const filtered = equipmentData.filter((item) =>
        item.id.toLowerCase().includes(search.toLowerCase()) ||
        item.type.toLowerCase().includes(search.toLowerCase()) ||
        item.site.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">

            <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">

                <div>

                    <h2 className="text-xl font-bold text-gray-900">
                        Equipment Overview
                    </h2>

                    <p className="text-gray-500 text-sm">
                        Current fleet information
                    </p>

                </div>

                <div className="relative">

                    <Search
                        className="absolute left-3 top-3 text-gray-400"
                        size={18}
                    />

                    <input
                        type="text"
                        placeholder="Search equipment..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-10 pr-4 py-2 border rounded-xl w-72 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    />

                </div>

            </div>

            <div className="overflow-x-auto">

                <table className="w-full">

                    <thead>

                        <tr className="border-b border-gray-200 text-gray-600">

                            <th className="text-left py-3">Equipment</th>

                            <th className="text-left py-3">Type</th>

                            <th className="text-left py-3">Site</th>

                            <th className="text-left py-3">Status</th>

                            <th className="text-left py-3">Utilization</th>

                            <th className="text-left py-3">Next Maintenance</th>

                            <th className="text-center py-3">Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filtered.map((item) => (

                            <tr
                                key={item.id}
                                className="border-b border-gray-100 hover:bg-gray-50"
                            >

                                <td className="py-4 font-semibold text-gray-900">
                                    {item.id}
                                </td>

                                <td>{item.type}</td>

                                <td>{item.site}</td>

                                <td>

                                    <StatusBadge status={item.status} />

                                </td>

                                <td>

                                    <div className="w-32">

                                        <div className="flex justify-between text-xs mb-1">

                                            <span>{item.utilization}</span>

                                        </div>

                                        <div className="h-2 bg-gray-200 rounded-full">

                                            <div
                                                className="h-2 rounded-full bg-yellow-500"
                                                style={{
                                                    width: item.utilization,
                                                }}
                                            />

                                        </div>

                                    </div>

                                </td>

                                <td>{item.maintenance}</td>

                                <td>

                                    <div className="flex justify-center gap-2">

                                        <button className="p-2 rounded-lg hover:bg-yellow-100">

                                            <Eye
                                                size={18}
                                                className="text-yellow-600"
                                            />

                                        </button>

                                        <button className="p-2 rounded-lg hover:bg-blue-100">

                                            <Pencil
                                                size={18}
                                                className="text-blue-600"
                                            />

                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

function StatusBadge({ status }: { status: string }) {

    const styles = {
        Running: "bg-green-100 text-green-700",
        Idle: "bg-yellow-100 text-yellow-700",
        Maintenance: "bg-red-100 text-red-700",
    };

    return (
        <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status as keyof typeof styles]}`}
        >
            {status}
        </span>
    );
}