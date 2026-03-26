import { services } from "../data";
import ServiceCard from "./UI/ServiceCard";

export default function Services() {
    return (
        <section class="py-32 px-12 bg-surface-container-low" id="services">
            <div class="max-w-7xl mx-auto">
                <div
                    class="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8"
                >
                    <div class="max-w-2xl">
                        <h2
                            class="font-headline font-extrabold text-5xl tracking-tighter text-white mb-6 uppercase"
                        >
                            Capabilities
                        </h2>
                        <p class="text-on-surface-variant text-lg">
                            We don't just build websites; we engineer revenue-generating
                            ecosystems through focused technical mastery.
                        </p>
                    </div>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {
                        services.map(service => (
                            <ServiceCard 
                                icon={service.icon} 
                                title={service.title}
                                text={service.text}
                                quality={service.quality} 
                            />
                        ))
                    }
                </div>
            </div>
        </section>
    )
}