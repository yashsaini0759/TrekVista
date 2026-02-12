import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Calendar, TrendingUp, Users, Star, Check, X, IndianRupee, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import FAQAccordion from '@/components/FAQAccordion';
import { treks } from '@/data/treks';

const TrekDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const trek = treks.find((t) => t.id === id);

  if (!trek) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Trek Not Found</h1>
          <Button asChild>
            <Link to="/treks">Back to Treks</Link>
          </Button>
        </div>
      </div>
    );
  }

  const difficultyColor = {
    Easy: 'bg-green-500/10 text-green-600 border-green-500/20',
    Moderate: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20',
    Hard: 'bg-red-500/10 text-red-600 border-red-500/20',
  };

  return (
    <div className="min-h-screen">
      {/* Hero Image */}
      <div className="relative h-[60vh] overflow-hidden">
        <img
          src={trek.image}
          alt={trek.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute top-24 left-4 md:left-8"
        >
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate(-1)}
            className="bg-white/90 backdrop-blur hover:bg-white"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </motion.div>

        {/* Trek Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className={`${difficultyColor[trek.difficulty]} mb-4`}>
                {trek.difficulty}
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                {trek.name}
              </h1>
              <div className="flex flex-wrap gap-6 text-white/90">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  <span>{trek.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span>{trek.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>{trek.maxAltitude}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span>{trek.rating} ({trek.reviews} reviews)</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Overview */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold mb-4">Overview</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {trek.description}
              </p>
            </motion.section>

            {/* Highlights */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h2 className="text-3xl font-bold mb-6">Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {trek.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <p className="text-foreground">{highlight}</p>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Itinerary */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold mb-6">Itinerary</h2>
              <div className="space-y-6">
                {trek.itinerary.map((day, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-teal text-white flex items-center justify-center font-bold">
                        {day.day}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{day.title}</h3>
                      <p className="text-muted-foreground">{day.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Included/Excluded */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h2 className="text-3xl font-bold mb-6">What's Included/Excluded</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4 text-green-600 flex items-center gap-2">
                      <Check className="h-5 w-5" />
                      Included
                    </h3>
                    <ul className="space-y-2">
                      {trek.included.map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-muted-foreground">
                          <Check className="h-4 w-4 text-green-600 mt-1 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-4 text-red-600 flex items-center gap-2">
                      <X className="h-5 w-5" />
                      Excluded
                    </h3>
                    <ul className="space-y-2">
                      {trek.excluded.map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-muted-foreground">
                          <X className="h-4 w-4 text-red-600 mt-1 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </motion.section>

            {/* FAQs */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
              <FAQAccordion faqs={trek.faqs} />
            </motion.section>
          </div>

          {/* Sidebar - Booking Card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="sticky top-24"
            >
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-baseline gap-2 mb-6">
                    <IndianRupee className="h-6 w-6 text-primary" />
                    <span className="text-3xl font-bold text-primary">
                      {trek.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-muted-foreground">/ person</span>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-semibold">{trek.duration}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Difficulty</span>
                      <Badge className={difficultyColor[trek.difficulty]}>
                        {trek.difficulty}
                      </Badge>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Best Season</span>
                      <span className="font-semibold">{trek.bestSeason}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Group Size</span>
                      <span className="font-semibold flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {trek.groupSize}
                      </span>
                    </div>
                  </div>

                  <Button
                    asChild
                    size="lg"
                    className="w-full bg-gradient-to-r from-accent to-orange-500 hover:opacity-90"
                  >
                    <Link to={`/booking/${trek.id}`}>Book Now</Link>
                  </Button>

                  <p className="text-center text-sm text-muted-foreground mt-4">
                    Free cancellation up to 15 days before departure
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrekDetails;
