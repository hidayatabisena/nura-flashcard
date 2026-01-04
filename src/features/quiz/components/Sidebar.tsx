import { cn } from "../../../lib/utils";
import { Link } from "@tanstack/react-router";
import { MENU_ITEMS } from "../constants";

export function Sidebar() {
    return (
        <div className="hidden md:flex flex-col items-center bg-white rounded-full py-8 px-4 shadow-lg h-fit space-y-8 w-24">
            {MENU_ITEMS.map((item) => (
                <Link
                    key={item.id}
                    to="/"
                    search={{ tab: item.id }}
                    activeOptions={{ includeSearch: true }}
                    className="flex flex-col items-center gap-2 group relative transition-colors"
                    activeProps={{
                        className: "text-brand-blue-text"
                    }}
                    inactiveProps={{
                        className: "text-gray-400 hover:text-gray-600"
                    }}
                >
                    {({ isActive }) => (
                        <>
                            <div className="relative p-2 rounded-xl transition-all duration-200 group-hover:bg-gray-50">
                                <item.icon
                                    className={cn(
                                        "w-6 h-6",
                                        item.id === 'jokers' && "fill-transparent stroke-current", // Heart outline
                                        isActive && "stroke-[2.5px]"
                                    )}
                                />
                                {isActive && (
                                    <span className="absolute top-2 right-0 w-1.5 h-1.5 bg-blue-500 rounded-full" />
                                )}
                            </div>
                            <span className="text-[10px] font-medium tracking-wide">{item.label}</span>
                        </>
                    )}
                </Link>
            ))}
        </div>
    );
}
