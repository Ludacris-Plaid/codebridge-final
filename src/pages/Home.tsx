import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home as HomeIcon, Heart, Shield, Users } from "lucide-react";
import heroBackground from "@/assets/hero-cityscape.jpg";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section 
          className="relative min-h-[700px] flex items-center justify-center overflow-hidden"
          style={{
            backgroundImage: `url(${heroBackground})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Strong dark overlay for better text visibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
          
          <div className="container mx-auto px-4 py-20 text-center relative z-10">
            {/* Text container with subtle background */}
            <div className="max-w-4xl mx-auto bg-black/30 backdrop-blur-sm rounded-2xl p-8 sm:p-12 border border-white/10">
              <h1 className="mb-6 text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl text-white" 
                  style={{ textShadow: '0 4px 20px rgba(0,0,0,0.9), 0 2px 10px rgba(0,0,0,0.8)' }}>
                Your Home, Your Future
              </h1>
              <p className="mx-auto mb-10 max-w-2xl text-xl sm:text-2xl font-medium text-white" 
                 style={{ textShadow: '0 2px 15px rgba(0,0,0,0.9), 0 1px 5px rgba(0,0,0,0.8)' }}>
                Affordable housing designed for low-income residents and newcomers to Canada. 
                Experience quality living at prices you can afford.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link to="/apply" className="w-full sm:w-auto">
                  <Button 
                    size="lg" 
                    variant="hero"
                    className="group px-10 py-7 text-xl font-bold shadow-2xl w-full h-full"
                  >
                    Apply Here
                    <svg 
                      className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-1" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gradient-to-b from-background to-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Why Choose Homebridge?
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                We're committed to providing safe, affordable housing with comprehensive support services
              </p>
            </div>
            
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col items-center text-center p-6 rounded-lg bg-card shadow-sm hover:shadow-md transition-shadow">
                <div className="mb-4 p-3 bg-primary/10 rounded-full">
                  <HomeIcon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Affordable Rent</h3>
                <p className="text-muted-foreground">
                  Rents up to 33% below market rate, designed to fit your budget
                </p>
              </div>
              
              <div className="flex flex-col items-center text-center p-6 rounded-lg bg-card shadow-sm hover:shadow-md transition-shadow">
                <div className="mb-4 p-3 bg-accent/10 rounded-full">
                  <Heart className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Supportive Community</h3>
                <p className="text-muted-foreground">
                  Access to settlement services, language programs, and community support
                </p>
              </div>
              
              <div className="flex flex-col items-center text-center p-6 rounded-lg bg-card shadow-sm hover:shadow-md transition-shadow">
                <div className="mb-4 p-3 bg-secondary/10 rounded-full">
                  <Shield className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Safe & Secure</h3>
                <p className="text-muted-foreground">
                  Well-maintained buildings with secure entry and on-site management
                </p>
              </div>
              
              <div className="flex flex-col items-center text-center p-6 rounded-lg bg-card shadow-sm hover:shadow-md transition-shadow">
                <div className="mb-4 p-3 bg-primary/10 rounded-full">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Newcomer Friendly</h3>
                <p className="text-muted-foreground">
                  Specialized support for those new to Canada, helping you settle with confidence
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Find Your Home?</h2>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Take the first step towards affordable, quality housing in Edmonton
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/rentals" className="w-full sm:w-auto">
                <Button size="lg" variant="secondary" className="px-10 py-7 text-xl font-bold bg-white text-primary hover:bg-white/90 w-full h-full">
                  Browse Rentals
                </Button>
              </Link>
              <Link to="/apply" className="w-full sm:w-auto">
                
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;
