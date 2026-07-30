import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Truck,
    QrCode,
    ClipboardList,
    Bell,
    TrendingUp,
    TriangleAlert,
    Bot,
    Settings,
    User,
    ChevronLeft,
    ChevronRight,
    X,
} from "lucide-react";

interface SidebarProps {
    collapsed: boolean;
    setCollapsed: (value: boolean) => void;
    mobileOpen: boolean;
    setMobileOpen: (value: boolean) => void;
}

export default function Sidebar({
    collapsed,
    setCollapsed,
    mobileOpen,
    setMobileOpen,
}: SidebarProps) {

    const closeMobile = () => {
        if (window.innerWidth < 1024) {
            setMobileOpen(false);
        }
    };

    return (
        <>
            {/* Mobile Overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-40 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            <aside
                className={`
                fixed top-0 left-0 z-50 h-screen
                bg-[#161616]
                border-r border-yellow-500/20
                transition-all duration-300
                shadow-2xl

                ${collapsed ? "w-20" : "w-72"}

                ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
                lg:translate-x-0
            `}
            >
                {/* Header */}

                <div className="h-20 flex items-center justify-between px-5 border-b border-yellow-500/20">

                    <div className="flex items-center gap-3">

                        <div className="w-12 h-12 rounded-xl bg-yellow-400 flex items-center justify-center">

                            <Truck size={22} className="text-black" />

                        </div>

                        {!collapsed && (
                            <div>

                                <h2 className="font-bold text-lg text-white">
                                    CATALYST AI
                                </h2>

                                <p className="text-xs text-yellow-400">
                                    Rental Intelligence
                                </p>

                            </div>
                        )}
                    </div>

                    <button
                        className="lg:hidden text-white"
                        onClick={() => setMobileOpen(false)}
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}

                <nav className="mt-6 px-3 space-y-2">

                    <SidebarItem
                        to="/dashboard"
                        icon={<LayoutDashboard size={20} />}
                        label="Dashboard"
                        collapsed={collapsed}
                        onClick={closeMobile}
                    />

                    <SidebarItem
                        to="/equipment"
                        icon={<Truck size={20} />}
                        label="Equipment"
                        collapsed={collapsed}
                        onClick={closeMobile}
                    />

                    <SidebarItem
                        to="/checkin-checkout"
                        icon={<QrCode size={20} />}
                        label="Check In / Out"
                        collapsed={collapsed}
                        onClick={closeMobile}
                    />

                    <SidebarItem
                        to="/usage-logs"
                        icon={<ClipboardList size={20} />}
                        label="Usage Logs"
                        collapsed={collapsed}
                        onClick={closeMobile}
                    />

                    <SidebarItem
                        to="/notifications"
                        icon={<Bell size={20} />}
                        label="Notifications"
                        collapsed={collapsed}
                        onClick={closeMobile}
                    />

                    <SidebarItem
                        to="/forecast"
                        icon={<TrendingUp size={20} />}
                        label="Demand Forecast"
                        collapsed={collapsed}
                        onClick={closeMobile}
                    />

                    <SidebarItem
                        to="/anomaly"
                        icon={<TriangleAlert size={20} />}
                        label="Anomaly Detection"
                        collapsed={collapsed}
                        onClick={closeMobile}
                    />

                    <SidebarItem
                        to="/ai-center"
                        icon={<Bot size={20} />}
                        label="AI Decision Center"
                        collapsed={collapsed}
                        onClick={closeMobile}
                    />

                    <SidebarItem
                        to="/profile"
                        icon={<User size={20} />}
                        label="Profile"
                        collapsed={collapsed}
                        onClick={closeMobile}
                    />

                    <SidebarItem
                        to="/settings"
                        icon={<Settings size={20} />}
                        label="Settings"
                        collapsed={collapsed}
                        onClick={closeMobile}
                    />
                </nav>

                {/* Footer */}

                {!collapsed && (

                    <div className="absolute bottom-20 left-4 right-4">

                        <div className="rounded-xl bg-[#202020] p-4 border border-yellow-500/20">

                            <p className="text-xs text-yellow-400 font-semibold mb-3">
                                SYSTEM STATUS
                            </p>

                            <StatusItem
                                title="Backend"
                                status="Online"
                            />

                            <StatusItem
                                title="AI Service"
                                status="Running"
                            />

                            <StatusItem
                                title="Database"
                                status="Connected"
                            />

                        </div>

                    </div>
                )}

                {/* Collapse Button */}

                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="
                    hidden lg:flex
                    absolute bottom-5 left-1/2 -translate-x-1/2
                    w-11 h-11 rounded-full
                    bg-yellow-400
                    text-black
                    items-center justify-center
                    shadow-xl
                    hover:scale-105
                    transition
                "
                >
                    {collapsed ? (
                        <ChevronRight size={20} />
                    ) : (
                        <ChevronLeft size={20} />
                    )}
                </button>
            </aside>
        </>
    );
}

function SidebarItem({
    to,
    icon,
    label,
    collapsed,
    onClick,
}: {
    to: string;
    icon: React.ReactNode;
    label: string;
    collapsed: boolean;
    onClick?: () => void;
}) {

    return (
        <NavLink
            to={to}
            onClick={onClick}
            className={({ isActive }) => `
                relative
                flex items-center
                gap-4
                px-4
                py-3
                rounded-xl
                transition-all
                duration-200
                group

                ${isActive
                    ? "bg-yellow-400 text-black font-semibold"
                    : "text-gray-300 hover:bg-[#242424] hover:text-yellow-400"
                }
            `}
        >
            {icon}

            {!collapsed && (
                <span className="text-sm">
                    {label}
                </span>
            )}

            {collapsed && (
                <div
                    className="
                        absolute
                        left-full
                        ml-4
                        px-3
                        py-2
                        rounded-lg
                        bg-black
                        text-white
                        text-sm
                        opacity-0
                        invisible
                        group-hover:opacity-100
                        group-hover:visible
                        whitespace-nowrap
                        transition
                        z-50
                    "
                >
                    {label}
                </div>
            )}
        </NavLink>
    );
}

function StatusItem({
    title,
    status,
}: {
    title: string;
    status: string;
}) {

    return (
        <div className="flex items-center justify-between mb-2">

            <span className="text-gray-400 text-sm">
                {title}
            </span>

            <div className="flex items-center gap-2">

                <div className="w-2 h-2 rounded-full bg-green-500"></div>

                <span className="text-green-400 text-xs">
                    {status}
                </span>

            </div>

        </div>
    );
}