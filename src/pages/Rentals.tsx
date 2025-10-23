import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Bed, Bath, MapPin, DollarSign } from "lucide-react";
import { rentals, Rental } from "@/data/rentals";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Rentals = () => {
  const [selectedRental, setSelectedRental] = useState<Rental | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openRentalDetails = (rental: Rental) => {
    setSelectedRental(rental);
    setCurrentImageIndex(0);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="py-12 bg-gradient-to-b from-primary/10 to-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
                Available Rentals
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Quality apartments at affordable prices in downtown Edmonton
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rentals.map((rental) => (
                <Card 
                  key={rental.id} 
                  className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => openRentalDetails(rental)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={rental.images[0]}
                      alt={rental.address}
                      className="w-full h-full object-cover transition-transform hover:scale-105"
                    />
                    {rental.available && (
                      <Badge className="absolute top-2 right-2 bg-accent">
                        Available Now
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <div className="mb-2 flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
                      <h3 className="font-semibold text-lg">{rental.address}</h3>
                    </div>
                    
                    <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Bed className="h-4 w-4" />
                        <span>{rental.bedrooms} Bed</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Bath className="h-4 w-4" />
                        <span>{rental.bathrooms} Bath</span>
                      </div>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <div className="flex items-center gap-1 text-2xl font-bold text-primary">
                        <DollarSign className="h-5 w-5" />
                        <span>{rental.rent}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">/month</span>
                      <span className="text-sm line-through text-muted-foreground ml-auto">
                        ${rental.marketRent}
                      </span>
                    </div>
                    
                    <Button className="w-full mt-4" variant="outline">
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Rental Details Modal */}
      <Dialog open={!!selectedRental} onOpenChange={() => setSelectedRental(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedRental && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">{selectedRental.address}</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Image Gallery */}
                <div className="space-y-2">
                  <img
                    src={selectedRental.images[currentImageIndex]}
                    alt={`${selectedRental.address} - Image ${currentImageIndex + 1}`}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <div className="flex gap-2">
                    {selectedRental.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`flex-1 h-16 rounded overflow-hidden border-2 transition-colors ${
                          currentImageIndex === idx ? "border-primary" : "border-transparent"
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Details */}
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <h3 className="font-semibold mb-2">Property Details</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Bedrooms:</span>
                        <span className="font-medium">{selectedRental.bedrooms}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Bathrooms:</span>
                        <span className="font-medium">{selectedRental.bathrooms}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Monthly Rent:</span>
                        <span className="font-medium text-primary">${selectedRental.rent}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Market Rate:</span>
                        <span className="line-through">${selectedRental.marketRent}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t">
                        <span className="text-muted-foreground">You Save:</span>
                        <span className="font-bold text-accent">
                          ${selectedRental.marketRent - selectedRental.rent}/month
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Amenities</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedRental.amenities.map((amenity, idx) => (
                        <Badge key={idx} variant="secondary">
                          {amenity}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Description</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedRental.description}
                  </p>
                </div>

                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={() => {
                    setSelectedRental(null);
                    window.location.href = "/apply";
                  }}
                >
                  Apply for This Unit
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
      
      <Footer />
    </div>
  );
};

export default Rentals;
