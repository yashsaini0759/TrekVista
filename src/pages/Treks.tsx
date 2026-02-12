import { useState } from 'react';
import { motion } from 'framer-motion';
import TrekCard from '@/components/TrekCard';
import FilterBar from '@/components/FilterBar';
import { treks } from '@/data/treks';

const Treks = () => {
  const [selectedState, setSelectedState] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedDuration, setSelectedDuration] = useState('All');
  const [selectedBudget, setSelectedBudget] = useState('All');

  const filteredTreks = treks.filter((trek) => {
    // State filter
    if (selectedState !== 'All' && trek.state !== selectedState) {
      return false;
    }

    // Difficulty filter
    if (selectedDifficulty !== 'All' && trek.difficulty !== selectedDifficulty) {
      return false;
    }

    // Duration filter
    if (selectedDuration !== 'All') {
      const durationDays = parseInt(trek.duration);
      if (selectedDuration === 'Weekend (1-2 days)' && durationDays > 2) return false;
      if (selectedDuration === '3-5 days' && (durationDays < 3 || durationDays > 5)) return false;
      if (selectedDuration === '6+ days' && durationDays < 6) return false;
    }

    // Budget filter
    if (selectedBudget !== 'All') {
      if (selectedBudget === 'Under ₹5,000' && trek.price >= 5000) return false;
      if (selectedBudget === '₹5,000 - ₹10,000' && (trek.price < 5000 || trek.price >= 10000)) return false;
      if (selectedBudget === '₹10,000 - ₹15,000' && (trek.price < 10000 || trek.price >= 15000)) return false;
      if (selectedBudget === 'Above ₹15,000' && trek.price < 15000) return false;
    }

    return true;
  });

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative py-16 bg-gradient-to-r from-primary via-teal to-primary mb-12">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Discover Amazing Treks
            </h1>
            <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto">
              From easy weekend getaways to challenging Himalayan expeditions
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <FilterBar
            onStateChange={setSelectedState}
            onDifficultyChange={setSelectedDifficulty}
            onDurationChange={setSelectedDuration}
            onBudgetChange={setSelectedBudget}
          />
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-6"
        >
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filteredTreks.length}</span> trek{filteredTreks.length !== 1 ? 's' : ''}
          </p>
        </motion.div>

        {/* Trek Grid */}
        {filteredTreks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTreks.map((trek, index) => (
              <TrekCard key={trek.id} trek={trek} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-20"
          >
            <p className="text-2xl font-semibold text-muted-foreground mb-2">No treks found</p>
            <p className="text-muted-foreground">Try adjusting your filters to see more results</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Treks;
