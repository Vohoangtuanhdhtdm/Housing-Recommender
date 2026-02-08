import { Bed, Bath, Square, MapPin, Sparkles } from "lucide-react";
import { Property, formatPrice, formatSize } from "@/data/mockProperties";
import { Button } from "@/components/ui/button";

interface PropertyCardProps {
  property: Property;
  onViewSimilar: (id: number) => void;
  isLoading?: boolean;
}

const PropertyCard = ({
  property,
  onViewSimilar,
  isLoading,
}: PropertyCardProps) => {
  return (
    <div className="glass-card card-hover group">
      {/* Image placeholder with gradient */}
      <div className="relative h-48 overflow-hidden rounded-t-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-secondary" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
            <MapPin className="w-10 h-10 text-primary/40" />
          </div>
        </div>
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-5 space-y-4">
        {/* Location */}
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-primary" />
          <h3 className="font-display font-semibold text-foreground">
            {property.city}, {property.state}
          </h3>
        </div>

        {/* Price */}
        <div className="text-2xl font-bold gradient-text font-display">
          {formatPrice(property.price)}
        </div>

        {/* Features */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Bed className="w-4 h-4 text-primary/70" />
            <span>{property.beds} beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-4 h-4 text-primary/70" />
            <span>{property.baths} baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Square className="w-4 h-4 text-primary/70" />
            <span>{formatSize(property.houseSize)} sqft</span>
          </div>
        </div>

        {/* Action Button */}
        <Button
          onClick={() => onViewSimilar(property.id)}
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-medium gap-2 transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
        >
          <Sparkles className="w-4 h-4" />
          Xem bất động sản
        </Button>
      </div>
    </div>
  );
};

export default PropertyCard;
