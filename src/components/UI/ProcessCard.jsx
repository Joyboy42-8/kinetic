export default function ProcessCard({ range, title, desc }) {
    return (
        <div class="flex gap-8 group">
            <span class="font-headline text-4xl font-black text-outline-variant/20 group-hover:text-primary-container transition-colors">
                {range}
            </span>
            <div>
                <h4 class="font-headline text-2xl font-bold text-white mb-4">
                    {title}
                </h4>
                <p class="text-on-surface-variant text-lg leading-relaxed">
                    {desc}
                </p>
            </div>
        </div>
    );
}