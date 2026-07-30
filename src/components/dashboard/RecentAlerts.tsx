import {
    AlertTriangle,
    Clock3,
    CheckCircle2,
} from "lucide-react";

const alerts = [
    {
        id: 1,
        title: "Rental Expiring Soon",
        equipment: "EQ-1004",
        message: "Rental contract expires tomorrow.",
        severity: "High",
        time: "10 mins ago",
    },
    {
        id: 2,
        title: "Equipment Idle",
        equipment: "EQ-1008",
        message: "Machine has been idle for more than 48 hours.",
        severity: "Medium",
        time: "1 hour ago",
    },
    {
        id: 3,
        title: "Maintenance Due",
        equipment: "EQ-1015",
        message: "Scheduled maintenance is due today.",
        severity: "High",
        time: "2 hours ago",
    },
    {
        id: 4,
        title: "Low Fuel Level",
        equipment: "EQ-1020",
        message: "Fuel level dropped below 15%.",
        severity: "Low",
        time: "Today",
    },
];

export default function RecentAlerts() {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">

            <div className="flex justify-between items-center mb-6">

                <div>

                    <h2 className="text-xl font-bold text-gray-900">
                        Recent Alerts
                    </h2>

                    <p className="text-gray-500 text-sm">
                        Latest equipment notifications
                    </p>

                </div>

                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {alerts.length} Active
                </span>

            </div>

            <div className="space-y-4">

                {alerts.map((alert) => (

                    <div
                        key={alert.id}
                        className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all duration-300"
                    >

                        <div className="flex justify-between items-start">

                            <div className="flex gap-4">

                                <div className="bg-yellow-100 p-3 rounded-xl">

                                    <AlertTriangle
                                        className="text-yellow-600"
                                        size={22}
                                    />

                                </div>

                                <div>

                                    <div className="flex items-center gap-3">

                                        <h3 className="font-semibold text-gray-900">
                                            {alert.title}
                                        </h3>

                                        <SeverityBadge
                                            severity={alert.severity}
                                        />

                                    </div>

                                    <p className="text-sm text-gray-500 mt-2">
                                        <span className="font-semibold">
                                            {alert.equipment}
                                        </span>
                                        {" • "}
                                        {alert.message}
                                    </p>

                                    <div className="flex items-center gap-2 mt-3 text-sm text-gray-400">

                                        <Clock3 size={15} />

                                        {alert.time}

                                    </div>

                                </div>

                            </div>

                            <button className="flex items-center gap-2 bg-green-50 hover:bg-green-100 text-green-700 px-3 py-2 rounded-lg transition">

                                <CheckCircle2 size={18} />

                                Resolve

                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

function SeverityBadge({
    severity,
}: {
    severity: string;
}) {

    const colors = {
        High: "bg-red-100 text-red-700",
        Medium: "bg-yellow-100 text-yellow-700",
        Low: "bg-green-100 text-green-700",
    };

    return (
        <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[severity as keyof typeof colors]}`}
        >
            {severity}
        </span>
    );
}