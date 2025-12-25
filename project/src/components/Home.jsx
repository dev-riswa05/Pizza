// Home.jsx
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { IoPizzaOutline } from "react-icons/io5";
import { MdOutlineLocalPizza } from "react-icons/md";
import { GiSeaSerpent } from "react-icons/gi";
import { GiBarbecue } from "react-icons/gi";
import { VscLightbulbSparkle } from "react-icons/vsc";




export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className="min-h-screen bg-gray-100min-h-screen bg-[#fffaf7]">
      {/* Navbar */}
      {/* Navbar */}
<nav className="bg-white text-black shadow sticky top-0 z-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between h-16 items-center">

      {/* Logo */}
      <div className="flex items-center gap-2 flex-shrink-0 group cursor-pointer">
        <IoPizzaOutline
          size={22}
          className="group-hover:text-[#ce5316] transition-colors"
        />
        <h1 className="text-xl font-bold group-hover:text-[#ce5316] transition-colors">
          Napoli Pizza Elite
        </h1>
      </div>

      {/* Menu desktop */}
      <div className="hidden md:flex items-center space-x-8">
  <a href="#about" className="hover:text-[#ce5316] transition">About</a>
  <a href="#details" className="hover:text-[#ce5316] transition">Class Details</a>
  <a href="#testimonials" className="hover:text-[#ce5316] transition">Testimonials</a>
  <a href="#faq" className="hover:text-[#ce5316] transition">FAQ</a>
  <a href="#contact" className="hover:text-[#ce5316] transition">Contact</a>

  <button className="flex items-center justify-center h-10 px-5 rounded-xl bg-[#ce5316] text-white font-bold hover:bg-[#b84914] transition shadow">
    Book Menu
  </button>
</div>


      {/* Hamburger menu mobile */}
      <div className="md:hidden">
        <button
          onClick={toggleMenu}
          className="focus:outline-none text-black"
        >
          {isOpen ? <HiX size={26} /> : <HiMenu size={26} />}
        </button>
      </div>
    </div>
  </div>

  {/* Menu mobile */}
 {isOpen && (
  <div className="md:hidden bg-white border-t shadow px-6 py-4 space-y-4">
    <a href="#about" className="block hover:text-[#ce5316]">About</a>
    <a href="#details" className="block hover:text-[#ce5316]">Class Details</a>
    <a href="#testimonials" className="block hover:text-[#ce5316]">Testimonials</a>
    <a href="#faq" className="block hover:text-[#ce5316]">FAQ</a>
    <a href="#contact" className="block hover:text-[#ce5316]">Contact</a>

    <button className="w-full mt-2 flex justify-center h-11 rounded-xl bg-[#ce5316] text-white font-bold hover:bg-[#b84914] transition shadow">
      Book Menu
    </button>
  </div>
)}

