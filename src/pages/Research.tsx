import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Database, Microscope, Zap, Eye, Heart, Headphones, ArrowLeft, Calendar, Users, Target } from "lucide-react";
import { Link } from "react-router-dom";

const Research = () => {
  const activeResearch = [
    {
      id: 1,
      title: "Neural Interface Technology",
      category: "Brain Implant",
      phase: "Phase 2",
      timeline: "2026 Q2",
      status: "Clinical",
      description: "Revolutionary brain-computer interface allowing direct neural control of external devices. Current trials show 95% accuracy in thought-to-action translation.",
      image: "https://images.unsplash.com/photo-1617791160536-598cf32026fb?w=800&auto=format&fit=crop&q=80",
      gradient: "linear-gradient(to_bottom,#0080FF,#0080FF)",
      icon: Brain,
      progress: 75,
      team: 12,
      budget: "$2.5M"
    },
    {
      id: 2,
      title: "Smart Vision Enhancement",
      category: "Vision Tech",
      phase: "Beta",
      timeline: "2026 Q1",
      status: "Prototype",
      description: "Advanced AR glasses that restore vision to the blind and enhance normal sight with real-time data overlay and night vision capabilities.",
      image: "https://images.unsplash.com/photo-1530825894095-9c184b068fcb?w=800&auto=format&fit=crop&q=80",
      gradient: "linear-gradient(to_bottom,#00CCFF,#00CCFF)",
      icon: Eye,
      progress: 60,
      team: 8,
      budget: "$1.8M"
    },
    {
      id: 3,
      title: "Full-Body VR Haptic System",
      category: "VR Haptic",
      phase: "Alpha",
      timeline: "2026 Q3",
      status: "R&D",
      description: "Complete sensory immersion system providing tactile, thermal, and kinesthetic feedback throughout the entire body during VR experiences.",
      image: "https://images.unsplash.com/photo-1588590560438-5e27fe3f6b71?w=800&auto=format&fit=crop&q=80",
      gradient: "linear-gradient(to_bottom,#8000FF,#8000FF)",
      icon: Headphones,
      progress: 40,
      team: 15,
      budget: "$3.2M"
    },
    {
      id: 4,
      title: "Remote Emotional Connection",
      category: "Connection",
      phase: "Concept",
      timeline: "2027 Q1",
      status: "Theory",
      description: "Breakthrough technology enabling real-time emotional and physical sensation sharing between individuals across any distance using quantum entanglement principles.",
      image: "https://images.unsplash.com/photo-1660165458059-57cfb6cc87e5?w=800&auto=format&fit=crop&q=80",
      gradient: "linear-gradient(to_bottom,#FF0080,#FF0080)",
      icon: Heart,
      progress: 15,
      team: 6,
      budget: "$4.0M"
    },
    {
      id: 5,
      title: "Complete AI Automation",
      category: "AI Systems",
      phase: "Live",
      timeline: "2025 Q4",
      status: "Deploy",
      description: "Comprehensive AI system that eliminates human intervention in web services, call centers, and maintenance operations with 99.9% reliability.",
      image: "https://images.unsplash.com/photo-1606206873764-fd15e242df52?w=800&auto=format&fit=crop&q=80",
      gradient: "linear-gradient(to_bottom,#00FF80,#00FF80)",
      icon: Zap,
      progress: 90,
      team: 25,
      budget: "$5.5M"
    },
    {
      id: 6,
      title: "Human History Data Bank",
      category: "Knowledge",
      phase: "Core",
      timeline: "Ongoing",
      status: "Active",
      description: "Massive repository of all human cultural, educational, artistic, and technological achievements, processed by AI for knowledge synthesis and innovation.",
      image: "https://images.unsplash.com/photo-1664526937033-fe2c11f1be25?w=800&auto=format&fit=crop&q=80",
      gradient: "linear-gradient(to_bottom,#FFB800,#FFB800)",
      icon: Database,
      progress: 65,
      team: 30,
      budget: "$8.0M"
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col items-center min-w-[1000px]">
      {/* Header */}
      <header className="w-full px-6 pt-6 pb-4 flex justify-between items-start relative">
        <Link to="/" className="flex items-center gap-2 text-black hover:text-bank-neural transition-smooth relative z-40">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-semibold font-plus-jakarta uppercase tracking-tight">Back to Home</span>
        </Link>
        
        <div className="absolute w-full inset-[-32px] p-12 z-30">
          <div className="text-black text-[150px] xl:text-[200px] font-semibold uppercase leading-[0.8] opacity-10">
            <div>RESEARCH</div>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-1 relative z-40">
          <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Active Projects:</div>
          <div className="text-black text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">06 Research Areas</div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="w-full px-6 pt-[5rem] pb-12 flex flex-col items-center">
        <div className="w-full max-w-6xl flex flex-col items-center gap-12">
          <div className="text-center">
            <h1 className="text-black text-6xl xl:text-8xl font-semibold uppercase leading-tight mb-6">
              Active Research
            </h1>
            <p className="text-black/60 text-xl font-plus-jakarta max-w-3xl">
              Pushing the boundaries of human potential through revolutionary research in neural interfaces, 
              sensory enhancement, and consciousness expansion technologies.
            </p>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Microscope className="w-5 h-5 text-bank-neural" />
              <span className="text-black text-sm font-semibold font-plus-jakarta uppercase tracking-tight">6 Active Projects</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-bank-neural" />
              <span className="text-black text-sm font-semibold font-plus-jakarta uppercase tracking-tight">96 Researchers</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-bank-neural" />
              <span className="text-black text-sm font-semibold font-plus-jakarta uppercase tracking-tight">$25.0M Total Budget</span>
            </div>
          </div>
        </div>
      </section>

      {/* Research Projects Grid */}
      <section className="w-full px-6 pb-20 flex flex-col items-center">
        <div className="w-full max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {activeResearch.map((project) => {
              const IconComponent = project.icon;
              return (
                <Card key={project.id} className="bg-black/5 border-0 overflow-hidden hover:shadow-neural transition-smooth">
                  {/* Project Image */}
                  <div className="relative h-80">
                    <div 
                      className="w-full h-full bg-blend-color bg-cover bg-center"
                      style={{
                        backgroundImage: `${project.gradient}, url('${project.image}')`
                      }}
                    >
                      <div className="absolute inset-0 p-6 flex flex-col justify-between">
                        <div className="flex items-center gap-2">
                          <Badge className="px-3 py-2 bg-neutral-50 text-black text-xs font-semibold font-plus-jakarta uppercase tracking-tight border border-black/10">
                            <IconComponent className="w-4 h-4 mr-2" />
                            {project.category}
                          </Badge>
                          <Badge className="px-3 py-2 bg-neutral-50 text-black text-xs font-semibold font-plus-jakarta uppercase tracking-tight border border-black/10">
                            {project.phase}
                          </Badge>
                        </div>
                        
                        <div className="bg-black/80 backdrop-blur-sm p-4 rounded">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-neutral-50 text-xs font-plus-jakarta uppercase tracking-tight">Progress</span>
                            <span className="text-neutral-50 text-xs font-plus-jakarta">{project.progress}%</span>
                          </div>
                          <div className="w-full bg-neutral-50/20 h-2 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-neural transition-all duration-1000"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Project Details */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-black text-xl font-semibold mb-2">{project.title}</h3>
                      <p className="text-black/60 text-sm leading-relaxed">{project.description}</p>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-black/10">
                      <div>
                        <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase tracking-tight mb-1">Timeline</div>
                        <div className="text-black text-sm font-semibold">{project.timeline}</div>
                      </div>
                      <div>
                        <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase tracking-tight mb-1">Team Size</div>
                        <div className="text-black text-sm font-semibold">{project.team} Members</div>
                      </div>
                      <div>
                        <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase tracking-tight mb-1">Budget</div>
                        <div className="text-black text-sm font-semibold">{project.budget}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-4">
                      <Badge variant="outline" className="text-xs font-plus-jakarta uppercase tracking-tight">
                        Status: {project.status}
                      </Badge>
                      <Button size="sm" className="bg-black text-neutral-50 hover:bg-gradient-neural transition-smooth">
                        View Details
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Research Philosophy */}
      <section className="w-full px-6 py-20 bg-black">
        <div className="w-full max-w-4xl mx-auto text-center">
          <h2 className="text-neutral-50 text-4xl xl:text-6xl font-semibold uppercase leading-tight mb-8">
            Research Philosophy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-neural rounded-full flex items-center justify-center mx-auto animate-pulse-glow">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">Impossible Research</h3>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                We pursue research that others consider impossible, pushing beyond conventional limitations.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-data rounded-full flex items-center justify-center mx-auto animate-pulse-glow" style={{animationDelay: '0.5s'}}>
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">Rapid Innovation</h3>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                From concept to prototype in months, not years. Speed is essential for breakthrough discoveries.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-tech rounded-full flex items-center justify-center mx-auto animate-pulse-glow" style={{animationDelay: '1s'}}>
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">Human-Centric</h3>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                Every innovation serves to expand human capabilities and improve quality of life.
              </p>
            </div>
          </div>
          
          <blockquote className="text-neutral-50 text-2xl font-semibold italic leading-relaxed">
            "The only way to discover the limits of the possible is to go beyond them into the impossible."
          </blockquote>
          <cite className="text-neutral-50/60 text-sm font-plus-jakarta uppercase tracking-tight mt-4 block">
            — BANK Corporation Research Manifesto
          </cite>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full px-6 py-12 bg-neutral-50 border-t border-black/10">
        <div className="w-full max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-black hover:text-bank-neural transition-smooth">
              <span className="text-2xl font-semibold">BANK</span>
            </Link>
            <nav className="flex items-center gap-6">
              <Link to="/research" className="text-bank-neural text-sm font-semibold font-plus-jakarta uppercase tracking-tight">Research</Link>
              <Link to="/technology" className="text-black hover:text-bank-neural text-sm font-semibold font-plus-jakarta uppercase tracking-tight transition-smooth">Technology</Link>
              <Link to="/innovation" className="text-black hover:text-bank-neural text-sm font-semibold font-plus-jakarta uppercase tracking-tight transition-smooth">Innovation</Link>
            </nav>
          </div>
          <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase tracking-tight">
            2026 © BANK Corporation Research Division
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Research;