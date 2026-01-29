import { Suspense } from "react";
import NavClient from "./NavClient";

export default function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-black/40 backdrop-blur-xl border-b border-white/5 py-3 group">
            {/* Grid Glow Effect */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <Suspense fallback={<div className="h-10 w-full bg-white/5 rounded-2xl animate-pulse" />}>
                    <NavClient />
                </Suspense>
            </div>
        </header>
    );
}
