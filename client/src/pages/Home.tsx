import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trophy, Users, MapPin, Clock, Zap } from "lucide-react";
import { useState } from "react";

/**
 * UmmahTwitterMatch2026 - Home Page
 * 
 * Design Philosophy: Modern Neon Sports Energy
 * - Deep navy backgrounds with electric green, cyan, and golden accents
 * - Dynamic animations and glowing effects
 * - Asymmetric layouts celebrating community and competition
 * - Bold typography and high contrast for energy and visibility
 */

export default function Home() {
  const [activeTeam, setActiveTeam] = useState<string | null>(null);

  const teams = [
    {
      id: "aliy",
      name: "Aliy",
      color: "from-yellow-400 to-yellow-600",
      icon: "🟡",
      description: "Golden Legacy",
    },
    {
      id: "abubakar",
      name: "Abubakar",
      color: "from-cyan-400 to-cyan-600",
      icon: "🔵",
      description: "Cyan Thunder",
    },
    {
      id: "umar",
      name: "Umar",
      color: "from-gray-300 to-gray-500",
      icon: "⚪",
      description: "Silver Shield",
    },
    {
      id: "uthman",
      name: "Uthman",
      color: "from-green-400 to-green-600",
      icon: "🟢",
      description: "Green Victory",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary/20">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold neon-text">⚽ UMMAH</div>
            <div className="text-sm text-primary font-semibold">TWITTER MATCH 2026</div>
          </div>
          <div className="flex gap-4">
            <Button variant="ghost" className="text-foreground hover:text-primary">
              Teams
            </Button>
            <Button variant="ghost" className="text-foreground hover:text-primary">
              Details
            </Button>
            <Button className="neon-button">Register Now</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section with Diagonal Cut */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663303881858/SMUZFNdFNNNiDABmSmM4bY/hero-stadium-neon-cVaFdgjmXyFywtg54wE76d.webp')",
            clipPath: "polygon(0 0, 100% 0, 100% 85%, 0 100%)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent"></div>
        </div>

        <div className="container relative z-10 pt-20">
          <div className="max-w-2xl">
            <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight slide-in">
              <span className="neon-text">THE BIGGEST</span>
              <br />
              <span className="text-primary">UMMAH FOOTBALL</span>
              <br />
              GATHERING
            </h1>
            <p className="text-xl text-foreground/80 mb-8 max-w-xl">
              Unite through faith, compete with honor, celebrate as brothers and sisters. The Ummah Twitter Match 2026 brings the community together for an unforgettable day of football, banter, and brotherhood.
            </p>
            <div className="flex gap-4">
              <Button className="neon-button text-lg px-8 py-6">
                Register as Player
              </Button>
              <Button
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 text-lg px-8 py-6"
              >
                Get Supporter Jersey
              </Button>
            </div>
          </div>
        </div>

        {/* Diagonal margin compensation */}
        <div className="h-12"></div>
      </section>

      {/* Event Details Section */}
      <section className="py-20 bg-card/50 border-t border-primary/20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-card border-primary/30 p-6 hover:border-primary/60 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <Clock className="w-8 h-8 text-primary group-hover:animate-spin" />
                <div>
                  <h3 className="font-bold text-lg mb-2">When</h3>
                  <p className="text-foreground/70">
                    Saturday, June 6th, 2026
                  </p>
                  <p className="text-primary font-semibold">8:00 AM Kick-off</p>
                </div>
              </div>
            </Card>

            <Card className="bg-card border-primary/30 p-6 hover:border-primary/60 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <MapPin className="w-8 h-8 text-primary group-hover:animate-bounce" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Where</h3>
                  <p className="text-foreground/70">
                    Landmark International School
                  </p>
                  <p className="text-primary font-semibold">Ikorodu, Lagos</p>
                </div>
              </div>
            </Card>

            <Card className="bg-card border-primary/30 p-6 hover:border-primary/60 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <Users className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Format</h3>
                  <p className="text-foreground/70">
                    4 Teams
                  </p>
                  <p className="text-primary font-semibold">One Trophy • Endless Banter</p>
                </div>
              </div>
            </Card>

            <Card className="bg-card border-primary/30 p-6 hover:border-primary/60 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <Trophy className="w-8 h-8 text-primary group-hover:animate-pulse" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Prize</h3>
                  <p className="text-foreground/70">
                    Championship Trophy
                  </p>
                  <p className="text-primary font-semibold">Glory & Bragging Rights</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Teams Section */}
      <section className="py-24">
        <div className="container">
          <h2 className="text-5xl font-black mb-4 text-center">
            <span className="neon-text">THE FOUR TEAMS</span>
          </h2>
          <p className="text-center text-foreground/70 mb-16 max-w-2xl mx-auto">
            Each team represents a pillar of Islamic tradition and competes for the ultimate prize: the Ummah Twitter Match Trophy.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teams.map((team) => (
              <div
                key={team.id}
                className="group cursor-pointer"
                onMouseEnter={() => setActiveTeam(team.id)}
                onMouseLeave={() => setActiveTeam(null)}
              >
                <Card
                  className={`bg-gradient-to-br ${team.color} p-8 text-center transform transition-all duration-300 neon-border ${
                    activeTeam === team.id ? "scale-110 shadow-2xl" : "hover:scale-105"
                  }`}
                >
                  <div className="text-6xl mb-4">{team.icon}</div>
                  <h3 className="text-3xl font-black text-black mb-2">{team.name}</h3>
                  <p className="text-black/80 font-semibold">{team.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-card/50 border-t border-primary/20">
        <div className="container">
          <h2 className="text-5xl font-black mb-4 text-center">
            <span className="neon-text">PRICING & REGISTRATION</span>
          </h2>
          <p className="text-center text-foreground/70 mb-16 max-w-2xl mx-auto">
            Join the celebration. Whether you're a player or a supporter, there's a place for you.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {/* Player Registration */}
            <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/50 p-8 text-center hover:border-primary transition-all duration-300">
              <Zap className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Player</h3>
              <div className="text-4xl font-black text-primary mb-4">₦15,000</div>
              <ul className="text-left space-y-3 mb-8 text-foreground/80">
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Team Jersey
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Refreshments
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-primary">✓</span> Trophy Contention
                </li>
              </ul>
              <Button className="neon-button w-full">Register as Player</Button>
            </Card>

            {/* Supporter Jersey */}
            <Card className="bg-gradient-to-br from-cyan-400/20 to-cyan-400/5 border-cyan-400/50 p-8 text-center hover:border-cyan-400 transition-all duration-300">
              <Users className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Supporter</h3>
              <div className="text-4xl font-black text-cyan-400 mb-4">₦7,000</div>
              <ul className="text-left space-y-3 mb-8 text-foreground/80">
                <li className="flex items-center gap-2">
                  <span className="text-cyan-400">✓</span> Supporter Jersey
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-cyan-400">✓</span> Match Access
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-cyan-400">✓</span> Community Vibes
                </li>
              </ul>
              <Button
                variant="outline"
                className="border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 w-full"
              >
                Get Jersey
              </Button>
            </Card>

            {/* Kids Jersey */}
            <Card className="bg-gradient-to-br from-green-400/20 to-green-400/5 border-green-400/50 p-8 text-center hover:border-green-400 transition-all duration-300">
              <Trophy className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Kids</h3>
              <div className="text-4xl font-black text-green-400 mb-4">₦5,000</div>
              <ul className="text-left space-y-3 mb-8 text-foreground/80">
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> Youth Jersey
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> Family Fun
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> Next Generation
                </li>
              </ul>
              <Button
                variant="outline"
                className="border-green-400 text-green-400 hover:bg-green-400/10 w-full"
              >
                Get Kids Jersey
              </Button>
            </Card>
          </div>

          {/* Payment Info */}
          <div className="mt-16 bg-card border border-primary/30 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold mb-4 text-primary">Payment Details</h3>
            <div className="space-y-3 text-foreground/80">
              <p>
                <span className="font-semibold text-foreground">Account Number:</span> 0514013964
              </p>
              <p>
                <span className="font-semibold text-foreground">Account Name:</span> UMMAH FC
              </p>
              <p>
                <span className="font-semibold text-foreground">Bank:</span> Alternative Bank
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24">
        <div className="container">
          <h2 className="text-5xl font-black mb-16 text-center">
            <span className="neon-text">WHAT WE STAND FOR</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="group">
                <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-cyan-400 transition-colors">
                  Brotherhood
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  The Ummah Twitter Match celebrates the unity of the global Muslim community, transcending borders, backgrounds, and differences. We gather as one family united by faith.
                </p>
              </div>

              <div className="group">
                <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-cyan-400 transition-colors">
                  Community
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  This is more than a football match. It's a gathering where brothers and sisters connect, network, and build lasting relationships that extend beyond the pitch.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="group">
                <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-cyan-400 transition-colors">
                  Faith & Identity
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  Rooted in Islamic values, the event reinforces faith and cultural pride. We celebrate who we are and what we believe in, with respect and dignity.
                </p>
              </div>

              <div className="group">
                <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-cyan-400 transition-colors">
                  Football Energy
                </h3>
                <p className="text-foreground/70 leading-relaxed">
                  The passion and excitement of competitive sports combined with the spirit of camaraderie. Victory is sweet, but the friendships are sweeter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-24 bg-card/50 border-t border-primary/20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="group">
              <div className="text-5xl font-black text-primary mb-2 group-hover:scale-110 transition-transform">
                1,354
              </div>
              <p className="text-foreground/70 text-lg">Community Members</p>
            </div>
            <div className="group">
              <div className="text-5xl font-black text-primary mb-2 group-hover:scale-110 transition-transform">
                17.5K
              </div>
              <p className="text-foreground/70 text-lg">Posts & Updates</p>
            </div>
            <div className="group">
              <div className="text-5xl font-black text-primary mb-2 group-hover:scale-110 transition-transform">
                13+
              </div>
              <p className="text-foreground/70 text-lg">Years of Community</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663303881858/SMUZFNdFNNNiDABmSmM4bY/community-gathering-g2NTFRGYrvoKxpYRrosUJT.webp')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/50"></div>
        </div>

        <div className="container relative z-10 text-center">
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="neon-text">READY TO JOIN?</span>
          </h2>
          <p className="text-xl text-foreground/80 mb-8 max-w-2xl mx-auto">
            Don't miss the biggest Ummah football gathering of 2026. Register now and be part of history.
          </p>
          <Button className="neon-button text-xl px-10 py-8 glow-pulse">
            Register Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/80 border-t border-primary/20 py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4 text-primary">Ummah Twitter Match</h3>
              <p className="text-foreground/70">
                Celebrating brotherhood, community, and unity through football.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-primary">Follow Us</h3>
              <p className="text-foreground/70">
                <a
                  href="https://x.com/MuslimUmmahFC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  @MuslimUmmahFC
                </a>
              </p>
              <p className="text-foreground/70 text-sm mt-2">#UmmahTwitterMatch2026</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-primary">Sponsors</h3>
              <p className="text-foreground/70 text-sm">
                Zabfat • Salonpas
              </p>
            </div>
          </div>

          <div className="border-t border-primary/20 pt-8 text-center text-foreground/60 text-sm">
            <p>
              © 2026 Ummah Twitter Match. All rights reserved. | Lagos, Nigeria
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
