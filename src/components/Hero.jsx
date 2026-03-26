import Cta from "./UI/Cta";

export default function Hero() {
    return (
        <section class="relative min-h-screen flex flex-col justify-center px-12 pt-32 pb-24 overflow-hidden">
            <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div class="z-10">
                    <span class="inline-block py-1 px-3 mb-6 border border-outline-variant/20 text-primary font-label text-xs tracking-[0.2em] uppercase">
                        Digital Excellence
                    </span>
                    <h1 class="font-headline font-extrabold text-6xl md:text-8xl leading-[0.95] tracking-tighter mb-8 text-white">
                        We build digital
                        <span class="text-primary-container">experiences</span> that drive
                        growth.
                    </h1>
                    <p class="text-on-surface-variant text-xl max-w-lg mb-12 leading-relaxed">
                        An elite engineering collective bridging the gap between
                        architectural precision and digital innovation.
                    </p>
                    <div class="flex flex-wrap gap-6">
                        <Cta text="START A PROJECT" />
                        <a href="#portfolio" class="bg-transparent border border-outline-variant/20 hover:bg-on-surface/5 text-white px-10 py-5 font-bold transition-all duration-300">
                            OUR WORK
                        </a>
                    </div>
                </div>
                <div class="relative perspective-hero hidden lg:block">
                    <div class="hero-image-tilt relative z-10 aspect-square w-full bg-surface-container-low overflow-hidden shadow-2xl">
                        <img
                            alt="Abstract Digital Structure"
                            class="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
                            data-alt="Abstract 3D architectural digital structure with blue lighting"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuANnC8DwPx9Ej1Y-FtvE1aIA3OrI3hoxTWZSKu9rDQFNK4y1st1PiHpe9GEiyrstFiFS5W_yWgPiZlUflUhVUzcDDxSe0kE3G90M5puENdsy4R5-x56R_M9aBUqCajZMfl5k-2p70rQpHumcRDNFDOTVJfyJzSzN7Nr1U6RhZxHVJ5Rt0N1V7Tf1joQ1PpmAQeXpoGxk4ZbLe3bLBZSDTVkLTzy7cjAFHoyroL2wnvAK7EYcigs6WKLIfliscp6ooOCU1YEx3unhsSh"
                        />
                        <div class="absolute inset-0 bg-linear-to-tr from-primary-container/20 to-transparent"></div>
                    </div>
                    <div class="absolute -bottom-12 -right-12 w-64 h-64 bg-primary-container/10 blur-[120px] rounded-full"></div>
                </div>
            </div>
        </section>
    );
}
