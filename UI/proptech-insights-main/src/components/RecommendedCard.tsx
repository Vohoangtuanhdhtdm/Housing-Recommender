import { Bed, Bath, Square, MapPin } from "lucide-react";
import { RecommendedProperty, formatPrice, formatSize } from "@/data/mockProperties";
import SimilarityScore from "./SimilarityScore";

interface RecommendedCardProps {
  property: RecommendedProperty;
  index: number;
}

const RecommendedCard = ({ property, index }: RecommendedCardProps) => {
  return (
    <div 
      className="glass-card p-4 fade-in"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex gap-4">
        {/* Rank badge */}
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-effect">
            <span className="text-lg font-bold text-primary-foreground font-display">
              #{index + 1}
            </span>
          </div>
        </div>

        {/* Property info */}
        <div className="flex-1 space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <h4 className="font-display font-semibold text-foreground text-sm">
                  {property.city}, {property.state}
                </h4>
              </div>
              <div className="text-lg font-bold gradient-text font-display">
                {formatPrice(property.price)}
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Bed className="w-3.5 h-3.5 text-primary/70" />
              <span>{property.beds}</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="w-3.5 h-3.5 text-primary/70" />
              <span>{property.baths}</span>
            </div>
            <div className="flex items-center gap-1">
              <Square className="w-3.5 h-3.5 text-primary/70" />
              <span>{formatSize(property.houseSize)} sqft</span>
            </div>
          </div>

          {/* Similarity Score */}
          <SimilarityScore score={property.similarityScore} />
        </div>
      </div>
    </div>
  );
};

export default RecommendedCard;
