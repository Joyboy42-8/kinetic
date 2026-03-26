export default function Footer() {
    return (
        <footer class="bg-zinc-950 border-t border-white/5 w-full py-24 px-12">
            <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                <div>
                    <div class="text-3xl font-black text-white tracking-widest font-headline mb-8">
                        KINETIC
                    </div>
                    <p class="text-zinc-500 font-manrope text-sm tracking-wide uppercase font-medium max-w-sm">
                        © 2024 Kinetic Monolith Agency. Digital Architects of the Modern
                        Web.
                    </p>
                </div>
                <div class="grid grid-cols-2 gap-12">
                    <div class="flex flex-col gap-4">
                        <span class="text-white font-label text-xs tracking-[0.2em] uppercase mb-4">Nav</span>
                        <a class="text-zinc-500 font-manrope text-sm tracking-wide uppercase font-medium hover:text-blue-400 transition-colors"
                            href="#">Services</a>
                        <a class="text-zinc-500 font-manrope text-sm tracking-wide uppercase font-medium hover:text-blue-400 transition-colors"
                            href="#" >Portfolio</a>
                        <a class="text-zinc-500 font-manrope text-sm tracking-wide uppercase font-medium hover:text-blue-400 transition-colors"
                            href="#">Process</a>
                    </div>
                    <div class="flex flex-col gap-4">
                        <span class="text-white font-label text-xs tracking-[0.2em] uppercase mb-4"
                        >Legal</span>
                        <a class="text-zinc-500 font-manrope text-sm tracking-wide uppercase font-medium hover:text-blue-400 transition-colors"
                            href="#">Privacy</a>
                        <a class="text-zinc-500 font-manrope text-sm tracking-wide uppercase font-medium hover:text-blue-400 transition-colors"
                            href="#">Terms</a>
                        <a class="text-zinc-500 font-manrope text-sm tracking-wide uppercase font-medium hover:text-blue-400 transition-colors"
                            href="#">Contact</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}