import Link from "./Link";

export default function Nav() {
    return (
        <div class="hidden md:flex items-center space-x-10">
            <Link to="#services">Services</Link>
            <Link to="#portfolio">Portfolio</Link>
            <Link to="#process">Process</Link>
            <Link to="#contact">Contact</Link>
        </div>
    )
}