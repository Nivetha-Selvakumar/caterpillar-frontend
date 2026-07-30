import { useEffect } from "react";
import { useDispatch } from "react-redux";
import ConditionCard from "./ConditionCard";
import EquipmentDetails from "./EquipmentDetails";
import QRScannerCard from "./QRScannerCard";
import RecentTransactions from "./RecentTransactions";
import RentalForm from "./RentalForm";
import { fetchTransactionsRequest } from "../../redux/action/checkInOutAction";

export default function CheckInOut() {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchTransactionsRequest());
    }, [dispatch]);

    return (
        <div className="p-6 space-y-6 bg-gray-100 min-h-screen">

            <div>
                <h1 className="text-3xl font-bold text-gray-800">
                    Check In / Check Out
                </h1>

                <p className="text-gray-500 mt-1">
                    Manage equipment rental lifecycle using QR code scanning.
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
                <QRScannerCard />
                <EquipmentDetails />
            </div>

            <RentalForm />

            <ConditionCard />

            <RecentTransactions />

        </div>
    );
}