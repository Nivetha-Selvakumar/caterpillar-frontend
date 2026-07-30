import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Legend,
} from "recharts";

const fleetData = [
    {
        name: "Running",
        value: 942,
        color: "#22C55E",
    },
    {
        name: "Idle",
        value: 108,
        color: "#FACC15",
    },
    {
        name: "Maintenance",
        value: 52,
        color: "#F97316",
    },
    {
        name: "Overdue",
        value: 12,
        color: "#EF4444",
    },
];

export default function FleetChart() {

    const total = fleetData.reduce(
        (sum, item) => sum + item.value,
        0
    );

    return (
        <div
            className="
                bg-white
                rounded-2xl
                border
                border-gray-200
                shadow-sm
                p-6
                h-[420px]
            "
        >

            <div className="flex justify-between items-center mb-6">

                <div>

                    <h2 className="text-xl font-bold text-gray-900">
                        Fleet Status
                    </h2>

                    <p className="text-gray-500 text-sm">
                        Current equipment distribution
                    </p>

                </div>

                <div className="text-right">

                    <p className="text-3xl font-bold text-gray-900">
                        {total}
                    </p>

                    <p className="text-sm text-gray-500">
                        Total Machines
                    </p>

                </div>

            </div>

            <ResponsiveContainer
                width="100%"
                height="72%"
            >

                <PieChart>

                    <Pie
                        data={fleetData}
                        innerRadius={75}
                        outerRadius={120}
                        paddingAngle={4}
                        dataKey="value"
                    >

                        {fleetData.map((entry, index) => (

                            <Cell
                                key={index}
                                fill={entry.color}
                            />

                        ))}

                    </Pie>

                    <Tooltip />

                    <Legend
                        verticalAlign="bottom"
                    />

                </PieChart>

            </ResponsiveContainer>

        </div>
    );
}