export default function Link({ to, children }) {
    return (
        <a class="text-zinc-400 font-medium hover:text-blue-400 hover:font-bold hover:border-b-2 hover:border-blue-500 hover:pb-1 transition-all duration-300 font-manrope tracking-tight text-lg" href={to}>
            {children}
        </a>
    );
}