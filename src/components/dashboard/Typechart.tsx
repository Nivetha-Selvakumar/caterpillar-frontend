import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    Cell,
} from "recharts";

const equipmentData = [
    {
        type: "Excavator",
        count: 320,
        color: "#FACC15",
    },
    {
        type: "Bulldozer",
        count: 210,
        color: "#22C55E",
    },
    {
        type: "Loader",
        count: 180,
        color: "#3B82F6",
    },
    {
        type: "Crane",
        count: 140,
        color: "#F97316",
    },
    {
        type: "Grader",
        count: 95,
        color: "#EF4444",
    },
];

export default function EquipmentTypeChart() {
    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 h-[420px]">

            <div className="mb-6">

                <h2 className="text-xl font-bold text-gray-900">
                    Equipment by Type
                </h2>

                <p className="text-gray-500 text-sm">
                    Distribution of available fleet
                </p>

            </div>

            <ResponsiveContainer width="100%" height="85%">

                <BarChart
                    data={equipmentData}
                    layout="vertical"
                    margin={{
                        top: 10,
                        right: 20,
                        left: 20,
                        bottom: 10,
                    }}
                >

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis type="number" />

                    <YAxis
                        dataKey="type"
                        type="category"
                        width={90}
                    />

                    <Tooltip />

                    <Bar
                        dataKey="count"
                        radius={[0, 8, 8, 0]}
                    >
                        {equipmentData.map((entry, index) => (
                            <Cell
                                key={index}
                                fill={entry.color}
                            />
                        ))}
                    </Bar>

                </BarChart>

            </ResponsiveContainer>

        </div>
    );
}