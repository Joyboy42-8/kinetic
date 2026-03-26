export default function Portfolio() {
  return (
    <section class="py-32 px-12" id="portfolio">
      <div class="max-w-7xl mx-auto">
        <h2 class="font-headline font-extrabold text-5xl tracking-tighter text-white mb-24 uppercase">
          Selected Case Studies
        </h2>
        <div class="space-y-48">
          {/* <!-- Project 1 --> */}
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div
              class="lg:col-span-7 bg-surface-container-lowest overflow-hidden group"
            >
              <img
                alt="Fintech Interface"
                class="w-full grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                data-alt="Minimalist dark fintech mobile app interface design"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzoaqxcc6JQGrck8yOV-lJOfdJH76VeSCSG7cJf9NaxdVlSOU8jWZUqlYS5WiaH1w-5lxS5jgCtnz1qTPu7uLE2tvLEGwqE1-4htdw5irCNcB0ujNgjb1w4ro9KxnWqn74WclfLads10JusJldLUMxTOzpFTMi7o2gkF9-x4bu4h7wopvSV_uJnYiaeMfMbPEiTpZRYHBHknoZhvTCs4HNHnK5wgjTJguYsyBrDGH6nyCFEHrSRB_XbgRGO8ERiB3mDn2u8GBrINtP"
              />
            </div>
            <div class="lg:col-span-5 px-6">
              <span
                class="font-label text-primary text-xs tracking-widest mb-4 block uppercase"
              >Fintech / Web Platform</span>
              <h3 class="font-headline font-bold text-4xl text-white mb-6">
                Velocis Capital
              </h3>
              <p class="text-on-surface-variant text-lg mb-8 leading-relaxed">
                A high-frequency trading visualization dashboard processing
                over 1M data points per second with zero latency.
              </p>
              <button class="flex items-center text-white font-bold group">
                VIEW CASE STUDY
                <span
                  class="material-symbols-outlined ml-2 text-primary group-hover:translate-x-2 transition-transform"
                >east</span>
              </button>
            </div>
          </div>
          {/* <!-- Project 2 --> */}
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div class="lg:col-span-5 lg:order-1 order-2 px-6">
              <span
                class="font-label text-primary text-xs tracking-widest mb-4 block uppercase"
              >E-Commerce / Luxury</span>
              <h3 class="font-headline font-bold text-4xl text-white mb-6">
                Ether &amp; Ash
              </h3>
              <p class="text-on-surface-variant text-lg mb-8 leading-relaxed">
                Redefining premium retail through a headless commerce
                architecture and 3D product visualization.
              </p>
              <button class="flex items-center text-white font-bold group">
                VIEW CASE STUDY
                <span
                  class="material-symbols-outlined ml-2 text-primary group-hover:translate-x-2 transition-transform"
                >east</span>
              </button>
            </div>
            <div
              class="lg:col-span-7 lg:order-2 order-1 bg-surface-container-lowest overflow-hidden group"
            >
              <img
                alt="Data Dashboard"
                class="w-full grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                data-alt="Abstract glowing data charts on a dark screen"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2RCFsA1h1uXJT7XguncJNBwWYc-cS4vj3Xv6QnWb8F8Re6DfM19oECo_ePN7ChS8Wb7Wqp-2puDHF-pxpqCfFsTiqeFE7GN6h6eeevH4fe0ymXCdlF4pW17AZXgzK4tNZTMQSUD-wZMyb6Ef6_bL5jAV69tX7ocDMLSBwW7GZasKftZcSRFQQ6p_rmqzr4I4uKHXtPurIfuwOVYc3k84qKmijGM3p4x0YufHT1zw0M8mmxEPgGBgIsgpswV-tjdZxXCX66ujZTwDc"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}