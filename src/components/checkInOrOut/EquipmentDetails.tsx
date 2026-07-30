import {
    Truck,
    MapPin,
    Clock3,
    CircleCheckBig,
} from "lucide-react";

export default function EquipmentDetails() {
    const equipment = {
        id: "CAT-EX-1023",
        name: "320 Hydraulic Excavator",
        type: "Excavator",
        location: "Construction Site A",
        status: "Available",
        lastService: "20 Jul 2026",
        image:
            "https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?auto=format&fit=crop&w=800&q=80",
    };

    return (
        <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-semibold mb-5">
                Equipment Details
            </h2>

            <img
                src={equipment.image}
                alt={equipment.name}
                className="w-full h-56 object-cover rounded-lg"
            />

            <div className="mt-5 space-y-4">

                <div className="flex items-center gap-3">
                    <Truck className="text-yellow-500" />
                    <div>
                        <p className="text-gray-500 text-sm">
                            Equipment
                        </p>
                        <p className="font-semibold">
                            {equipment.name}
                        </p>
                    </div>
                </div>

                <div className="flex justify-between">

                    <div>
                        <p className="text-gray-500 text-sm">
                            Equipment ID
                        </p>
                        <p className="font-medium">
                            {equipment.id}
                        </p>
                    </div>

                    <div>
                        <p className="text-gray-500 text-sm">
                            Type
                        </p>
                        <p className="font-medium">
                            {equipment.type}
                        </p>
                    </div>

                </div>

                <div className="flex items-center gap-3">
                    <MapPin className="text-blue-500" />
                    <div>
                        <p className="text-gray-500 text-sm">
                            Current Site
                        </p>
                        <p>{equipment.location}</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <Clock3 className="text-orange-500" />
                    <div>
                        <p className="text-gray-500 text-sm">
                            Last Service
                        </p>
                        <p>{equipment.lastService}</p>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-3">

                    <span className="text-gray-500">
                        Status
                    </span>

                    <span className="flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                        <CircleCheckBig size={16} />
                        {equipment.status}
                    </span>

                </div>

            </div>

        </div>
    );
}