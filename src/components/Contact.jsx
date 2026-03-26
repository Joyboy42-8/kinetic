import { useRef, useState } from "react"
import emailjs from "@emailjs/browser"
import { createPortal } from "react-dom";
import GreetingsModal from "./GreetingsModal";

export default function Contact() {
    const [showModal, setShowModal] = useState(false);
    const form = useRef()

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await emailjs.sendForm(
                "service_uqfhj9m",
                "template_xc3dtxs",
                form.current,
                { publicKey: "wNc-HH0mHuRJI8o0i" }
            );

            form.current.reset();
            setShowModal(true); // ✅ juste ça suffit
        } catch (error) {
            alert(error.message);
        }
    };


    return (
        <section className="py-32 px-12 bg-primary-container" id="contact">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                <div>
                    <h2 className="font-headline font-extrabold text-6xl tracking-tighter text-white mb-8">
                        Ready to build the future?
                    </h2>
                    <p className="text-on-primary-container text-xl mb-12 opacity-80">
                        We take on a limited number of high-impact projects each year.
                        Tell us about your vision.
                    </p>
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 text-white">
                            <span className="material-symbols-outlined">mail</span>
                            <span className="font-bold">hello@kineticmonolith.com</span>
                        </div>
                        <div className="flex items-center gap-4 text-white">
                            <span className="material-symbols-outlined">location_on</span>
                            <span className="font-bold">San Francisco, CA / London, UK</span>
                        </div>
                    </div>
                </div>
                <div className="bg-surface p-10 shadow-2xl">
                    <form ref={form} method="POST" onSubmit={handleSubmit} className="space-y-8">
                        <div>
                            <label className="block font-label text-xs tracking-widest uppercase mb-4 text-on-surface-variant"
                            >Your Name</label>
                            <input
                                className="w-full bg-surface-container-lowest border-outline-variant/10 text-white p-4 focus:ring-0 focus:border-primary transition-all outline-none"
                                placeholder="John Doe"
                                type="text"
                                name="name"
                                required
                            />
                        </div>
                        <div>
                            <label className="block font-label text-xs tracking-widest uppercase mb-4 text-on-surface-variant"
                            >Email Address</label>
                            <input
                                className="w-full bg-surface-container-lowest border-outline-variant/10 text-white p-4 focus:ring-0 focus:border-primary transition-all outline-none"
                                placeholder="john@company.com"
                                type="email"
                                name="email"
                                required
                            />
                        </div>
                        <div>
                            <label className="block font-label text-xs tracking-widest uppercase mb-4 text-on-surface-variant"
                            >Project Brief</label>
                            <textarea
                                className="w-full bg-surface-container-lowest border-outline-variant/10 text-white p-4 focus:ring-0 focus:border-primary transition-all outline-none"
                                placeholder="Tell us what you're building..."
                                rows="4"
                                name="message"
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="w-full bg-primary-container text-white py-5 font-bold hover:bg-inverse-primary transition-all uppercase tracking-widest">
                            SEND INQUIRY
                        </button>
                    </form>
                </div>
            </div>

            {showModal &&
                createPortal(
                    <GreetingsModal show={showModal} setShow={setShowModal} />,
                    document.body
                )
            }
        </section>
    );
}