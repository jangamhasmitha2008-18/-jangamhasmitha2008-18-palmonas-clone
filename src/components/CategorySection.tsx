import { Button } from "@/components/ui/button";
import necklacesImage from "@/assets/necklaces-collection.jpg";
import braceletsImage from "@/assets/bracelets-collection.jpg";
import earringsImage from "@/assets/earrings-collection.jpg";
import ringsImage from "@/assets/rings-collection.jpg";

const categories = [
  {
    name: "Necklaces",
    image: necklacesImage,
    href: "#necklaces",
    description: "Elegant chains and pendants"
  },
  {
    name: "Bracelets", 
    image: braceletsImage,
    href: "#bracelets",
    description: "Delicate wrist accessories"
  },
  {
    name: "Earrings",
    image: earringsImage,
    href: "#earrings", 
    description: "Stunning ear jewelry"
  },
  {
    name: "Rings",
    image: ringsImage,
    href: "#rings",
    description: "Beautiful finger adornments"
  }
];

const CategorySection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-wide">
            EVERYDAY DEMIFINE JEWELLERY
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our curated collections of timeless pieces, each crafted with precision and passion.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <div
              key={category.name}
              className="group relative overflow-hidden rounded-lg shadow-elegant hover:shadow-luxury transition-luxury"
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-luxury"
                />
              </div>
              
              {/* Overlay Content */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{category.name}</h3>
                <p className="text-white/90 text-sm mb-4">{category.description}</p>
                <Button 
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary w-fit transition-luxury"
                >
                  Shop Now
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Button 
            size="lg"
            className="bg-gold hover:bg-gold-dark text-primary px-12 py-4 text-lg font-medium transition-luxury shadow-luxury"
          >
            View All Collections
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;