import Brand from "./UI/Brand";
import Cta from "./UI/Cta";
import Nav from "./UI/Nav";

export default function Header() {
    return (
        <header class="fixed top-0 w-full z-50 bg-zinc-950/60 backdrop-blur-xl shadow-xl shadow-blue-500/5">
            <div class="flex justify-between items-center px-12 py-6 max-w-screen-2xl mx-auto">
                <Brand />
                <Nav />
                <Cta text={"BOOK A FREE CALL"} />
            </div>
        </header>
    );
} 