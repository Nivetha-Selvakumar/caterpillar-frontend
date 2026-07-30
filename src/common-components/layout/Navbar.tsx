import {
    Menu,
    Bell,
    Search,
    Bot,
    LogOut,
    User,
} from "lucide-react";

interface NavbarProps {
    mobileOpen: boolean;
    setMobileOpen: (value: boolean) => void;
}

export default function Navbar({
    mobileOpen,
    setMobileOpen,
}: NavbarProps) {

    const userName = "Rental Manager";

    return (
        <header
            className="
                sticky top-0 z-30
                h-20
                bg-[#161616]
                border-b border-yellow-500/20
                flex items-center justify-between
                px-6
                shadow-lg
            "
        >
            {/* LEFT */}

            <div className="flex items-center gap-5">

                {/* Mobile Menu */}

                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="
                        lg:hidden
                        p-2
                        rounded-lg
                        bg-[#222]
                        hover:bg-[#333]
                        text-yellow-400
                    "
                >
                    <Menu size={22} />
                </button>

                {/* Title */}

                <div>

                    <h1 className="text-xl font-bold text-white">
                        Rental Operations Center
                    </h1>

                    <p className="text-xs text-yellow-400 tracking-widest uppercase">
                        Smart Equipment Tracking
                    </p>

                </div>

            </div>

            {/* CENTER */}

            <div className="hidden xl:flex items-center">

                <div
                    className="
                        flex
                        items-center
                        bg-[#202020]
                        rounded-xl
                        px-4
                        py-2
                        border
                        border-yellow-500/20
                        w-[400px]
                    "
                >

                    <Search
                        size={18}
                        className="text-yellow-400"
                    />

                    <input
                        type="text"
                        placeholder="Search Equipment..."
                        className="
                            ml-3
                            bg-transparent
                            outline-none
                            text-white
                            placeholder:text-gray-500
                            flex-1
                        "
                    />

                </div>

            </div>

            {/* RIGHT */}

            <div className="flex items-center gap-4">

                {/* Fleet Status */}

                <div className="hidden lg:flex items-center gap-3">

                    <StatusCard
                        title="Running"
                        value="942"
                        color="bg-green-500"
                    />

                    <StatusCard
                        title="Idle"
                        value="108"
                        color="bg-orange-400"
                    />

                    <StatusCard
                        title="Alerts"
                        value="12"
                        color="bg-red-500"
                    />

                </div>

                {/* Notification */}

                <button
                    className="
                        relative
                        p-3
                        rounded-xl
                        bg-[#202020]
                        border
                        border-yellow-500/20
                        hover:border-yellow-400
                        transition
                    "
                >

                    <Bell
                        size={20}
                        className="text-yellow-400"
                    />

                    <span
                        className="
                            absolute
                            -top-1
                            -right-1
                            w-5
                            h-5
                            rounded-full
                            bg-red-500
                            text-white
                            text-[10px]
                            flex
                            items-center
                            justify-center
                        "
                    >
                        5
                    </span>

                </button>

                {/* AI Assistant */}

                <button
                    className="
                        hidden md:flex
                        items-center
                        gap-2
                        px-4
                        py-2
                        rounded-xl
                        bg-yellow-400
                        text-black
                        font-semibold
                        hover:scale-105
                        transition
                    "
                >

                    <Bot size={18} />

                    Ask AI

                </button>

                {/* User */}

                <div
                    className="
                        hidden sm:flex
                        items-center
                        gap-3
                        px-4
                        py-2
                        rounded-xl
                        bg-[#202020]
                        border
                        border-yellow-500/20
                    "
                >

                    <div
                        className="
                            h-10
                            w-10
                            rounded-full
                            bg-yellow-400
                            flex
                            items-center
                            justify-center
                        "
                    >

                        <User
                            size={18}
                            className="text-black"
                        />

                    </div>

                    <div>

                        <p className="text-white text-sm font-semibold">
                            {userName}
                        </p>

                        <p className="text-xs text-gray-400">
                            Fleet Manager
                        </p>

                    </div>

                </div>

                {/* Logout */}

                <button
                    className="
                        p-3
                        rounded-xl
                        bg-red-500/20
                        hover:bg-red-500/30
                        border
                        border-red-500/30
                        transition
                    "
                >

                    <LogOut
                        size={18}
                        className="text-red-400"
                    />

                </button>

            </div>

        </header>
    );
}

interface StatusProps {

    title: string;

    value: string;

    color: string;

}

function StatusCard({

    title,

    value,

    color,

}: StatusProps) {

    return (

        <div
            className="
                flex
                items-center
                gap-2
                bg-[#202020]
                border
                border-yellow-500/20
                rounded-xl
                px-3
                py-2
            "
        >

            <div
                className={`w-2 h-2 rounded-full ${color}`}
            />

            <div>

                <p className="text-[10px] text-gray-400 uppercase">

                    {title}

                </p>

                <p className="text-white text-sm font-bold">

                    {value}

                </p>

            </div>

        </div>

    );

}