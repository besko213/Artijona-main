import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Button } from './components/Button';
import { ServiceCard } from './components/ServiceCard';
import { StatCard } from './components/StatCard';
import { ProjectCard } from './components/ProjectCard';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Building2, Users, Package, Briefcase, Award, Shield, Sparkles, Phone, Mail, MapPin, Facebook, Linkedin, Instagram } from 'lucide-react';
import logoImage from '/src/assets/eb5c147c1ac9b78d080da582eb896ae16cd1e1aa.png';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  useEffect(() => {
    // Set page title
    document.title = 'ARTIJONA';
    
    // Set favicon using SVG
    const favicon = document.querySelector("link[rel*='icon']") as HTMLLinkElement || document.createElement('link');
    favicon.type = 'image/svg+xml';
    favicon.rel = 'icon';
    // Create a simple SVG favicon with the letter 'A'
    const svg = `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%233C78D5'/><text x='50' y='70' font-size='60' font-family='Arial' font-weight='bold' text-anchor='middle' fill='white'>A</text></svg>`;
    favicon.href = svg;
    if (!document.querySelector("link[rel*='icon']")) {
      document.head.appendChild(favicon);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create mailto link with form data
    const subject = encodeURIComponent('Контакт од веб-страница');
    const body = encodeURIComponent(
      `Име: ${formData.name}\n` +
      `Е-пошта: ${formData.email}\n` +
      `Телефон: ${formData.phone}\n\n` +
      `Порака:\n${formData.message}`
    );
    
    window.location.href = `mailto:info@artijona.com?subject=${subject}&body=${body}`;
    
    alert('Ви благодариме за вашата порака. Наскоро ќе ве контактираме.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0">
          <ImageWithFallback 
            src="https://i.imgur.com/uDLvQV7.jpeg"
            alt="Modern architecture"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/80 to-[#1A1A1A]/40" />
        </div>
        
        <div className="relative z-10 max-w-[1440px] mx-auto px-12 text-white">
          <h1 className="text-7xl font-bold mb-6 tracking-tight leading-tight">
            Градење со визија и доверба
          </h1>
          <p className="text-2xl mb-8 text-white/90 max-w-2xl leading-relaxed">
            Повеќе од 30+ години искуство на македонскиот пазар
          </p>
          <div className="flex gap-4">
            <Button onClick={() => scrollToSection('contact')}>Контактирајте нѐ</Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h2 className="text-5xl font-bold text-[#1A1A1A] mb-6">За нас</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Градежна компанија и стовариште за градежни материјали со повеќе од 30 години искуство. 
                Специјализирани сме за изградба на станбени и деловни објекти, како и за развој на станбени комплекси.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Со професионален пристап, сигурна реализација и квалитетни материјали, создаваме модерни 
                простори за живеење и долгорочна вредност за нашите партнери и инвеститори.
              </p>
            </div>
            <div className="bg-[#F8F9FA] p-12 border-l-4 border-[#3C78D5]">
              <div className="text-6xl mb-4">"</div>
              <p className="text-2xl text-[#1A1A1A] mb-6 italic leading-relaxed">
                Секој проект го градиме како да е за нашето семејство – со квалитет, чесност и внимание на секој детал.
              </p>
              <p className="text-gray-600 font-medium">— Основач и управител, м-р Изет Јусуфи</p>
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-gray-200 pt-12">
            <StatCard value="30" suffix="+" label="Години искуство" />
            <StatCard value="100" suffix="+" label="Реализирани проекти" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-[#F8F9FA]">
        <div className="max-w-[1440px] mx-auto px-12">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-[#1A1A1A] mb-4">Наши услуги</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Комплетни градежни и развојни решенија прилагодени на вашите потреби
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ServiceCard 
              icon={<Building2 size={48} />}
              title="Изградба на станбени објекти"
              description="Изградба на куќи, станбени згради и модерни станбени комплекси со квалитетна изведба и почитување на градежните стандарди."
            />
            <ServiceCard 
              icon={<Briefcase size={48} />}
              title="Изградба на деловни објекти"
              description="Изградба на деловни згради, магацини и индустриски објекти со квалитетна и професионална изведба."
            />
            <ServiceCard 
              icon={<Users size={48} />}
              title="Развој на станбени комплекси"
              description="Планирање и реализација на модерни станбени комплекси во соработка со инвеститори."
            />
            <ServiceCard 
              icon={<Package size={48} />}
              title="Продажба на градежни материјали"
              description="Широк избор на квалитетни градежни материјали за професионалци и приватни клиенти."
            />
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-12">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-[#1A1A1A] mb-4">Наши вредности</h2>
            <p className="text-gray-600 text-lg">
              Принципите што ги водат секој проект што го реализираме
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#3C78D5]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="text-[#3C78D5]" size={40} />
              </div>
              <h3 className="text-2xl font-bold text-[#1A1A1A] mb-4">Квалитетна изградба</h3>
              <p className="text-gray-600 leading-relaxed">
               Без компромис со квалитетот – секој материјал, секој детал, секоја одлука е извонредна.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-[#3C78D5]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="text-[#3C78D5]" size={40} />
              </div>
              <h3 className="text-2xl font-bold text-[#1A1A1A] mb-4">Доверливост</h3>
              <p className="text-gray-600 leading-relaxed">
                Навреме, во рамките на буџетот, секогаш. Нашите клиенти ни веруваат да го исполнуваме  
                точно она што го ветивме.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-[#3C78D5]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="text-[#3C78D5]" size={40} />
              </div>
              <h3 className="text-2xl font-bold text-[#1A1A1A] mb-4">Модерен дизајн</h3>
              <p className="text-gray-600 leading-relaxed">
                Ги прифаќаме иновациите и современите дизајнерски принципи за да создадеме простори 
                кои се убави и функционални.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="py-24 bg-[#F8F9FA]">
        <div className="max-w-[1440px] mx-auto px-12">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-[#1A1A1A] mb-4">Избрани проекти</h2>
            <p className="text-gray-600 text-lg">
              Дел од нашите успешно реализирани проекти
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ProjectCard 
              image="https://imgur.com/y0OMWOX.jpg"
              title="Станбен и деловен комплекс - ЈУРИ"
              location="Битола, Македонија"
              year=""
              
            />
            <ProjectCard 
              image="https://imgur.com/WGPNDYf.jpg"
              title="Станбен и деловен комплекс - Aurum Residence"
              location="Битола, Македонија"
              year=""
              
            />
            <ProjectCard 
              image="https://imgur.com/ZOCnPx9.jpg"
              title="Станбен и деловен комплекс - JONA"
              location="Битола, Македонија"
              year=""
              
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-[#F8F9FA]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-12">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-5xl font-bold text-[#1A1A1A] mb-4">Контактирајте нѐ</h2>
            <p className="text-gray-600 text-base sm:text-lg">
              Разговараме за вашиот следен проект
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div>
              <div className="mb-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#3C78D5] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1A1A1A] mb-1">Телефон</h3>
                    <p className="text-gray-600">+389 70 207 695</p>
                    <p className="text-gray-600">+389 71 710 464</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#3C78D5] rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1A1A1A] mb-1">Е-пошта</h3>
                    <p className="text-gray-600">info@artijona.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#3C78D5] rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1A1A1A] mb-1">Канцеларија/Стовариште</h3>
                    <p className="text-gray-600">Довлеџик</p>
                    <p className="text-gray-600">7000 Битола, Македонија</p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="w-full h-64 rounded overflow-hidden">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.4932814304007!2d21.297780176042018!3d41.03634067134676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13572504a85151dd%3A0xf6c46617ffffc4d5!2sARTIJONA!5e0!3m2!1sen!2smk!4v1773625896729!5m2!1sen!2smk"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Artijona Location"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-[#1A1A1A] mb-2">Целосно име</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 focus:border-[#3C78D5] focus:outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-[#1A1A1A] mb-2">Е-пошта</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 focus:border-[#3C78D5] focus:outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-[#1A1A1A] mb-2">Телефонски број</label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 focus:border-[#3C78D5] focus:outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-[#1A1A1A] mb-2">Порака</label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 focus:border-[#3C78D5] focus:outline-none transition-colors resize-none"
                    required
                  />
                </div>

                <Button type="submit" className="w-full">Испрати порака</Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white py-16">
        <div className="max-w-[1440px] mx-auto px-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Company Info */}
            <div className="md:col-span-2">
              {/* Text-based logo for footer */}
              <div className="mb-4">
                <div className="text-white font-bold text-2xl tracking-tight leading-none mb-1">ARTIJONA</div> 
                <div className="text-xs text-gray-500">Од 1992</div>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                Градежна компанија и стовариште за градежни материјали со повеќе од 30 години искуство 
                во Македонија. Создаваме модерни простори за живеење и долгорочна вредност.
              </p>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/profile.php?id=61586949940280" className="w-10 h-10 bg-white/10 hover:bg-[#3C78D5] rounded-full flex items-center justify-center transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 hover:bg-[#3C78D5] rounded-full flex items-center justify-center transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href="https://www.instagram.com/artijonamk/" className="w-10 h-10 bg-white/10 hover:bg-[#3C78D5] rounded-full flex items-center justify-center transition-colors">
                  <Instagram size={20} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold mb-4">Брзи линкови</h3>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-[#3C78D5] transition-colors">За нас</button></li>
                <li><button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-[#3C78D5] transition-colors">Услуги</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-[#3C78D5] transition-colors">Контакт</button></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-bold mb-4">Контакт</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Довлеџик</li>
                <li>7000 Битола, Македонија</li>
                <li className="pt-2">+389 70 207 695</li>
                <li>info@artijona.com</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 space-y-2">
            <p className="text-center text-gray-400 text-sm">
              © 2026 Artijona. Сите права задржани.
            </p>
            <p className="text-center text-gray-500 text-xs">
              Фотографии на оваа веб-страница се за илустрација. Artijona не поседува авторски права на сите прикажани објекти.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );

}
