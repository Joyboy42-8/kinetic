export default function ServiceCard({ icon, title, text, quality }) {
    return (
        <div class="bg-surface-container p-12 group hover:bg-surface-container-high transition-all duration-500 flex flex-col justify-between min-h-100">
            <div>
                <span class="material-symbols-outlined text-primary-container text-5xl mb-8"
                    data-weight="fill" >{icon}</span>
                <h3 class="font-headline font-bold text-2xl text-white mb-4">
                    {title}
                </h3>
                <p class="text-on-surface-variant leading-relaxed">
                    {text}
                </p>
            </div>
            <div class="pt-8 border-t border-outline-variant/10 group-hover:border-primary-container/50 transition-colors">
                <span class="font-label text-xs tracking-widest text-primary-container">{quality}</span>
            </div>
        </div>
    )
}