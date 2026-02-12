import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Calendar, TrendingUp, Star, IndianRupee } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Trek } from '@/data/treks';

interface TrekCardProps {
  trek: Trek;
  index?: number;
}

const TrekCard = ({ trek, index = 0 }: TrekCardProps) => {
  const difficultyColor = {
    Easy: 'bg-green-500/10 text-green-600 border-green-500/20',
    Moderate: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
    Hard: 'bg-red-500/10 text-red-600 border-red-500/20',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/treks/${trek.id}`}>
        <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 h-full">
          <div className="relative overflow-hidden aspect-[4/3]">
            <img
              src={trek.image}
              alt={trek.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute top-4 right-4">
              <Badge className={difficultyColor[trek.difficulty]}>
                {trek.difficulty}
              </Badge>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          <CardContent className="p-5">
            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
              {trek.name}
            </h3>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span>{trek.location}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <Calendar className="h-4 w-4 flex-shrink-0" />
                <span>{trek.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground text-sm">
                <TrendingUp className="h-4 w-4 flex-shrink-0" />
                <span>Max Altitude: {trek.maxAltitude}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{trek.rating}</span>
                <span className="text-muted-foreground text-sm">({trek.reviews})</span>
              </div>
              <div className="flex items-center gap-1 text-xl font-bold text-primary">
                <IndianRupee className="h-5 w-5" />
                <span>{trek.price.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
};

export default TrekCard;
