import { testimonials } from "../data";

export default function Testimonials() {
    return (
        <section class="py-32 px-12 bg-surface">
            <div class="max-w-5xl mx-auto text-center">
                <span class="material-symbols-outlined text-primary-container text-6xl mb-12">
                    format_quote
                </span >
                <p class="font-headline text-3xl md:text-5xl font-light text-white leading-tight mb-12 italic">
                    "{testimonials[0].review}"
                </p>
                <div class="flex flex-col items-center">
                    <div class="w-16 h-1 bg-primary-container mb-6"></div>
                    <span class="font-bold text-white uppercase tracking-widest text-sm">
                        {testimonials[0].client}
                    </span>
                    <span class="text-on-surface-variant text-xs uppercase tracking-[0.2em] mt-1">
                        {testimonials[0].role}
                    </span>
                </div>
            </div>
        </section>
    )
}
