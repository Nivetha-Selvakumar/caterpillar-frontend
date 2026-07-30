
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface StatCardProps {
    title: string;
    value: string | number;
    icon: ReactNode;
    color: string;
    growth?: string;
}

export default function StatCard({
    title,
    value,
    icon,
    color,
    growth,
}: StatCardProps) {
    return (
        <div
            className="
                bg-white
                rounded-2xl
                border
                border-gray-200
                shadow-sm
                hover:shadow-xl
                transition-all
                duration-300
                p-6
            "
        >
            <div className="flex items-start justify-between">

                <div>

                    <p className="text-sm text-gray-500 font-medium">
                        {title}
                    </p>

                    <h2 className="mt-2 text-4xl font-bold text-gray-900">
                        {value}
                    </h2>

                    {growth && (

                        <div className="mt-4 flex items-center gap-2">

                            <div className="flex items-center text-green-600 text-sm font-semibold">

                                <ArrowUpRight size={16} />

                                {growth}

                            </div>

                            <span className="text-gray-400 text-sm">
                                vs last week
                            </span>

                        </div>

                    )}

                </div>

                <div
                    className={`
                        h-16
                        w-16
                        rounded-2xl
                        flex
                        items-center
                        justify-center
                        text-white
                        shadow-lg
                        ${color}
                    `}
                >
                    {icon}
                </div>

            </div>
        </div>
    );
}