import { Header, Hero, WhyChooseUs, ImageGallery, AboutUs, Projects, Clients, Contact, Newsletter, Footer } from '../../components/landing';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20 relative">
        {/* Background wrapper that starts after header */}
        <div 
          className="fixed top-20 left-0 right-0 bottom-0 z-0"
          style={{
            backgroundImage: `url('/(Images)/young-couple-examining-blueprints-with-real-estate-agent-while-buying-new-home 1.svg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
        <div className="relative z-10">
          <Hero />
          <WhyChooseUs />
          <ImageGallery />
          <AboutUs />
          <Projects />
          <Clients />
          <Contact />
          <Newsletter />
          <Footer />
        </div>
      </main>
    </div>
  );
};

export default HomePage;
