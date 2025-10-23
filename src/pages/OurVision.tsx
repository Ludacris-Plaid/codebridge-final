import { Heart, Home, Users, TrendingUp } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const OurVision = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
                Our Vision
              </h1>
              <p className="text-xl text-muted-foreground">
                Building bridges to affordable housing in Edmonton
              </p>
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="prose prose-lg max-w-none">
                <p className="text-lg leading-relaxed mb-6">
                  Homebridge of Edmonton is a brand new government-subsidized initiative created to address the growing housing crisis in our city, particularly for low-income residents and newcomers to Canada. We firmly believe that everyone deserves a warm, safe place to call their own—a fundamental right that should never be out of reach due to economic circumstances.
                </p>
                <p className="text-lg leading-relaxed">
                  In today's challenging economic climate, we've witnessed how rising costs, stagnant wages, and increasing poverty have pushed quality housing beyond the reach of many hardworking individuals and families. The housing crisis affects not just those experiencing homelessness, but countless working families struggling to make ends meet, newcomers seeking to establish themselves in their new home, and vulnerable individuals facing the impossible choice between rent and basic necessities. At Homebridge, we approach this crisis not with statistics, but with compassion and action. Our initiative provides government-subsidized rentals at rates significantly below market value—because we understand that affordable, stable housing isn't just about having a roof overhead; it's the foundation upon which people build their futures, raise their families, and contribute to our community's strength and diversity.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Grid */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
            
            <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
              <div className="bg-card p-8 rounded-lg shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Heart className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Compassion First</h3>
                    <p className="text-muted-foreground">
                      We understand the challenges our residents face and approach every interaction with empathy and understanding.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-card p-8 rounded-lg shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-accent/10 rounded-full">
                    <Home className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Quality Housing</h3>
                    <p className="text-muted-foreground">
                      Affordable doesn't mean substandard. We maintain high-quality, safe, and comfortable living spaces for all our residents.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-card p-8 rounded-lg shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-secondary/10 rounded-full">
                    <Users className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Community Support</h3>
                    <p className="text-muted-foreground">
                      We foster a supportive community where residents help each other and have access to resources for success.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-card p-8 rounded-lg shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <TrendingUp className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Empowering Growth</h3>
                    <p className="text-muted-foreground">
                      We provide not just housing, but a foundation for personal growth, family stability, and community contribution.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Statement */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Making a Difference</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Through government subsidies and community partnerships, we offer rents up to 33% below market rates, making quality housing accessible to those who need it most. Our initiative specifically welcomes newcomers to Canada, helping them establish roots in their new home with dignity and security.
              </p>
              <p className="text-lg text-muted-foreground">
                Together, we're not just providing apartments—we're building futures, strengthening families, and creating a more inclusive Edmonton where everyone has the opportunity to thrive.
              </p>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default OurVision;
