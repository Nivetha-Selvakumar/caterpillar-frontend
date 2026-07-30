import {
    ArrowUpRight,
    Brain,
    Wrench,
    Truck,
    TrendingUp,
} from "lucide-react";

const recommendations = [
    {
        id: 1,
        title: "Relocate Equipment",
        description:
            "Move Excavator EQ-1002 to Site C due to increased rental demand.",
        priority: "High",
        icon: Truck,
    },
    {
        id: 2,
        title: "Predictive Maintenance",
        description:
            "Loader EQ-1010 exceeded the recommended service interval.",
        priority: "High",
        icon: Wrench,
    },
    {
        id: 3,
        title: "Demand Forecast",
        description:
            "AI predicts an 18% increase in excavator rentals next week.",
        priority: "Medium",
        icon: TrendingUp,
    },
    {
        id: 4,
        title: "Fleet Optimization",
        description:
            "Reduce idle equipment at Site B by reallocating two bulldozers.",
        priority: "Low",
        icon: Brain,
    },
];

export default function AIRecommendation() {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 h-full">

            <div className="flex items-center justify-between mb-6">

                <div>

                    <h2 className="text-xl font-bold text-gray-900">
                        AI Decision Center
                    </h2>

                    <p className="text-gray-500 text-sm">
                        Intelligent recommendations
                    </p>

                </div>

                <div className="bg-yellow-100 p-3 rounded-xl">

                    <ArrowUpRight
                        className="text-yellow-600"
                        size={22}
                    />

                </div>

            </div>

            <div className="space-y-4">

                {recommendations.map((item) => {

                    const Icon = item.icon;

                    return (

                        <div
                            key={item.id}
                            className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all"
                        >

                            <div className="flex justify-between items-start">

                                <div className="flex gap-4">

                                    <div className="bg-yellow-100 p-3 rounded-lg">

                                        <Icon
                                            className="text-yellow-600"
                                            size={22}
                                        />

                                    </div>

                                    <div>

                                        <h3 className="font-semibold text-gray-900">
                                            {item.title}
                                        </h3>

                                        <p className="text-gray-500 text-sm mt-1">
                                            {item.description}
                                        </p>

                                    </div>

                                </div>

                                <PriorityBadge
                                    priority={item.priority}
                                />

                            </div>

                        </div>

                    );
                })}

            </div>

        </div>
    );
}

interface PriorityBadgeProps {
    priority: string;
}

function PriorityBadge({
    priority,
}: PriorityBadgeProps) {

    const colors = {
        High: "bg-red-100 text-red-700",
        Medium: "bg-yellow-100 text-yellow-700",
        Low: "bg-green-100 text-green-700",
    };

    return (
        <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[priority as keyof typeof colors]}`}
        >
            {priority}
        </span>
    );
}