import { CalendarDays, User, MapPin, FileText } from "lucide-react";

export default function RentalForm() {
    return (
        <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-semibold mb-6">
                Rental Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* Customer Name */}
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Customer Name
                    </label>

                    <div className="relative">
                        <User
                            className="absolute left-3 top-3 text-gray-400"
                            size={18}
                        />

                        <input
                            type="text"
                            placeholder="Enter customer name"
                            className="w-full border rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        />
                    </div>
                </div>

                {/* Project Site */}
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Project Site
                    </label>

                    <div className="relative">
                        <MapPin
                            className="absolute left-3 top-3 text-gray-400"
                            size={18}
                        />

                        <input
                            type="text"
                            placeholder="Enter project site"
                            className="w-full border rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        />
                    </div>
                </div>

                {/* Check-Out Date */}
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Check-Out Date
                    </label>

                    <div className="relative">
                        <CalendarDays
                            className="absolute left-3 top-3 text-gray-400"
                            size={18}
                        />

                        <input
                            type="date"
                            className="w-full border rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        />
                    </div>
                </div>

                {/* Expected Return */}
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Expected Return Date
                    </label>

                    <div className="relative">
                        <CalendarDays
                            className="absolute left-3 top-3 text-gray-400"
                            size={18}
                        />

                        <input
                            type="date"
                            className="w-full border rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        />
                    </div>
                </div>

                {/* Operator */}
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Operator Name
                    </label>

                    <div className="relative">
                        <User
                            className="absolute left-3 top-3 text-gray-400"
                            size={18}
                        />

                        <input
                            type="text"
                            placeholder="Enter operator name"
                            className="w-full border rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        />
                    </div>
                </div>

                {/* Purpose */}
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Purpose
                    </label>

                    <div className="relative">
                        <FileText
                            className="absolute left-3 top-3 text-gray-400"
                            size={18}
                        />

                        <input
                            type="text"
                            placeholder="Rental purpose"
                            className="w-full border rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        />
                    </div>
                </div>

            </div>

            {/* Notes */}
            <div className="mt-5">
                <label className="block text-sm font-medium mb-2">
                    Notes
                </label>

                <textarea
                    rows={4}
                    placeholder="Additional remarks..."
                    className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-4 mt-6">

                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition">
                    Check In
                </button>

                <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-2 rounded-lg font-semibold transition">
                    Check Out
                </button>

            </div>

        </div>
    );
}