</nav>


      {/* Hero / Section principale */}
      <header className="bg-white shadow">
        <section className="relative" id="hero"> {/* Section principale du héros, position relative pour permettre le positionnement absolu des enfants */}
  <div className="absolute inset-0 bg-black/50 z-0"></div> {/* Couche noire semi-transparente couvrant toute la section, z-index 0 */}
  
  <div
    className="min-h-[560px] bg-cover bg-center bg-no-repeat flex items-center justify-center p-8" 
    style={{
      backgroundImage:
        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBeq6iveYyDaDfIDQ94PQH8s3G_NMtTSbF6zqXyuFEcAgHRHWfIHa8SsAvL2jWRd2usYTVT9VZXUJTbooth9YFyzkl3cOmelM0Xpr5YbSZlpYwYyevkEJhI1XWd6GYNPuWqLSm-axAHrvo6JzdvNxAMdVsXj0sQLfz1xWZkL9etKyW4yTsAmKuaIXMkUaPyqupAPSoxhHDdXVMYb17mLqmvtfsffLyzUbzgtT0Ohdg5_oeLx9c3m7b2KJQXFVobPyaBpD-gTg0LVNo")',
    }}
  > {/* Conteneur principal du héros avec image de fond, centrage du contenu et padding */}
    
    <div className="relative z-10 flex flex-col gap-6 text-center max-w-3xl"> {/* Contenu centré avec z-index supérieur pour passer au-dessus du overlay, disposition en colonne avec espace entre éléments */}
      
      <h1 className="text-white text-5xl font-black leading-tight tracking-tighter md:text-6xl"> {/* Titre principal, blanc, très large et responsive */}
        Master the Art of Neapolitan Pizza
      </h1>
      
      <p className="text-gray-200 text-lg font-normal leading-relaxed md:text-xl"> {/* Paragraphe descriptif, texte gris clair, responsive */}
        Join our exclusive, once-a-year cooking class in Naples and learn
        the secrets of authentic homemade pizza from a renowned chef.
      </p>
      
      <button className="self-center flex min-w-[120px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-8 bg-[#ce5316] text-[#fcf9f8] text-lg font-bold leading-normal tracking-[0.015em] hover:bg-[#b84914] transition-colors shadow-lg hover:shadow-xl"> {/* Bouton centré, responsive, avec styles Tailwind pour couleurs, ombres et hover */}
        <span className="truncate">Book Your Spot</span> {/* Texte du bouton, truncation pour éviter le débordement */}
      </button>
      
    </div>
  </div>
