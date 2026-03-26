import { process } from "../data";
import ProcessCard from "./UI/ProcessCard";

export default function Process() {
    return (
        <section class="py-32 px-12 bg-surface-container-lowest" id="process">
            <div class="max-w-7xl mx-auto">
                <div class="flex flex-col md:flex-row gap-16">
                    <div class="md:w-1/3">
                        <h2 class="font-headline font-extrabold text-5xl tracking-tighter text-white mb-8 uppercase sticky top-32">
                            The Monolith Process
                        </h2>
                    </div>
                    <div class="md:w-2/3 space-y-24">
                        {process.map(step => (
                            <ProcessCard 
                                range={step.range}
                                title={step.title}
                                desc={step.desc}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}