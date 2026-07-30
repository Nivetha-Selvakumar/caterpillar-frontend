import { Outlet } from "react-router-dom";
import { useState } from "react";


import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Bot } from "lucide-react";

export default function MainLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="h-screen overflow-hidden  bg-gray-100">

            {/* Sidebar */}
            <Sidebar
                collapsed={collapsed}
                setCollapsed={setCollapsed}
                mobileOpen={mobileOpen}
                setMobileOpen={setMobileOpen}
            />

            {/* Main Section */}
            <div
                className={`
                    flex flex-col h-screen
                    transition-all duration-300

                    ${collapsed
                        ? "lg:ml-20"
                        : "lg:ml-72"
                    }
                `}
            >

                {/* Navbar */}
                <Navbar
                    mobileOpen={mobileOpen}
                    setMobileOpen={setMobileOpen}
                />

                {/* Main Content */}
                <main
                    className="
                        flex-1
                        overflow-y-auto
                        bg-gradient-to-br
                        from-[#0f172a]
                        via-[#111827]
                        to-[#1f2937]
                        p-6
                    "
                >

                    {/* Page Header */}
                    <div className="mb-6">

                        <h2 className="text-3xl font-bold text-white">
                            Welcome back
                        </h2>

                        <p className="text-gray-400 mt-2">
                            Monitor equipment, rentals, forecasts and AI insights.
                        </p>

                    </div>

                    {/* Routed Page */}
                    <Outlet />

                </main>

            </div>

            {/* Floating AI Assistant */}

            <button
                className="
                    fixed
                    bottom-8
                    right-8
                    z-50

                    h-16
                    w-16

                    rounded-full

                    bg-yellow-400

                    shadow-2xl

                    hover:scale-110

                    transition-all

                    duration-300

                    flex

                    items-center

                    justify-center

                    text-black
                "
            >

                <Bot size={26} />

            </button>

        </div>
    );
}