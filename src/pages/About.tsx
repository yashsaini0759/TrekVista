import { motion } from 'framer-motion';
import { Mountain, Heart, Shield, Users, Award, Target } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const values = [
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Your safety is our top priority. All our treks are led by certified guides with extensive experience.',
    },
    {
      icon: Heart,
      title: 'Eco-Friendly',
      description: 'We follow Leave No Trace principles and contribute to local conservation efforts.',
    },
    {
      icon: Users,
      title: 'Local Guides',
      description: 'Supporting local communities by employing experienced guides from the region.',
    },
    {
      icon: Award,
      title: 'Quality Service',
      description: 'Premium trekking experience with well-maintained equipment and comfortable camping.',
    },
  ];

  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'Founder & Lead Guide',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh',
      experience: '15+ years of trekking experience',
    },
    {
      name: 'Priya Sharma',
      role: 'Operations Manager',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
      experience: '10+ years in adventure tourism',
    },
    {
      name: 'Arjun Singh',
      role: 'Senior Trek Leader',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun',
      experience: '12+ years guiding Himalayan treks',
    },
    {
      name: 'Ananya Patel',
      role: 'Customer Experience Head',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya',
      experience: '8+ years in hospitality',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-primary via-teal to-primary mb-12">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Mountain className="h-16 w-16 text-white mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              About TrekMonk
            </h1>
            <p className="text-white/90 text-lg md:text-xl max-w-3xl mx-auto">
              Your trusted partner for unforgettable Himalayan adventures since 2015
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Our Story */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-8">
              Our <span className="bg-gradient-to-r from-primary to-teal bg-clip-text text-transparent">Story</span>
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
              <p>
                TrekMonk was born from a deep love for the mountains and a desire to share the magic of the Himalayas with fellow adventure seekers. What started as a small group of friends exploring trails has grown into a community of thousands of passionate trekkers.
              </p>
              <p>
                Since 2015, we've been crafting exceptional trekking experiences across India's most stunning mountain ranges. From the snow-capped peaks of Uttarakhand to the rugged terrains of Ladakh, we've guided countless adventurers on journeys that have transformed their lives.
              </p>
              <p>
                Our commitment goes beyond just organizing treks. We believe in responsible tourism, supporting local communities, and preserving the pristine beauty of our mountains for future generations. Every trek we organize contributes to local economies and environmental conservation efforts.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Mission & Vision */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="bg-gradient-to-br from-primary/5 to-teal/5 border-primary/20">
              <CardContent className="p-8">
                <Target className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To make Himalayan trekking accessible, safe, and memorable for everyone while promoting sustainable tourism and supporting local communities.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-accent/5 to-orange-500/5 border-accent/20">
              <CardContent className="p-8">
                <Award className="h-12 w-12 text-accent mb-4" />
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  To become India's most trusted adventure travel company, known for exceptional experiences, environmental stewardship, and community development.
                </p>
              </CardContent>
            </Card>
          </div>
        </motion.section>

        {/* Our Values */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            Our <span className="bg-gradient-to-r from-accent to-orange-500 bg-clip-text text-transparent">Values</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-teal flex items-center justify-center mx-auto mb-4">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                      <p className="text-muted-foreground text-sm">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Our Team */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-bold text-center mb-4">
            Meet Our <span className="bg-gradient-to-r from-primary to-teal bg-clip-text text-transparent">Team</span>
          </h2>
          <p className="text-center text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">
            Passionate mountaineers and adventure enthusiasts dedicated to creating memorable experiences
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-square overflow-hidden bg-gradient-to-br from-primary/10 to-teal/10">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                    <p className="text-primary font-medium mb-2">{member.role}</p>
                    <p className="text-sm text-muted-foreground">{member.experience}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Statistics */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="py-16 px-4 bg-gradient-to-r from-primary via-teal to-primary rounded-3xl text-white"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { number: '5000+', label: 'Happy Trekkers' },
              { number: '50+', label: 'Trek Destinations' },
              { number: '8+', label: 'Years of Experience' },
              { number: '4.9', label: 'Average Rating' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-white/90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;
