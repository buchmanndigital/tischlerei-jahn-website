import Image from "next/image";
import { Phone, Mail, MapPin, Clock, Award, Users, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fdf8f6]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#e8d5cc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-xl font-bold text-[#6d4535]">Tischlerei Jahn</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-[#8b5a42] hover:text-[#6d4535] transition-colors">Über uns</a>
              <a href="#services" className="text-[#8b5a42] hover:text-[#6d4535] transition-colors">Leistungen</a>
              <a href="#gallery" className="text-[#8b5a42] hover:text-[#6d4535] transition-colors">Galerie</a>
              <a href="#contact" className="text-[#8b5a42] hover:text-[#6d4535] transition-colors">Kontakt</a>
            </div>
            <a
              href="#contact"
              className="bg-[#8b5a42] text-white px-4 py-2 rounded-lg hover:bg-[#6d4535] transition-colors text-sm font-medium"
            >
              Beratung anfragen
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-16 min-h-screen flex items-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/2026-02-23-hero-craftsman.png"
            alt="Tischlerei Jahn - Handwerk mit Tradition"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#3d2b24]/90 via-[#3d2b24]/70 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-white/90 text-sm mb-6">
              <Award className="w-4 h-4" />
              <span>Seit 1932 - Familientradition in 5. Generation</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Holz mit
              <span className="block text-[#d4b5a6]">Seele</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Maßgefertigte Möbel und Fenster aus Meisterhand. Wir verbinden traditionelles 
              Handwerk mit zeitlosem Design - für Generationen gemacht.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex justify-center items-center bg-[#a67256] text-white px-8 py-4 rounded-lg hover:bg-[#8b5a42] transition-all font-medium text-lg"
              >
                Kostenlose Beratung
              </a>
              <a
                href="#services"
                className="inline-flex justify-center items-center bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/20 transition-all font-medium text-lg border border-white/30"
              >
                Unsere Leistungen
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 p-6 bg-[#fdf8f6] rounded-xl">
              <div className="w-12 h-12 bg-[#8b5a42]/10 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-[#8b5a42]" />
              </div>
              <div>
                <div className="text-2xl font-bold text-[#6d4535]">90+</div>
                <div className="text-[#8b5a42]">Jahre Erfahrung</div>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 bg-[#fdf8f6] rounded-xl">
              <div className="w-12 h-12 bg-[#8b5a42]/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-[#8b5a42]" />
              </div>
              <div>
                <div className="text-2xl font-bold text-[#6d4535]">5.</div>
                <div className="text-[#8b5a42]">Generation</div>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 bg-[#fdf8f6] rounded-xl">
              <div className="w-12 h-12 bg-[#8b5a42]/10 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-[#8b5a42]" />
              </div>
              <div>
                <div className="text-2xl font-bold text-[#6d4535]">100%</div>
                <div className="text-[#8b5a42]">Handarbeit</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-[#fdf8f6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#a67256] font-medium">Unsere Geschichte</span>
              <h2 className="text-4xl font-bold text-[#6d4535] mt-2 mb-6">
                Handwerk, das Generationen überdauert
              </h2>
              <div className="space-y-4 text-[#52382d] leading-relaxed">
                <p>
                  Seit 1932 steht der Name Jahn für erstklassiges Handwerk in Niedersachsen. 
                  Was als kleine Werkstatt begann, hat sich über fünf Generationen zu einem 
                  renommierten Meisterbetrieb entwickelt.
                </p>
                <p>
                  Unsere Stärke liegt in der Verbindung von traditioneller Technik und 
                  modernem Design. Jeder Schreiner in unserem Team ist Spezialist auf 
                  seinem Gebiet - von der Möbeltischlerei bis zum Denkmalschutz.
                </p>
                <p>
                  Wir arbeiten ausschließlich mit nachhaltigem Holz aus regionaler Forstwirtschaft 
                  und verarbeiten jedes Stück mit dem Respekt, das diesem wunderbaren 
                  Material gebührt.
                </p>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <div className="w-16 h-16 bg-[#8b5a42] rounded-full flex items-center justify-center text-white font-bold text-xl">
                  J
                </div>
                <div>
                  <div className="font-bold text-[#6d4535]">Familie Jahn</div>
                  <div className="text-[#8b5a42]">Inhaber seit 1932</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/2026-02-23-restoration.png"
                  alt="Restaurierung antiker Möbel"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl">
                <div className="text-3xl font-bold text-[#8b5a42]">90+</div>
                <div className="text-[#6d4535]">Jahre Erfahrung</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#a67256] font-medium">Unsere Leistungen</span>
            <h2 className="text-4xl font-bold text-[#6d4535] mt-2 mb-4">
              Alles aus einer Hand
            </h2>
            <p className="text-[#8b5a42]">
              Vom ersten Entwurf bis zur finalen Montage - wir begleiten Sie durch 
              Ihr gesamtes Projekt mit Kompetenz und Leidenschaft.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Bautischlerei",
                description: "Fenster, Türen und Treppen nach Maß. Passgenau und wärmeisolierend.",
                icon: "🏠"
              },
              {
                title: "Möbeltischlerei",
                description: "Maßgefertigte Möbel, die perfekt zu Ihrem Raum und Stil passen.",
                icon: "🪑"
              },
              {
                title: "Restaurierung",
                description: "Antike Möbel mit Respekt für Geschichte und Handwerkskunst.",
                icon: "✨"
              },
              {
                title: "Denkmalschutz",
                description: "Fenster und Türen nach Vorgaben für historische Gebäude.",
                icon: "🏛️"
              },
              {
                title: "Küchenbau",
                description: "Traumküchen in Holz - funktional und zeitlos schön.",
                icon: "🍳"
              },
              {
                title: "Innenausbau",
                description: "Wand- und Deckenverkleidungen, Böden und Einbauschränke.",
                icon: "🔨"
              }
            ].map((service, index) => (
              <div
                key={index}
                className="p-8 bg-[#fdf8f6] rounded-2xl hover:shadow-xl transition-shadow group"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-[#6d4535] mb-2 group-hover:text-[#8b5a42] transition-colors">
                  {service.title}
                </h3>
                <p className="text-[#8b5a42] leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-[#fdf8f6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#a67256] font-medium">Referenzen</span>
            <h2 className="text-4xl font-bold text-[#6d4535] mt-2 mb-4">
              Unsere Arbeit spricht für sich
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/2026-02-23-hero-craftsman.png"
                alt="Handwerker bei der Arbeit"
                width={800}
                height={600}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/2026-02-23-restoration.png"
                alt="Restaurierung antiker Möbel"
                width={800}
                height={600}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg md:col-span-2">
              <Image
                src="/2026-02-23-windows-doors.png"
                alt="Maßgefertigte Fenster und Türen"
                width={1200}
                height={600}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#8b5a42]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Lassen Sie uns Ihr Projekt besprechen
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Jeder Raum ist einzigartig - genau wie unsere Lösungen. 
            Vereinbaren Sie eine kostenlose Beratung vor Ort.
          </p>
          <a
            href="#contact"
            className="inline-flex justify-center items-center bg-white text-[#8b5a42] px-8 py-4 rounded-lg hover:bg-[#f5ebe6] transition-all font-medium text-lg"
          >
            Termin vereinbaren
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <span className="text-[#a67256] font-medium">Kontakt</span>
              <h2 className="text-4xl font-bold text-[#6d4535] mt-2 mb-6">
                Sprechen Sie uns an
              </h2>
              <p className="text-[#8b5a42] mb-8">
                Ob Telefon, E-Mail oder vor Ort in unserer Werkstatt - wir freuen uns 
                auf Ihre Anfrage und beraten Sie gerne zu Ihrem Projekt.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#f5ebe6] rounded-lg flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#8b5a42]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#6d4535]">Telefon</div>
                    <div className="text-[#8b5a42]">+49 (0) 123 456789</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#f5ebe6] rounded-lg flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#8b5a42]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#6d4535]">E-Mail</div>
                    <div className="text-[#8b5a42]">info@tischlerei-jahn.de</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#f5ebe6] rounded-lg flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#8b5a42]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#6d4535]">Adresse</div>
                    <div className="text-[#8b5a42]">Musterstraße 123<br />12345 Niedersachsen</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#f5ebe6] rounded-lg flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#8b5a42]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#6d4535]">Öffnungszeiten</div>
                    <div className="text-[#8b5a42]">Mo-Fr: 8:00 - 17:00 Uhr<br />Sa: Nach Vereinbarung</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#fdf8f6] p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-[#6d4535] mb-6">
                Kostenlose Beratung anfragen
              </h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#6d4535] mb-1">Vorname</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg border border-[#e8d5cc] focus:outline-none focus:ring-2 focus:ring-[#8b5a42] bg-white"
                      placeholder="Max"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#6d4535] mb-1">Nachname</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg border border-[#e8d5cc] focus:outline-none focus:ring-2 focus:ring-[#8b5a42] bg-white"
                      placeholder="Mustermann"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#6d4535] mb-1">E-Mail</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg border border-[#e8d5cc] focus:outline-none focus:ring-2 focus:ring-[#8b5a42] bg-white"
                    placeholder="max@beispiel.de"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#6d4535] mb-1">Telefon</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-lg border border-[#e8d5cc] focus:outline-none focus:ring-2 focus:ring-[#8b5a42] bg-white"
                    placeholder="+49 (0) 123 456789"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#6d4535] mb-1">Projektbeschreibung</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-[#e8d5cc] focus:outline-none focus:ring-2 focus:ring-[#8b5a42] bg-white resize-none"
                    placeholder="Beschreiben Sie Ihr Projekt..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#8b5a42] text-white py-4 rounded-lg hover:bg-[#6d4535] transition-colors font-medium text-lg"
                >
                  Anfrage senden
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#3d2b24] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Tischlerei Jahn</h3>
              <p className="text-white/70">
                Handwerk mit Tradition seit 1932.<br />
                Maßgefertigte Lösungen aus Holz.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Leistungen</h3>
              <ul className="space-y-2 text-white/70">
                <li>Bautischlerei</li>
                <li>Möbeltischlerei</li>
                <li>Restaurierung</li>
                <li>Denkmalschutz</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Kontakt</h3>
              <ul className="space-y-2 text-white/70">
                <li>Musterstraße 123</li>
                <li>12345 Niedersachsen</li>
                <li>+49 (0) 123 456789</li>
                <li>info@tischlerei-jahn.de</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-white/50 text-sm">
            <p>&copy; 2024 Tischlerei Jahn. Alle Rechte vorbehalten.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