</section>

      </header>

      {/* Contenu de la page */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="details">
        
        <p className="text-center text-3xl font-bold">
        What you'll learn
       </p>
       <br />
       <br />

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <MdOutlineLocalPizza 
            size={22} 
            className="group-hover:text-[#ce5316] transition-colors"
            />


            <h3 className="text text-xl font-bold">Dough Perfection </h3>
            <p className="text-gray-600">Master the art of crafting the perfect dough, from mixing to proofing, ensuring a light and airy crust.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <GiSeaSerpent 
            size={22}
             className="group-hover:text-[#ce5316] transition-colors"
            />

        
            <h3 className="text text-xl font-bold">Traditional Techniques</h3>
            <p className="text-gray-600">Learn the time-honored techniques of Neapolitan pizza making, including hand-stretching and topping application.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <GiBarbecue 
            size={22}
             className="group-hover:text-[#ce5316] transition-colors"
            />

            <h3 className="text text-xl font-bold">Baking Mastery</h3>
            <p className="text-gray-600">Discover the secrets to achieving a perfectly baked pizza in a wood-fired oven, with a crispy crust and bubbly edges.</p>
          </div>
        </section>
        <br />
        <br />

        
                <h2 className="text-center text-3xl font-bold" >
                    The History of Neapolitan Pizza
                </h2>
                <br />
                
                <p className="text-gray-700 leading-relaxed text-center"> Neapolitan pizza, originating from Naples, Italy, is renowned for its simple yet flavorful ingredients </p>
                  <p className="text-gray-700 leading-relaxed text-center">and unique preparation methods. The history of this iconic dish dates back to the late 18th century when it was first crafted</p>
                  <p className="text-gray-700 leading-relaxed text-center">The pizza was traditionally baked in wood-fired ovens at high temperatures, resulting in a characteristic charred crust and a soft,</p>
                 <p className="text-gray-700 leading-relaxed text-center"> chewy interior. Over the years, Neapolitan pizza has gained international acclaim and was even granted Traditional Specialty Guaranteed (TSG) status</p>
                   <p className="text-gray-700 leading-relaxed text-center">by the European Union in 2009, recognizing its cultural significance and traditional preparation methods. Today, Neapolitan pizza continues to be</p>
                   <p className="text-gray-700 leading-relaxed text-center"> celebrated worldwide for its authentic flavors and artisanal craftsmanship.</p>
                <br />
                <br />

                <section
      className="py-16 px-6 md:px-10 bg-[#fffaf7]"
      id="testimonials"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-[#1b120e] text-3xl font-bold leading-tight tracking-tight mb-12 text-center">
          Voices of Our Pizzeria Pros
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="flex flex-col gap-4 bg-white p-6 rounded-xl shadow-lg border border-[#f3ebe7]">
            <div className="flex items-center gap-3">
              <img
                alt="Sophia Rossi"
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12 border-2 border-[#ce5316]"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDycEPwEZgDLc_wp-49cdUNZnnI_ITzOgU5yCFyR0CX_RigMJiJaQKXrc7ed5wJEbhX4lcGMWEXzeDpOkpSHEUFkT7P1p759hEN0cY84xtCSSBqMx-DMk-WD3H14ftD0uOtbygob9dVnBJD5OYTuabj3MHQVyuigO1QtsZBvAc50jnnj4Crd8vDK8LEeVIPTF6MfedOeN1juO6dscK6cWjB6i6vlvK_zqzJyMCo0IbW-ZSqW0H3qbQCYmH_PlFPF7oIFjHRnoYhSWY"
              />
              <div className="flex-1">
                <p className="text-[#1b120e] text-lg font-semibold leading-normal">
                  Sophia Rossi
                </p>
                <p className="text-[#97674e] text-sm font-normal leading-normal">
                  Class of 2023
                </p>
              </div>
            </div>

            <div className="flex gap-0.5 text-[#ce5316]">
              <span className="material-icons">star</span>
              <span className="material-icons">star</span>
              <span className="material-icons">star</span>
              <span className="material-icons">star</span>
              <span className="material-icons">star</span>
            </div>

            <p className="text-[#4e3f37] text-base font-normal leading-relaxed">
              "This class was an absolute dream! Chef Luca's passion is contagious.
              The pizza we made was the best I've ever tasted."
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col gap-4 bg-white p-6 rounded-xl shadow-lg border border-[#f3ebe7]">
            <div className="flex items-center gap-3">
              <img
                alt="Marco Bianchi"
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12 border-2 border-[#ce5316]"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8mr3aHgKXCSamC__sB0mZF58PEPa36iQb4td7INmCEn7e0fSI7PwXw0iHRLHPTiTtNGTsU4kWTeEqDDJKzp8ZyPhTRKPIPbuRRGZhxjsUPG3DnV88GGyzix5cnaZ0vwTHeOqGr63fL18YvcTpqC01lrJhSHFz_SvY7M1vLqlFZ1u_fb_VAMU8fUeCt3dezQe6WmldmiqrlFvBtDD3AFel2Dt91v1Y_pxpdbwB3KqM92v9iAysX8Tgn66_hZbfDvA1pDs62cLHI3I"
              />
              <div className="flex-1">
                <p className="text-[#1b120e] text-lg font-semibold leading-normal">
                  Marco Bianchi
                </p>
                <p className="text-[#97674e] text-sm font-normal leading-normal">
                  Class of 2023
                </p>
              </div>
            </div>

            <div className="flex gap-0.5 text-[#ce5316]">
              <span className="material-icons">
                <VscLightbulbSparkle
              size={20}
              className="" />
            </span>
              <span className="material-icons"><VscLightbulbSparkle
              size={20}
              className="" /></span>
              <span className="material-icons"><VscLightbulbSparkle
              size={20}
              className="" /></span>
              <span className="material-icons"><VscLightbulbSparkle
              size={20}
              className="" /></span>
             
            </div>

            <p className="text-[#4e3f37] text-base font-normal leading-relaxed">
              "Took my skills to a whole new level. The techniques were exceptional,
              and the atmosphere was incredibly welcoming. Highly recommend!"
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col gap-4 bg-white p-6 rounded-xl shadow-lg border border-[#f3ebe7]">
            <div className="flex items-center gap-3">
              <img
                alt="Isabella Conti"
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12 border-2 border-[#ce5316]"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOyawHrDM6dsg1S-ORlgIOPcy5DCpp3G1gm3nmMDZ9f2HJtKs6mSqFEIvhgdWvn_l3FR5gs47WDyc616TcHgQ77TBn-hDMPWhhCQ3rmavMipIw3Leat_KHv1rTDr9cqH479p2mKZLxb_pajI6qzXv6acY4g7ia7FD9VTjoSeJeUshdtOL41uKcqsKasXbqlF4Q5RTmVdGUBu8_6jEpYXOQpOScMwIVGnbMbgz3DKCBvw9uuBPcfpTadbTWrYVGaAYmiKzqQjNTipI"
              />
              <div className="flex-1">
                <p className="text-[#1b120e] text-lg font-semibold leading-normal">
                  Isabella Conti
                </p>
                <p className="text-[#97674e] text-sm font-normal leading-normal">
                  Class of 2023
                </p>
              </div>
            </div>

            <div className="flex gap-0.5 text-[#ce5316]">
              <span className="material-icons">
                <VscLightbulbSparkle
              size={20}
              className="" />
            </span>
              <span className="material-icons"><VscLightbulbSparkle
              size={20}
              className="" /></span>
              <span className="material-icons"><VscLightbulbSparkle
              size={20}
              className="" /></span>
              <span className="material-icons"><VscLightbulbSparkle
              size={20}
              className="" /></span>
            </div>

            <p className="text-[#4e3f37] text-base font-normal leading-relaxed">
              "The highlight of my trip to Naples. Chef Luca is a fantastic teacher.
              Left with confidence to recreate authentic Neapolitan pizza."
            </p>
          </div>
        </div>
      </div>
    </section>

      </main>

      {/* Footer */}
      <footer
      className="bg-[#1b120e] text-[#fdf7f4] py-12 px-6 md:px-10"
      id="contact"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Column 1 */}
          <div>
            <h3 className="text-xl font-bold mb-3">Napoli Pizza Elite</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Experience the authentic taste of Naples. <br />
              Learn from the best, once a year.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-xl font-bold mb-3">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#about"
                  className="hover:text-[#ce5316] transition-colors text-gray-300"
                >
                  About the Class
                </a>
              </li>
              <li>
                <a
                  href="#details"
                  className="hover:text-[#ce5316] transition-colors text-gray-300"
                >
                  What You'll Learn
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="hover:text-[#ce5316] transition-colors text-gray-300"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-[#ce5316] transition-colors text-gray-300"
                >
                  Book Your Spot
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-xl font-bold mb-3">Connect With Us</h3>

            <div className="flex justify-center md:justify-start gap-4 mb-3">
              <a
                href="#"
                className="text-gray-300 hover:text-[#ce5316] transition-colors"
              >
                <svg
                  className="inline-block"
                  fill="currentColor"
                  height="28"
                  width="28"
                  viewBox="0 0 256 256"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z" />
                </svg>
              </a>

              <a
                href="#"
                className="text-gray-300 hover:text-[#ce5316] transition-colors"
              >
                <svg
                  className="inline-block"
                  fill="currentColor"
                  height="28"
                  width="28"
                  viewBox="0 0 256 256"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,191.63V152h24a8,8,0,0,0,0-16H136V112a16,16,0,0,1,16-16h16a8,8,0,0,0,0-16H152a32,32,0,0,0-32,32v24H96a8,8,0,0,0,0,16h24v63.63a88,88,0,1,1,16,0Z" />
                </svg>
              </a>

              <a
                href="#"
                className="text-gray-300 hover:text-[#ce5316] transition-colors"
              >
                <span className="material-icons text-3xl">email</span>
              </a>
            </div>

            <p className="text-sm text-gray-400">
              info@napolipizzaelite.it
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Napoli Pizza Elite. All rights reserved.{" "}
            <a href="#" className="hover:text-[#ce5316] transition-colors">
              Privacy Policy
            </a>{" "}
            |{" "}
            <a href="#" className="hover:text-[#ce5316] transition-colors">
              Terms of Service
            </a>
          </p>
        </div>
      </div>
    </footer>

    </div>
  );
}
