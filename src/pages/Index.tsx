import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Database, Users, Zap, Eye, Heart, Headphones, Mail, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col items-center w-full overflow-x-hidden">
      {/* BANK Corporation - Updated 2026 */}
      {/* Top Navigation Banner */}
      <nav className="w-full bg-black py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-center items-center gap-12">
          <Link to="/research" className="text-neutral-50 hover:text-bank-neural transition-smooth text-sm font-semibold font-plus-jakarta uppercase tracking-tight">
            Research
          </Link>
          <Link to="/technology" className="text-neutral-50 hover:text-bank-neural transition-smooth text-sm font-semibold font-plus-jakarta uppercase tracking-tight">
            Technology
          </Link>
          <Link to="/innovation" className="text-neutral-50 hover:text-bank-neural transition-smooth text-sm font-semibold font-plus-jakarta uppercase tracking-tight">
            Innovation
          </Link>
          <Link to="/staff" className="text-neutral-50 hover:text-bank-neural transition-smooth text-sm font-semibold font-plus-jakarta uppercase tracking-tight">
            Staff
          </Link>
        </div>
      </nav>

      {/* Header Navigation */}
      <header className="w-full px-6 pt-6 pb-4 flex justify-end items-start relative">
        <div className="absolute w-full inset-x-0 top-0 sm:inset-[-32px] p-6 sm:p-12 z-30 pointer-events-none">
          <div className="text-black text-[64px] sm:text-[120px] md:text-[180px] xl:text-[300px] font-semibold uppercase leading-[0.8] break-all">
            <div>BANK</div>
            <div>CORP</div>
            <div>ORATION</div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-8 xl:gap-16 items-end sm:items-start pt-2 relative z-40">
          <div className="flex flex-col items-end sm:items-start gap-1">
            <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Location:</div>
            <div className="text-black text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Southport, Australia</div>
          </div>
          <div className="hidden sm:flex flex-col items-start gap-1">
            <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Innovation Hours:</div>
            <div className="text-black text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">24/7 Research Active</div>
          </div>
          <div data-opened="No" className="p-3 bg-black inline-flex flex-col justify-center items-end gap-1">
            <div className="w-4 h-4 relative">
              <div className="w-4 h-px left-0 top-[5px] absolute bg-neutral-50"></div>
              <div className="w-2 h-px left-[8px] top-[10px] absolute bg-neutral-50"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="w-full px-6 pt-[16rem] sm:pt-[20rem] md:pt-[24rem] xl:pt-[10.5rem] pb-6 flex flex-col items-center xl:min-h-[860px]">
        <div className="w-full grid grid-cols-1 xl:grid-cols-[1fr_24rem] gap-6 xl:gap-8 h-full">
          <div className="flex-1 flex flex-col order-2 xl:order-1">
            <div className="h-[280px] sm:h-[400px] xl:h-[644px] overflow-hidden bg-blend-screen bg-[linear-gradient(to_bottom,#0080FF,#0080FF),url('https://images.unsplash.com/photo-1627637820550-423ab938955c?w=800&auto=format&fit=crop&q=80')] bg-cover bg-center animate-pulse-glow"></div>
            <div className="flex flex-wrap justify-between items-center gap-2 sm:gap-4 bg-[#F4F4F4] p-4">
              <div className="text-black text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Neural Interface Research</div>
              <div className="flex items-center gap-2">
                <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">2026 Q1</div>
                <div className="w-0.5 h-0.5 bg-black/60 rounded-full"></div>
                <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Phase Alpha</div>
              </div>
            </div>
          </div>
          <div className="w-full xl:w-96 flex-shrink-0 h-full flex flex-col justify-between gap-6 order-1 xl:order-2">
            <div className="text-black text-4xl sm:text-5xl font-semibold uppercase leading-tight">
              <div>Unlocking</div>
              <div>Human</div>
              <div>Potential</div>
              <div>Beyond</div>
              <div className="text-bank-neural">40%</div>
            </div>
            <Button className="w-full px-4 py-3.5 bg-black text-neutral-50 hover:bg-gradient-neural transition-smooth">
              <div className="text-center text-base font-semibold leading-4">Explore Research</div>
            </Button>
          </div>
        </div>
      </section>

      {/* Research Areas Section */}
      <section className="w-full px-6 pt-10 pb-24 sm:pb-48 xl:pb-72 flex flex-col items-center">
        <div className="w-full flex flex-col items-center gap-12 sm:gap-20">
          {/* Active Research */}
          <div className="w-full pt-12 border-t border-black/10 flex flex-col items-start gap-8">
            <div className="w-full flex justify-between items-center gap-4">
              <div className="flex-1 text-black text-2xl font-semibold leading-7">Active Research</div>
              <div className="text-black/30 text-2xl font-medium leading-7">06</div>
            </div>
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Brain Implant Research */}
              <Card className="bg-black/5 flex flex-col items-start border-0">
                <div className="w-full flex-1 p-6 flex flex-col items-start relative aspect-[688/560] bg-blend-color bg-[linear-gradient(to_bottom,#0080FF,#0080FF),url('https://images.unsplash.com/photo-1617791160536-598cf32026fb?w=800&auto=format&fit=crop&q=80')] bg-cover bg-center">
                  <div className="flex items-center gap-1.5 relative z-10">
                    <Badge className="px-2 py-1.5 bg-neutral-50 text-black text-[10px] font-semibold font-plus-jakarta uppercase leading-4 tracking-tight border border-black/10">
                      <Brain className="w-3 h-3 mr-1" />
                      Neural Interface
                    </Badge>
                    <Badge className="px-2 py-1.5 bg-neutral-50 text-black text-[10px] font-semibold font-plus-jakarta uppercase leading-4 tracking-tight border border-black/10">
                      Phase 2
                    </Badge>
                  </div>
                </div>
                <div className="w-full p-6 flex justify-between items-center gap-4">
                  <div className="flex-1 text-black text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Brain Implant Technology</div>
                  <div className="flex items-center gap-2">
                    <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">2026 Q2</div>
                    <div className="w-0.5 h-0.5 bg-black/60 rounded-full"></div>
                    <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Clinical</div>
                  </div>
                </div>
              </Card>

              {/* Vision Enhancement */}
              <Card className="bg-black/5 flex flex-col items-start border-0">
                <div className="w-full flex-1 p-6 flex flex-col items-start relative aspect-[688/560] bg-blend-color bg-[linear-gradient(to_bottom,#00CCFF,#00CCFF),url('https://images.unsplash.com/photo-1530825894095-9c184b068fcb?w=800&auto=format&fit=crop&q=80')] bg-cover bg-center">
                  <div className="flex items-center gap-1.5 relative z-10">
                    <Badge className="px-2 py-1.5 bg-neutral-50 text-black text-[10px] font-semibold font-plus-jakarta uppercase leading-4 tracking-tight border border-black/10">
                      <Eye className="w-3 h-3 mr-1" />
                      Vision Tech
                    </Badge>
                    <Badge className="px-2 py-1.5 bg-neutral-50 text-black text-[10px] font-semibold font-plus-jakarta uppercase leading-4 tracking-tight border border-black/10">
                      Beta
                    </Badge>
                  </div>
                </div>
                <div className="w-full p-6 flex justify-between items-center gap-4">
                  <div className="flex-1 text-black text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Smart Vision Glasses</div>
                  <div className="flex items-center gap-2">
                    <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">2026 Q1</div>
                    <div className="w-0.5 h-0.5 bg-black/60 rounded-full"></div>
                    <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Prototype</div>
                  </div>
                </div>
              </Card>

              {/* VR Haptic System */}
              <Card className="bg-black/5 flex flex-col items-start border-0">
                <div className="w-full flex-1 p-6 flex flex-col items-start relative aspect-[688/560] bg-blend-color bg-[linear-gradient(to_bottom,#8000FF,#8000FF),url('https://images.unsplash.com/photo-1588590560438-5e27fe3f6b71?w=800&auto=format&fit=crop&q=80')] bg-cover bg-center">
                  <div className="flex items-center gap-1.5 relative z-10">
                    <Badge className="px-2 py-1.5 bg-neutral-50 text-black text-[10px] font-semibold font-plus-jakarta uppercase leading-4 tracking-tight border border-black/10">
                      <Headphones className="w-3 h-3 mr-1" />
                      VR Haptic
                    </Badge>
                    <Badge className="px-2 py-1.5 bg-neutral-50 text-black text-[10px] font-semibold font-plus-jakarta uppercase leading-5 tracking-tight border border-black/10">
                      Alpha
                    </Badge>
                  </div>
                </div>
                <div className="w-full p-6 flex justify-between items-center gap-4">
                  <div className="flex-1 text-black text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Full-Body VR Experience</div>
                  <div className="flex items-center gap-2">
                    <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">2026 Q3</div>
                    <div className="w-0.5 h-0.5 bg-black/60 rounded-full"></div>
                    <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">R&D</div>
                  </div>
                </div>
              </Card>

              {/* Remote Connection */}
              <Card className="bg-black/5 flex flex-col items-start border-0">
                <div className="w-full flex-1 p-6 flex flex-col items-start relative aspect-[688/560] bg-blend-color bg-[linear-gradient(to_bottom,#FF0080,#FF0080),url('https://images.unsplash.com/photo-1660165458059-57cfb6cc87e5?w=800&auto=format&fit=crop&q=80')] bg-cover bg-center">
                  <div className="flex items-center gap-1.5 relative z-10">
                    <Badge className="px-2 py-1.5 bg-neutral-50 text-black text-[10px] font-semibold font-plus-jakarta uppercase leading-4 tracking-tight border border-black/10">
                      <Heart className="w-3 h-3 mr-1" />
                      Connection
                    </Badge>
                    <Badge className="px-2 py-1.5 bg-neutral-50 text-black text-[10px] font-semibold font-plus-jakarta uppercase leading-4 tracking-tight border border-black/10">
                      Concept
                    </Badge>
                  </div>
                </div>
                <div className="w-full p-6 flex justify-between items-center gap-4">
                  <div className="flex-1 text-black text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Remote Emotional Link</div>
                  <div className="flex items-center gap-2">
                    <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">2027 Q1</div>
                    <div className="w-0.5 h-0.5 bg-black/60 rounded-full"></div>
                    <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Theory</div>
                  </div>
                </div>
              </Card>

              {/* AI Automation */}
              <Card className="bg-black/5 flex flex-col items-start border-0">
                <div className="w-full flex-1 p-6 flex flex-col items-start relative aspect-[688/560] bg-blend-color bg-[linear-gradient(to_bottom,#00FF80,#00FF80),url('https://images.unsplash.com/photo-1606206873764-fd15e242df52?w=800&auto=format&fit=crop&q=80')] bg-cover bg-center">
                  <div className="flex items-center gap-1.5 relative z-10">
                    <Badge className="px-2 py-1.5 bg-neutral-50 text-black text-[10px] font-semibold font-plus-jakarta uppercase leading-4 tracking-tight border border-black/10">
                      <Zap className="w-3 h-3 mr-1" />
                      AI Systems
                    </Badge>
                    <Badge className="px-2 py-1.5 bg-neutral-50 text-black text-[10px] font-semibold font-plus-jakarta uppercase leading-4 tracking-tight border border-black/10">
                      Live
                    </Badge>
                  </div>
                </div>
                <div className="w-full p-6 flex justify-between items-center gap-4">
                  <div className="flex-1 text-black text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Complete AI Automation</div>
                  <div className="flex items-center gap-2">
                    <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">2025 Q4</div>
                    <div className="w-0.5 h-0.5 bg-black/60 rounded-full"></div>
                    <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Deploy</div>
                  </div>
                </div>
              </Card>

              {/* Knowledge Banking */}
              <Card className="bg-black/5 flex flex-col items-start border-0">
                <div className="w-full flex-1 p-6 flex flex-col items-start relative aspect-[688/560] bg-blend-color bg-[linear-gradient(to_bottom,#FFB800,#FFB800),url('https://images.unsplash.com/photo-1664526937033-fe2c11f1be25?w=800&auto=format&fit=crop&q=80')] bg-cover bg-center">
                  <div className="flex items-center gap-1.5 relative z-10">
                    <Badge className="px-2 py-1.5 bg-neutral-50 text-black text-[10px] font-semibold font-plus-jakarta uppercase leading-4 tracking-tight border border-black/10">
                      <Database className="w-3 h-3 mr-1" />
                      Knowledge
                    </Badge>
                    <Badge className="px-2 py-1.5 bg-neutral-50 text-black text-[10px] font-semibold font-plus-jakarta uppercase leading-4 tracking-tight border border-black/10">
                      Core
                    </Badge>
                  </div>
                </div>
                <div className="w-full p-6 flex justify-between items-center gap-4">
                  <div className="flex-1 text-black text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Human History Data Bank</div>
                  <div className="flex items-center gap-2">
                    <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Ongoing</div>
                    <div className="w-0.5 h-0.5 bg-black/60 rounded-full"></div>
                    <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Active</div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Company Details Section */}
      <section className="w-full px-6 py-24 sm:py-48 xl:py-72 bg-black flex flex-col items-center">
        <div className="w-full flex flex-col items-center gap-4">
          <div className="w-full flex flex-col xl:flex-row justify-start items-start gap-4">
            <div className="flex-1 flex flex-col items-start gap-8">
              <div className="w-full flex items-end gap-8">
                <div className="flex-1 max-w-[480px] text-neutral-50 text-5xl xl:text-7xl font-semibold uppercase leading-tight">Company Info</div>
              </div>
              <div className="flex flex-row items-start gap-8">
                <Button className="px-4 py-3.5 bg-neutral-50 text-black hover:bg-gradient-neural hover:text-white transition-smooth">
                  <div className="text-center text-base font-semibold leading-4">Join Research</div>
                </Button>
                <Button variant="outline" className="px-4 py-3.5 border-neutral-50 text-neutral-50 hover:bg-neutral-50 hover:text-black transition-smooth">
                  <div className="text-center text-base font-semibold leading-4">Contact Us</div>
                </Button>
              </div>
            </div>
            <div className="flex-1 flex flex-col items-start gap-4">
              <div className="w-full flex flex-col sm:flex-row gap-4">
                <Card className="flex-1 p-6 bg-bank-dark border-0 flex flex-col items-start gap-12 sm:gap-[7.5rem]">
                  <div className="w-full text-neutral-50/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight flex items-center gap-2">
                    <MapPin className="w-3 h-3" />
                    Location:
                  </div>
                  <div className="w-full text-neutral-50 text-xl sm:text-2xl font-medium leading-7">
                    11 Andrews Street, U806
                    <br />
                    Southport QLD 4215, Australia
                  </div>
                </Card>
                <Card className="flex-1 p-6 bg-bank-dark border-0 flex flex-col items-start gap-12 sm:gap-[7.5rem]">
                  <div className="w-full text-neutral-50/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight flex items-center gap-2">
                    <Clock className="w-3 h-3" />
                    Research Hours:
                  </div>
                  <div className="w-full text-neutral-50 text-xl sm:text-2xl font-medium leading-7">
                    24/7 Active
                    <br />
                    Innovation Never Stops
                  </div>
                </Card>
              </div>
              <div className="w-full flex flex-row gap-4">
                <Card className="flex-1 p-6 bg-bank-dark border-0 flex flex-col items-start gap-12 sm:gap-[7.5rem]">
                  <div className="w-full text-neutral-50/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight flex items-center gap-2">
                    <Mail className="w-3 h-3" />
                    Email:
                  </div>
                  <div className="w-full text-neutral-50 text-xl sm:text-2xl font-medium leading-7 break-all">info@aibank24.com</div>
                </Card>
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col xl:flex-row justify-start items-start gap-4">
            <div className="flex-1 pr-0 xl:pr-28 flex justify-start items-center">
              <div className="w-full h-auto xl:h-[720px] p-8 xl:p-12 bg-bank-dark flex justify-center items-center overflow-hidden">
                <img className="w-full h-auto xl:h-[480px] xl:max-w-96 xl:max-h-[480px] shadow-neural animate-float" src="https://images.unsplash.com/photo-1655393001768-d946c97d6fd1?w=400&auto=format&fit=crop&q=80" alt="Research facility" />
              </div>
            </div>
            <div className="flex-1 pt-12 xl:pt-48 flex flex-col items-start">
              <img className="w-full h-auto xl:h-[688px] border border-black/10 shadow-glow" src="https://images.unsplash.com/photo-1575278617117-86484b220657?w=600&auto=format&fit=crop&q=80" alt="Laboratory" />
            </div>
          </div>
        </div>
      </section>

      {/* Vision Statement Section */}
      <section className="w-full px-6 py-24 sm:py-48 xl:py-96 flex justify-center items-center bg-cover bg-center bg-no-repeat bg-neural-pattern" style={{backgroundImage: "url('https://images.unsplash.com/photo-1614189249054-df6749c95f4d?w=1200&auto=format&fit=crop&q=80')"}}>
        <div className="w-full max-w-[560px] px-6 sm:px-12 pt-16 sm:pt-28 pb-8 sm:pb-12 bg-neutral-50 flex flex-col items-start gap-16 sm:gap-28 shadow-neural">
          <div className="w-full flex flex-col items-center gap-12">
            <div className="w-full max-w-[27.5rem] text-center text-black text-2xl font-semibold uppercase leading-tight">
              "We believe humans use only 10% of their brain capacity. Our mission is to unlock 40% through revolutionary technology."
            </div>
            <div className="w-full flex flex-col items-center gap-0.5">
              <div className="w-full text-center text-black text-base font-normal leading-4">BANK Corporation</div>
              <div className="w-full text-center text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Founders & Visionaries</div>
            </div>
          </div>
          <div className="w-full h-[464px] p-12 bg-black/5 flex justify-center items-center overflow-hidden">
            <div className="w-full h-72 max-w-72 max-h-72 bg-gradient-neural rounded-full flex items-center justify-center animate-pulse-glow">
              <Brain className="w-32 h-32 text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full px-6 pt-28 pb-6 bg-black flex flex-col items-center">
        <div className="w-full flex flex-col items-center gap-24 sm:gap-48 xl:gap-72">
          <div className="w-full flex flex-col items-center gap-16">
            <div className="flex justify-center items-end overflow-hidden">
              <div className="w-28 h-[9rem] bg-gradient-neural origin-top-left z-10 translate-x-9 rounded animate-float" style={{animationDelay: '0s'}}></div>
              <div className="w-40 h-52 bg-gradient-data z-20 rounded animate-float" style={{animationDelay: '1s'}}></div>
              <div className="w-28 h-[9rem] bg-gradient-tech origin-top-right z-30 -translate-x-9 rounded animate-float" style={{animationDelay: '2s'}}></div>
            </div>
            <div className="w-full flex flex-col items-center gap-8">
              <div className="flex flex-wrap justify-center items-center gap-8">
                <Link to="/research" className="p-1 flex items-center gap-3 cursor-pointer hover:text-bank-neural transition-smooth">
                  <div className="text-neutral-50 text-2xl font-semibold leading-7">Research</div>
                </Link>
                <Link to="/technology" className="p-1 flex items-center gap-3 cursor-pointer hover:text-bank-neural transition-smooth">
                  <div className="text-neutral-50 text-2xl font-semibold leading-7">Technology</div>
                </Link>
                <Link to="/innovation" className="p-1 flex items-center gap-3 cursor-pointer hover:text-bank-neural transition-smooth">
                  <div className="text-neutral-50 text-2xl font-semibold leading-7">Innovation</div>
                </Link>
                <Link to="/staff" className="p-1 flex items-center gap-3 cursor-pointer hover:text-bank-neural transition-smooth">
                  <div className="text-neutral-50 text-2xl font-semibold leading-7">Staff</div>
                </Link>
                <div className="p-1 flex items-center gap-3 cursor-pointer hover:text-bank-neural transition-smooth">
                  <div className="text-neutral-50 text-2xl font-semibold leading-7">Contact</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-neutral-50/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">2026 © BANK Corporation</div>
                <div className="w-0.5 h-0.5 bg-neutral-50/60 rounded-full"></div>
                <div className="text-neutral-50/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">All Rights Reserved</div>
              </div>
            </div>
          </div>
          <div className="w-full text-center text-neutral-50 text-[96px] sm:text-[160px] md:text-[220px] xl:text-[340px] font-semibold uppercase leading-tight animate-pulse-glow break-all">
            BANK
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;