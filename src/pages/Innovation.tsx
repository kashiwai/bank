import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, ArrowLeft, Server, Shield, Clock, Users, Cpu, Database, Globe, Bot, CheckCircle, XCircle, TrendingUp, Wrench, AlertTriangle, BarChart } from "lucide-react";
import { Link } from "react-router-dom";

const Innovation = () => {
  const currentProblems = [
    {
      title: "Manual Server Monitoring",
      description: "IT teams spend 60% of their time manually checking server status, logs, and performance metrics.",
      impact: "High",
      frequency: "Daily",
      cost: "$2.5M/year",
      icon: Server
    },
    {
      title: "Reactive Maintenance",
      description: "Systems fail unexpectedly, causing downtime and emergency fixes that could be prevented.",
      impact: "Critical",
      frequency: "Weekly", 
      cost: "$5.2M/year",
      icon: AlertTriangle
    },
    {
      title: "Human Error in Deployments",
      description: "Manual deployments lead to configuration errors, rollbacks, and service interruptions.",
      impact: "High",
      frequency: "Monthly",
      cost: "$1.8M/year",
      icon: XCircle
    },
    {
      title: "Slow Incident Response",
      description: "Average incident resolution time is 4-6 hours due to manual diagnosis and coordination.",
      impact: "Critical",
      frequency: "Weekly",
      cost: "$3.1M/year",
      icon: Clock
    },
    {
      title: "Resource Waste",
      description: "Over-provisioning and inefficient resource allocation due to lack of predictive insights.",
      impact: "Medium",
      frequency: "Ongoing",
      cost: "$2.9M/year",
      icon: TrendingUp
    },
    {
      title: "Security Vulnerabilities",
      description: "Manual security audits miss critical vulnerabilities and compliance issues.",
      impact: "Critical",
      frequency: "Monthly",
      cost: "$4.5M/year",
      icon: Shield
    }
  ];

  const solutions = [
    {
      title: "Autonomous Infrastructure Management",
      description: "AI systems that completely manage server provisioning, scaling, and optimization without human intervention.",
      benefits: ["99.9% uptime guarantee", "Zero manual intervention", "Predictive scaling", "Cost optimization"],
      technology: "Neural Network Infrastructure AI",
      implementation: "6 months",
      savings: "85% operational cost reduction",
      icon: Server,
      gradient: "bg-gradient-neural"
    },
    {
      title: "Predictive Failure Prevention",
      description: "Advanced AI that predicts system failures 72 hours in advance and automatically implements preventive measures.",
      benefits: ["72-hour failure prediction", "Automatic prevention", "Zero downtime", "Proactive maintenance"],
      technology: "Quantum-Enhanced Prediction Models",
      implementation: "4 months",
      savings: "95% reduction in unplanned downtime",
      icon: Shield,
      gradient: "bg-gradient-data"
    },
    {
      title: "Intelligent Deployment Orchestration",
      description: "AI-driven deployment system that handles complex multi-service deployments with zero-error guarantee.",
      benefits: ["Zero deployment errors", "Automatic rollback", "Multi-environment sync", "Compliance validation"],
      technology: "Cognitive Deployment Engine",
      implementation: "3 months",
      savings: "100% elimination of deployment errors",
      icon: Zap,
      gradient: "bg-gradient-tech"
    },
    {
      title: "Instant Incident Resolution",
      description: "AI system that detects, diagnoses, and resolves incidents in under 30 seconds without human involvement.",
      benefits: ["<30 second resolution", "Automatic diagnosis", "Self-healing systems", "Root cause analysis"],
      technology: "Autonomous Incident Response AI",
      implementation: "5 months",
      savings: "98% faster incident resolution",
      icon: Bot,
      gradient: "bg-gradient-neural"
    },
    {
      title: "Dynamic Resource Optimization",
      description: "Real-time AI optimization of computing resources based on usage patterns and predictive analytics.",
      benefits: ["Real-time optimization", "Predictive scaling", "Cost minimization", "Performance maximization"],
      technology: "Adaptive Resource Intelligence",
      implementation: "2 months",
      savings: "70% infrastructure cost reduction",
      icon: Cpu,
      gradient: "bg-gradient-data"
    },
    {
      title: "Continuous Security Automation",
      description: "AI security system that continuously monitors, detects, and neutralizes threats in real-time.",
      benefits: ["Real-time threat detection", "Automatic neutralization", "Compliance monitoring", "Zero-trust architecture"],
      technology: "Quantum Security Intelligence",
      implementation: "4 months",
      savings: "99.9% threat prevention rate",
      icon: Shield,
      gradient: "bg-gradient-tech"
    }
  ];

  const transformationAreas = [
    {
      area: "Web Service Operations",
      current: "Manual monitoring, reactive fixes, human errors",
      future: "Fully autonomous, self-healing, predictive systems",
      impact: "90% reduction in operational overhead",
      timeline: "12 months"
    },
    {
      area: "Infrastructure Management",
      current: "Static provisioning, over-allocation, manual scaling",
      future: "Dynamic optimization, predictive scaling, cost efficiency",
      impact: "75% cost reduction, 99.9% uptime",
      timeline: "8 months"
    },
    {
      area: "Security & Compliance",
      current: "Periodic audits, manual vulnerability assessment",
      future: "Continuous monitoring, automatic threat response",
      impact: "100% compliance, zero security incidents",
      timeline: "6 months"
    },
    {
      area: "Development & Deployment",
      current: "Manual deployments, configuration errors, rollbacks",
      future: "Intelligent orchestration, zero-error deployments",
      impact: "100% deployment success rate",
      timeline: "4 months"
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
          <div className="text-black text-[100px] xl:text-[150px] font-semibold uppercase leading-[0.8] opacity-10">
            <div>INNO</div>
            <div>VATION</div>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-1 relative z-40">
          <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Revolution:</div>
          <div className="text-black text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Web Service Transformation</div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="w-full px-6 pt-[5rem] pb-12 flex flex-col items-center">
        <div className="w-full max-w-6xl flex flex-col items-center gap-12">
          <div className="text-center">
            <h1 className="text-black text-6xl xl:text-8xl font-semibold uppercase leading-tight mb-6">
              Innovation
            </h1>
            <p className="text-black/60 text-xl font-plus-jakarta max-w-4xl">
              Revolutionizing web service operations and maintenance through complete AI automation. 
              Eliminating human intervention, preventing failures, and achieving unprecedented reliability.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 w-full max-w-4xl">
            <div className="text-center">
              <div className="text-3xl font-bold text-bank-neural mb-2">100%</div>
              <div className="text-sm font-plus-jakarta uppercase tracking-tight text-black/60">Automation Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-bank-neural mb-2">99.9%</div>
              <div className="text-sm font-plus-jakarta uppercase tracking-tight text-black/60">Uptime Guarantee</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-bank-neural mb-2">90%</div>
              <div className="text-sm font-plus-jakarta uppercase tracking-tight text-black/60">Cost Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-bank-neural mb-2">0</div>
              <div className="text-sm font-plus-jakarta uppercase tracking-tight text-black/60">Human Errors</div>
            </div>
          </div>
        </div>
      </section>

      {/* Current Problems */}
      <section className="w-full px-6 py-16 bg-black">
        <div className="w-full max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-neutral-50 text-4xl xl:text-6xl font-semibold uppercase leading-tight mb-6">
              Current Problems
            </h2>
            <p className="text-neutral-50/60 text-lg font-plus-jakarta max-w-3xl mx-auto">
              The web service industry is plagued by inefficiencies, manual processes, and reactive approaches 
              that cost billions annually and compromise reliability.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentProblems.map((problem, index) => {
              const IconComponent = problem.icon;
              return (
                <Card key={index} className="bg-neutral-50 border-0 p-6 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <Badge variant="destructive" className="text-xs font-plus-jakarta uppercase">
                      {problem.impact}
                    </Badge>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-black mb-2">{problem.title}</h3>
                    <p className="text-sm text-black/60 leading-relaxed">{problem.description}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-black/10">
                    <div>
                      <div className="text-xs font-plus-jakarta uppercase tracking-tight text-black/60 mb-1">Frequency</div>
                      <div className="text-sm font-semibold text-black">{problem.frequency}</div>
                    </div>
                    <div>
                      <div className="text-xs font-plus-jakarta uppercase tracking-tight text-black/60 mb-1">Annual Cost</div>
                      <div className="text-sm font-semibold text-red-600">{problem.cost}</div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
          
          <div className="text-center mt-12">
            <div className="text-neutral-50 text-2xl font-semibold mb-2">
              Total Annual Loss: <span className="text-red-400">$20.0M+</span>
            </div>
            <div className="text-neutral-50/60 text-sm font-plus-jakarta uppercase tracking-tight">
              Per Enterprise • Excluding Opportunity Costs
            </div>
          </div>
        </div>
      </section>

      {/* AI Solutions */}
      <section className="w-full px-6 py-16">
        <div className="w-full max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-black text-4xl xl:text-6xl font-semibold uppercase leading-tight mb-6">
              AI Solutions
            </h2>
            <p className="text-black/60 text-lg font-plus-jakarta max-w-3xl mx-auto">
              Revolutionary AI systems that completely eliminate manual processes, predict and prevent failures, 
              and achieve unprecedented levels of automation and reliability.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {solutions.map((solution, index) => {
              const IconComponent = solution.icon;
              return (
                <Card key={index} className="bg-white border border-black/10 overflow-hidden hover:shadow-neural transition-smooth">
                  <div className="p-6 space-y-6">
                    <div className="flex items-start justify-between">
                      <div className={`w-16 h-16 ${solution.gradient} rounded-lg flex items-center justify-center animate-pulse-glow`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Solution Ready
                      </Badge>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold text-black mb-3">{solution.title}</h3>
                      <p className="text-black/60 leading-relaxed mb-4">{solution.description}</p>
                      
                      <div className="space-y-2">
                        <div className="text-sm font-semibold font-plus-jakarta uppercase tracking-tight text-black/60">Key Benefits</div>
                        <div className="grid grid-cols-2 gap-2">
                          {solution.benefits.map((benefit, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-black">{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-4 pt-4 border-t border-black/10">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-xs font-plus-jakarta uppercase tracking-tight text-black/60 mb-1">Technology</div>
                          <div className="text-sm font-semibold text-black">{solution.technology}</div>
                        </div>
                        <div>
                          <div className="text-xs font-plus-jakarta uppercase tracking-tight text-black/60 mb-1">Implementation</div>
                          <div className="text-sm font-semibold text-black">{solution.implementation}</div>
                        </div>
                      </div>
                      <div>
                        <div className="text-xs font-plus-jakarta uppercase tracking-tight text-black/60 mb-1">Expected Savings</div>
                        <div className="text-lg font-semibold text-green-600">{solution.savings}</div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-black text-neutral-50 hover:bg-gradient-neural transition-smooth">
                      Deploy Solution
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transformation Areas */}
      <section className="w-full px-6 py-16 bg-black/5">
        <div className="w-full max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-black text-4xl xl:text-6xl font-semibold uppercase leading-tight mb-6">
              Transformation Areas
            </h2>
            <p className="text-black/60 text-lg font-plus-jakarta max-w-3xl mx-auto">
              Complete transformation of web service operations across all critical areas, 
              from reactive maintenance to proactive AI-driven management.
            </p>
          </div>
          
          <div className="space-y-8">
            {transformationAreas.map((area, index) => (
              <Card key={index} className="bg-white border border-black/10 p-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-center">
                  <div>
                    <h3 className="text-xl font-semibold text-black mb-2">{area.area}</h3>
                    <Badge variant="outline" className="text-xs font-plus-jakarta uppercase">
                      {area.timeline}
                    </Badge>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="text-sm font-semibold font-plus-jakarta uppercase tracking-tight text-black/60">Current State</div>
                    <div className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                      <span className="text-sm text-black">{area.current}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="text-sm font-semibold font-plus-jakarta uppercase tracking-tight text-black/60">Future State</div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-black">{area.future}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="text-sm font-semibold font-plus-jakarta uppercase tracking-tight text-black/60">Expected Impact</div>
                    <div className="text-lg font-semibold text-green-600">{area.impact}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Innovation Vision */}
      <section className="w-full px-6 py-20 bg-black">
        <div className="w-full max-w-4xl mx-auto text-center">
          <h2 className="text-neutral-50 text-4xl xl:text-6xl font-semibold uppercase leading-tight mb-8">
            Innovation Vision
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-neural rounded-full flex items-center justify-center mx-auto animate-pulse-glow">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">Complete Automation</h3>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                Eliminate all manual processes in web service operations through intelligent AI systems.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-data rounded-full flex items-center justify-center mx-auto animate-pulse-glow" style={{animationDelay: '0.5s'}}>
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">Predictive Prevention</h3>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                Prevent failures before they occur through advanced predictive analytics and AI intervention.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-tech rounded-full flex items-center justify-center mx-auto animate-pulse-glow" style={{animationDelay: '1s'}}>
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">Continuous Optimization</h3>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                Continuously optimize performance, costs, and reliability through real-time AI analysis.
              </p>
            </div>
          </div>
          
          <blockquote className="text-neutral-50 text-2xl font-semibold italic leading-relaxed mb-6">
            "The future of web services is not just automated—it's intelligent, predictive, and completely autonomous."
          </blockquote>
          <cite className="text-neutral-50/60 text-sm font-plus-jakarta uppercase tracking-tight block">
            — BANK Corporation Innovation Manifesto
          </cite>
          
          <div className="mt-12 p-8 bg-gradient-neural rounded-lg">
            <div className="text-white text-lg font-semibold mb-4">Ready to Transform Your Operations?</div>
            <div className="text-white/80 text-sm font-plus-jakarta mb-6">
              Join the revolution in web service automation and eliminate operational overhead forever.
            </div>
            <Button className="bg-white text-black hover:bg-neutral-200 transition-smooth">
              Start Transformation
            </Button>
          </div>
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
              <Link to="/research" className="text-black hover:text-bank-neural text-sm font-semibold font-plus-jakarta uppercase tracking-tight transition-smooth">Research</Link>
              <Link to="/technology" className="text-black hover:text-bank-neural text-sm font-semibold font-plus-jakarta uppercase tracking-tight transition-smooth">Technology</Link>
              <Link to="/innovation" className="text-bank-neural text-sm font-semibold font-plus-jakarta uppercase tracking-tight">Innovation</Link>
            </nav>
          </div>
          <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase tracking-tight">
            2026 © BANK Corporation Innovation Division
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Innovation;