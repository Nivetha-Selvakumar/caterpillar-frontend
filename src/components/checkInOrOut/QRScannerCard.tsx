import { QrCode, ScanLine } from "lucide-react";

export default function QRScannerCard() {
    return (
        <div className="bg-white rounded-xl shadow p-6">

            <div className="flex items-center gap-2 mb-6">
                <QrCode className="text-yellow-500" size={26} />
                <h2 className="text-xl font-semibold">
                    QR Scanner
                </h2>
            </div>

            <div className="h-64 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center">

                <ScanLine size={70} className="text-gray-400" />

                <p className="mt-4 text-gray-500">
                    Scan Equipment QR Code
                </p>

                <button className="mt-6 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-lg">
                    Start Scanner
                </button>

            </div>

        </div>
    );
}   