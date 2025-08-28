"use client"
import { SiteThemeProvider } from '@/components/sections/ThemeProvider';
import SimpleHero from '@/components/sections/layouts/hero/SimpleHero';
import MinimalAbout from '@/components/sections/layouts/about/MinimalAbout';
import SimpleKPIBento from '@/components/bento/SimpleKPIBento';
import SimpleStepsBento from '@/components/bento/SimpleStepsBento';
import ContactForm from '@/components/sections/layouts/contact/ContactForm';
import FooterLogoComponent from '@/components/sections/layouts/footer/FooterLogoComponent';

const App = () => {
  return (
    <SiteThemeProvider theme={{ styleVariant: 'funAndTrendy', colorTemplate: 1, textAnimation: 'slide' }}>
      <section id="hero" className="bg-gradient-to-br from-indigo-50 to-white py-20">
        <SimpleHero title="Welcome to Our Business" description="Your trusted partner for great services." primaryButtonText="Get Started" secondaryButtonText="Learn More" />
      </section>
      <section id="about" className="bg-white py-20">
        <MinimalAbout description="We provide the best solutions to help you thrive in your business." />
      </section>
      <section id="services" className="bg-gray-100 py-20">
        <SimpleKPIBento items={[{ value: 'Fast Service', description: 'Quick turnaround time and efficiency.' }, { value: 'Quality Support', description: 'Reliable support when you need it.' }, { value: 'Affordable Prices', description: 'Competitive pricing for all our services.' }]} className="gap-4" />
      </section>
      <section id="testimonials" className="bg-gray-50 py-20">
        <SimpleStepsBento items={[{ title: 'John Doe', description: 'Incredible service and support!' }, { title: 'Jane Smith', description: 'Highly recommend for anyone looking for quality!' }]} className="gap-4" />
      </section>
      <section id="contact" className="bg-white py-20">
        <ContactForm />
      </section>
      <footer className="bg-gray-50 py-10">
        <FooterLogoComponent logoSrc="/images/logo.svg" logoAlt="Company Logo" logoText="© 2023 Our Business" className="flex justify-center items-center" svgClassName="h-8" />
      </footer>
    </SiteThemeProvider>
  );
};

export default App;