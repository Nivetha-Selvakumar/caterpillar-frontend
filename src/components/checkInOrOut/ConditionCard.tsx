import { Fuel, Gauge, Wrench, Upload } from "lucide-react";

export default function ConditionCard() {
    return (
        <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-semibold mb-6">
                Equipment Condition
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Fuel Level */}
                <div>
                    <label className="flex items-center gap-2 font-medium mb-2">
                        <Fuel size={18} className="text-yellow-500" />
                        Fuel Level
                    </label>

                    <input
                        type="range"
                        min="0"
                        max="100"
                        defaultValue="80"
                        className="w-full accent-yellow-500"
                    />

                    <p className="text-sm text-gray-500 mt-1">
                        80%
                    </p>
                </div>

                {/* Engine Hours */}
                <div>
                    <label className="flex items-center gap-2 font-medium mb-2">
                        <Gauge size={18} className="text-blue-500" />
                        Engine Hours
                    </label>

                    <input
                        type="number"
                        placeholder="Enter engine hours"
                        className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                    />
                </div>

            </div>

            {/* Equipment Condition */}
            <div className="mt-6">

                <label className="flex items-center gap-2 font-medium mb-3">
                    <Wrench size={18} className="text-orange-500" />
                    Equipment Condition
                </label>

                <div className="flex flex-wrap gap-4">

                    <label className="flex items-center gap-2">
                        <input type="radio" name="condition" defaultChecked />
                        Good
                    </label>

                    <label className="flex items-center gap-2">
                        <input type="radio" name="condition" />
                        Fair
                    </label>

                    <label className="flex items-center gap-2">
                        <input type="radio" name="condition" />
                        Needs Service
                    </label>

                </div>

            </div>

            {/* Damage Notes */}
            <div className="mt-6">

                <label className="block font-medium mb-2">
                    Damage Notes
                </label>

                <textarea
                    rows={4}
                    placeholder="Describe any scratches, dents, oil leaks, or other issues..."
                    className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />

            </div>

            {/* Upload Photos */}
            <div className="mt-6">

                <label className="block font-medium mb-2">
                    Upload Damage Photos
                </label>

                <label className="flex items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:border-yellow-500 transition">

                    <Upload size={20} />

                    <span>Choose Images</span>

                    <input
                        type="file"
                        multiple
                        className="hidden"
                    />

                </label>

            </div>

        </div>
    );
}