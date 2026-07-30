import {
    Truck,
    Wrench,
    AlertTriangle,
    Activity,
    ArrowUpRight,
} from "lucide-react";
import StatCard from "./StatCard";
import RecentAlerts from "./RecentAlerts";
import FleetChart from "./FleetChart";

export default function Dashboard() {

    const equipments = [
        {
            id: "EQ-1001",
            type: "Excavator",
            site: "Site A",
            status: "Running",
        },
        {
            id: "EQ-1002",
            type: "Bulldozer",
            site: "Site B",
            status: "Idle",
        },
        {
            id: "EQ-1003",
            type: "Wheel Loader",
            site: "Site C",
            status: "Maintenance",
        },
        {
            id: "EQ-1004",
            type: "Crane",
            site: "Site A",
            status: "Running",
        },
    ];

    return (
        <div className="space-y-6">

            {/* Header */}

            <div>

                <h1 className="text-3xl font-bold text-gray-900">
                    Dashboard
                </h1>

                <p className="text-gray-500 mt-2">
                    Monitor your fleet, rentals and AI recommendations.
                </p>

            </div>

            {/* KPI Cards */}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

                <StatCard
                    title="Total Equipment"
                    value="1250"
                    icon={<Truck size={28} />}
                    color="bg-yellow-400"
                />

                <StatCard
                    title="Running"
                    value="942"
                    icon={<Activity size={28} />}
                    color="bg-green-500"
                />

                <StatCard
                    title="Maintenance"
                    value="52"
                    icon={<Wrench size={28} />}
                    color="bg-orange-500"
                />

                <StatCard
                    title="Alerts"
                    value="12"
                    icon={<AlertTriangle size={28} />}
                    color="bg-red-500"
                />

            </div>

            {/* Fleet + AI */}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                <div className="xl:col-span-2 bg-white rounded-2xl shadow-md border border-gray-200 p-6">

                    <h2 className="text-xl font-semibold text-gray-900 mb-6">
                        Fleet Status Overview
                    </h2>

                    <div className="space-y-6">

                        <FleetChart />



                    </div>

                </div>

                <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">

                    <div className="flex justify-between items-center">

                        <h2 className="text-xl font-semibold text-gray-900">
                            AI Decision Center
                        </h2>

                        <ArrowUpRight className="text-yellow-500" />

                    </div>

                </div>

            </div>

            {/* Equipment Table */}

            <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">

                <h2 className="text-xl font-semibold text-gray-900 mb-5">
                    Equipment Overview
                </h2>

                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead>

                            <tr className="border-b border-gray-200">

                                <th className="text-left py-3 text-gray-500">
                                    Equipment
                                </th>

                                <th className="text-left py-3 text-gray-500">
                                    Type
                                </th>

                                <th className="text-left py-3 text-gray-500">
                                    Site
                                </th>

                                <th className="text-left py-3 text-gray-500">
                                    Status
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {equipments.map((eq) => (

                                <tr
                                    key={eq.id}
                                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                                >

                                    <td className="py-4 font-medium text-gray-900">
                                        {eq.id}
                                    </td>

                                    <td className="py-4 text-gray-700">
                                        {eq.type}
                                    </td>

                                    <td className="py-4 text-gray-700">
                                        {eq.site}
                                    </td>

                                    <td className="py-4">

                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold
                                            ${eq.status === "Running"
                                                    ? "bg-green-100 text-green-700"
                                                    : eq.status === "Idle"
                                                        ? "bg-yellow-100 text-yellow-700"
                                                        : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {eq.status}
                                        </span>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

            {/* Recent Alerts */}

            <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">

                <h2 className="text-xl font-semibold text-gray-900 mb-5">
                    Recent Alerts
                </h2>

                <div className="space-y-3">

                    <RecentAlerts />

                </div>

            </div>

        </div>
    );
}