import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot, Brain, Code, Database, Zap, ArrowLeft, Star, ExternalLink, Cpu, Globe, MessageSquare, Image, FileText, Music, Video, Search, BarChart } from "lucide-react";
import { Link } from "react-router-dom";

const Technology = () => {
  const aiTools = [
    // Conversational AI
    {
      name: "OpenAI GPT-4",
      category: "Conversational AI",
      description: "Advanced language model for natural conversations, code generation, and complex reasoning tasks.",
      icon: MessageSquare,
      rating: 4.9,
      pricing: "$20/month",
      features: ["Natural Language", "Code Generation", "Reasoning", "Multimodal"],
      gradient: "bg-gradient-neural"
    },
    {
      name: "Anthropic Claude",
      category: "Conversational AI", 
      description: "Constitutional AI assistant focused on helpful, harmless, and honest interactions.",
      icon: Brain,
      rating: 4.8,
      pricing: "$20/month",
      features: ["Safety-First", "Long Context", "Analysis", "Writing"],
      gradient: "bg-gradient-data"
    },
    {
      name: "Google Gemini",
      category: "Conversational AI",
      description: "Multimodal AI model integrating text, images, audio, and video understanding.",
      icon: Globe,
      rating: 4.7,
      pricing: "$20/month",
      features: ["Multimodal", "Real-time", "Integration", "Search"],
      gradient: "bg-gradient-tech"
    },
    {
      name: "Microsoft Copilot",
      category: "Productivity AI",
      description: "AI assistant integrated across Microsoft 365 suite for enhanced productivity.",
      icon: Cpu,
      rating: 4.6,
      pricing: "$30/month",
      features: ["Office Integration", "Productivity", "Enterprise", "Security"],
      gradient: "bg-gradient-neural"
    },
    {
      name: "Perplexity AI",
      category: "Search AI",
      description: "AI-powered search engine providing accurate, cited answers with real-time information.",
      icon: Search,
      rating: 4.5,
      pricing: "$20/month",
      features: ["Real-time Search", "Citations", "Research", "Accuracy"],
      gradient: "bg-gradient-data"
    },

    // Development AI
    {
      name: "GitHub Copilot",
      category: "Development AI",
      description: "AI pair programmer that suggests code completions and entire functions.",
      icon: Code,
      rating: 4.8,
      pricing: "$10/month",
      features: ["Code Completion", "Multi-language", "IDE Integration", "Learning"],
      gradient: "bg-gradient-tech"
    },
    {
      name: "Cursor AI",
      category: "Development AI",
      description: "AI-first code editor with advanced code generation and editing capabilities.",
      icon: Code,
      rating: 4.7,
      pricing: "$20/month",
      features: ["AI Editor", "Code Generation", "Refactoring", "Debugging"],
      gradient: "bg-gradient-neural"
    },
    {
      name: "Replit Ghostwriter",
      category: "Development AI",
      description: "AI coding assistant integrated into the Replit online IDE environment.",
      icon: Bot,
      rating: 4.4,
      pricing: "$7/month",
      features: ["Online IDE", "Collaboration", "Deployment", "Learning"],
      gradient: "bg-gradient-data"
    },
    {
      name: "Tabnine",
      category: "Development AI",
      description: "AI code completion tool supporting multiple programming languages and IDEs.",
      icon: Zap,
      rating: 4.3,
      pricing: "$12/month",
      features: ["Multi-IDE", "Privacy", "Team Training", "Enterprise"],
      gradient: "bg-gradient-tech"
    },
    {
      name: "Amazon CodeWhisperer",
      category: "Development AI",
      description: "AI coding companion trained on billions of lines of code from open source.",
      icon: Database,
      rating: 4.2,
      pricing: "Free/Pro",
      features: ["AWS Integration", "Security Scanning", "Open Source", "Multi-language"],
      gradient: "bg-gradient-neural"
    },

    // Creative AI
    {
      name: "Midjourney",
      category: "Image Generation",
      description: "AI art generator creating stunning, artistic images from text descriptions.",
      icon: Image,
      rating: 4.9,
      pricing: "$10/month",
      features: ["Artistic Style", "High Quality", "Community", "Variations"],
      gradient: "bg-gradient-data"
    },
    {
      name: "DALL-E 3",
      category: "Image Generation",
      description: "OpenAI's advanced image generation model with improved prompt adherence.",
      icon: Image,
      rating: 4.7,
      pricing: "$20/month",
      features: ["Prompt Accuracy", "Safety", "Integration", "Quality"],
      gradient: "bg-gradient-tech"
    },
    {
      name: "Stable Diffusion",
      category: "Image Generation",
      description: "Open-source image generation model with extensive customization options.",
      icon: Image,
      rating: 4.6,
      pricing: "Free/Cloud",
      features: ["Open Source", "Customizable", "Local Running", "Community"],
      gradient: "bg-gradient-neural"
    },
    {
      name: "Adobe Firefly",
      category: "Creative AI",
      description: "AI creative suite integrated into Adobe products for design and content creation.",
      icon: Image,
      rating: 4.5,
      pricing: "$23/month",
      features: ["Adobe Integration", "Commercial Safe", "Design Tools", "Professional"],
      gradient: "bg-gradient-data"
    },
    {
      name: "Runway ML",
      category: "Video AI",
      description: "AI video generation and editing platform for creative professionals.",
      icon: Video,
      rating: 4.4,
      pricing: "$12/month",
      features: ["Video Generation", "Editing Tools", "Creative Suite", "Professional"],
      gradient: "bg-gradient-tech"
    },

    // Business AI
    {
      name: "Jasper AI",
      category: "Content AI",
      description: "AI writing assistant for marketing copy, blog posts, and business content.",
      icon: FileText,
      rating: 4.5,
      pricing: "$39/month",
      features: ["Marketing Copy", "Brand Voice", "Templates", "Team Collaboration"],
      gradient: "bg-gradient-neural"
    },
    {
      name: "Copy.ai",
      category: "Content AI",
      description: "AI copywriting tool for creating marketing content and sales copy.",
      icon: FileText,
      rating: 4.3,
      pricing: "$36/month",
      features: ["Sales Copy", "Marketing", "Templates", "Workflows"],
      gradient: "bg-gradient-data"
    },
    {
      name: "Notion AI",
      category: "Productivity AI",
      description: "AI assistant integrated into Notion for writing, summarizing, and organizing.",
      icon: FileText,
      rating: 4.4,
      pricing: "$10/month",
      features: ["Note Taking", "Organization", "Writing", "Integration"],
      gradient: "bg-gradient-tech"
    },
    {
      name: "Grammarly",
      category: "Writing AI",
      description: "AI writing assistant for grammar, style, and tone improvement.",
      icon: FileText,
      rating: 4.6,
      pricing: "$12/month",
      features: ["Grammar Check", "Style Guide", "Tone Detection", "Plagiarism"],
      gradient: "bg-gradient-neural"
    },
    {
      name: "Otter.ai",
      category: "Transcription AI",
      description: "AI meeting transcription and note-taking with real-time collaboration.",
      icon: MessageSquare,
      rating: 4.3,
      pricing: "$17/month",
      features: ["Meeting Notes", "Transcription", "Collaboration", "Integration"],
      gradient: "bg-gradient-data"
    },

    // Analytics AI
    {
      name: "Tableau AI",
      category: "Analytics AI",
      description: "AI-powered data visualization and business intelligence platform.",
      icon: BarChart,
      rating: 4.5,
      pricing: "$70/month",
      features: ["Data Visualization", "Business Intelligence", "Predictive Analytics", "Enterprise"],
      gradient: "bg-gradient-tech"
    },
    {
      name: "Power BI AI",
      category: "Analytics AI",
      description: "Microsoft's AI-enhanced business analytics and data visualization tool.",
      icon: BarChart,
      rating: 4.4,
      pricing: "$10/month",
      features: ["Microsoft Integration", "Data Analysis", "Reporting", "Cloud"],
      gradient: "bg-gradient-neural"
    },
    {
      name: "DataRobot",
      category: "Machine Learning",
      description: "Automated machine learning platform for building and deploying AI models.",
      icon: Bot,
      rating: 4.3,
      pricing: "Enterprise",
      features: ["AutoML", "Model Deployment", "Enterprise", "Governance"],
      gradient: "bg-gradient-data"
    },
    {
      name: "H2O.ai",
      category: "Machine Learning",
      description: "Open-source machine learning platform for data scientists and developers.",
      icon: Database,
      rating: 4.2,
      pricing: "Free/Enterprise",
      features: ["Open Source", "AutoML", "Scalable", "Enterprise"],
      gradient: "bg-gradient-tech"
    },

    // Specialized AI
    {
      name: "ElevenLabs",
      category: "Voice AI",
      description: "AI voice generation and cloning with realistic speech synthesis.",
      icon: Music,
      rating: 4.7,
      pricing: "$5/month",
      features: ["Voice Cloning", "Text-to-Speech", "Multilingual", "API"],
      gradient: "bg-gradient-neural"
    },
    {
      name: "Murf AI",
      category: "Voice AI",
      description: "AI voice generator for creating professional voiceovers and narrations.",
      icon: Music,
      rating: 4.4,
      pricing: "$13/month",
      features: ["Professional Voices", "Voiceover", "Multiple Languages", "Studio Quality"],
      gradient: "bg-gradient-data"
    },
    {
      name: "Synthesia",
      category: "Video AI",
      description: "AI video generation platform creating videos with AI avatars and voices.",
      icon: Video,
      rating: 4.3,
      pricing: "$30/month",
      features: ["AI Avatars", "Video Generation", "Multilingual", "Professional"],
      gradient: "bg-gradient-tech"
    },
    {
      name: "Loom AI",
      category: "Video AI",
      description: "AI-enhanced screen recording with automatic transcription and summaries.",
      icon: Video,
      rating: 4.2,
      pricing: "$8/month",
      features: ["Screen Recording", "Auto Transcription", "Summaries", "Sharing"],
      gradient: "bg-gradient-neural"
    },

    // Enterprise AI
    {
      name: "Salesforce Einstein",
      category: "CRM AI",
      description: "AI platform integrated into Salesforce for predictive analytics and automation.",
      icon: Zap,
      rating: 4.4,
      pricing: "Add-on",
      features: ["CRM Integration", "Predictive Analytics", "Automation", "Enterprise"],
      gradient: "bg-gradient-data"
    },
    {
      name: "HubSpot AI",
      category: "Marketing AI",
      description: "AI tools integrated into HubSpot for marketing automation and content creation.",
      icon: Zap,
      rating: 4.3,
      pricing: "Included",
      features: ["Marketing Automation", "Content Creation", "Lead Scoring", "Analytics"],
      gradient: "bg-gradient-tech"
    },
    {
      name: "Zendesk AI",
      category: "Customer Service AI",
      description: "AI-powered customer service platform with intelligent routing and responses.",
      icon: MessageSquare,
      rating: 4.2,
      pricing: "Add-on",
      features: ["Customer Service", "Intelligent Routing", "Auto Responses", "Analytics"],
      gradient: "bg-gradient-neural"
    },
    {
      name: "Intercom AI",
      category: "Customer Service AI",
      description: "Conversational AI platform for customer support and engagement.",
      icon: MessageSquare,
      rating: 4.1,
      pricing: "$39/month",
      features: ["Conversational AI", "Customer Support", "Engagement", "Automation"],
      gradient: "bg-gradient-data"
    },

    // Cloud AI Services
    {
      name: "AWS AI Services",
      category: "Cloud AI",
      description: "Comprehensive suite of AI and ML services on Amazon Web Services.",
      icon: Database,
      rating: 4.5,
      pricing: "Pay-per-use",
      features: ["Comprehensive Suite", "Scalable", "Enterprise", "Integration"],
      gradient: "bg-gradient-tech"
    },
    {
      name: "Google Cloud AI",
      category: "Cloud AI",
      description: "Google's AI and machine learning services for enterprise applications.",
      icon: Globe,
      rating: 4.4,
      pricing: "Pay-per-use",
      features: ["Google Integration", "ML Services", "Enterprise", "Scalable"],
      gradient: "bg-gradient-neural"
    },
    {
      name: "Azure AI Services",
      category: "Cloud AI",
      description: "Microsoft's comprehensive AI platform with cognitive services and ML tools.",
      icon: Cpu,
      rating: 4.3,
      pricing: "Pay-per-use",
      features: ["Microsoft Integration", "Cognitive Services", "Enterprise", "Hybrid"],
      gradient: "bg-gradient-data"
    },
    {
      name: "IBM Watson",
      category: "Enterprise AI",
      description: "Enterprise AI platform for business automation and decision making.",
      icon: Bot,
      rating: 4.1,
      pricing: "Enterprise",
      features: ["Enterprise Focus", "Business Automation", "Decision Making", "Industry Solutions"],
      gradient: "bg-gradient-tech"
    },

    // Emerging AI
    {
      name: "Character.AI",
      category: "Conversational AI",
      description: "Platform for creating and chatting with AI characters with distinct personalities.",
      icon: MessageSquare,
      rating: 4.2,
      pricing: "$10/month",
      features: ["Character Creation", "Personality", "Entertainment", "Community"],
      gradient: "bg-gradient-neural"
    },
    {
      name: "Replika",
      category: "Companion AI",
      description: "AI companion designed for meaningful conversations and emotional support.",
      icon: Brain,
      rating: 4.0,
      pricing: "$20/month",
      features: ["Emotional Support", "Companion", "Personal Growth", "Privacy"],
      gradient: "bg-gradient-data"
    },
    {
      name: "Poe by Quora",
      category: "AI Aggregator",
      description: "Platform providing access to multiple AI models in one interface.",
      icon: Globe,
      rating: 4.1,
      pricing: "$20/month",
      features: ["Multiple Models", "Single Interface", "Comparison", "Accessibility"],
      gradient: "bg-gradient-tech"
    },
    {
      name: "Claude by Anthropic",
      category: "Research AI",
      description: "Advanced AI assistant focused on safety, helpfulness, and honesty.",
      icon: Brain,
      rating: 4.6,
      pricing: "$20/month",
      features: ["Safety Focus", "Research Grade", "Long Context", "Reasoning"],
      gradient: "bg-gradient-neural"
    },

    // Specialized Tools
    {
      name: "Gamma",
      category: "Presentation AI",
      description: "AI-powered presentation creation tool with automatic design and content.",
      icon: FileText,
      rating: 4.3,
      pricing: "$10/month",
      features: ["Auto Design", "Content Generation", "Templates", "Collaboration"],
      gradient: "bg-gradient-data"
    },
    {
      name: "Beautiful.AI",
      category: "Presentation AI",
      description: "AI presentation software with intelligent design assistance.",
      icon: FileText,
      rating: 4.2,
      pricing: "$12/month",
      features: ["Intelligent Design", "Templates", "Collaboration", "Brand Consistency"],
      gradient: "bg-gradient-tech"
    },
    {
      name: "Tome",
      category: "Storytelling AI",
      description: "AI storytelling platform for creating interactive presentations and narratives.",
      icon: FileText,
      rating: 4.1,
      pricing: "$10/month",
      features: ["Interactive Stories", "AI Generation", "Multimedia", "Sharing"],
      gradient: "bg-gradient-neural"
    },
    {
      name: "Descript",
      category: "Audio/Video AI",
      description: "AI-powered audio and video editing with text-based editing interface.",
      icon: Video,
      rating: 4.4,
      pricing: "$12/month",
      features: ["Text-based Editing", "Transcription", "Voice Cloning", "Collaboration"],
      gradient: "bg-gradient-data"
    },

    // Research & Development
    {
      name: "Hugging Face",
      category: "AI Platform",
      description: "Open-source platform for machine learning models and datasets.",
      icon: Bot,
      rating: 4.6,
      pricing: "Free/Pro",
      features: ["Open Source", "Model Hub", "Community", "Research"],
      gradient: "bg-gradient-tech"
    },
    {
      name: "Cohere",
      category: "Language AI",
      description: "Enterprise-focused language AI platform for building applications.",
      icon: MessageSquare,
      rating: 4.2,
      pricing: "API Pricing",
      features: ["Enterprise Focus", "Language Models", "API First", "Customization"],
      gradient: "bg-gradient-neural"
    },
    {
      name: "AI21 Labs",
      category: "Language AI",
      description: "Advanced language models for reading comprehension and text generation.",
      icon: FileText,
      rating: 4.1,
      pricing: "API Pricing",
      features: ["Reading Comprehension", "Text Generation", "Research Grade", "API"],
      gradient: "bg-gradient-data"
    },
    {
      name: "Stability AI",
      category: "Generative AI",
      description: "Open-source generative AI company behind Stable Diffusion and other models.",
      icon: Image,
      rating: 4.3,
      pricing: "Free/API",
      features: ["Open Source", "Generative Models", "Community", "Research"],
      gradient: "bg-gradient-tech"
    }
  ];

  const categories = [...new Set(aiTools.map(tool => tool.category))];

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col items-center w-full overflow-x-hidden">
      {/* Header */}
      <header className="w-full px-6 pt-6 pb-4 flex justify-between items-start relative">
        <Link to="/" className="flex items-center gap-2 text-black hover:text-bank-neural transition-smooth relative z-40">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-semibold font-plus-jakarta uppercase tracking-tight">Back to Home</span>
        </Link>
        
        <div className="absolute w-full inset-[-32px] p-12 z-30">
          <div className="text-black text-[120px] xl:text-[180px] font-semibold uppercase leading-[0.8] opacity-10">
            <div>TECH</div>
            <div>NOLOGY</div>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-1 relative z-40">
          <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">AI Tools:</div>
          <div className="text-black text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">{aiTools.length} Platforms</div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="w-full px-6 pt-[5rem] pb-12 flex flex-col items-center">
        <div className="w-full max-w-6xl flex flex-col items-center gap-12">
          <div className="text-center">
            <h1 className="text-black text-6xl xl:text-8xl font-semibold uppercase leading-tight mb-6">
              AI Technology
            </h1>
            <p className="text-black/60 text-xl font-plus-jakarta max-w-3xl">
              Comprehensive suite of artificial intelligence tools and platforms powering the next generation 
              of human-machine collaboration and cognitive enhancement.
            </p>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-bank-neural" />
              <span className="text-black text-sm font-semibold font-plus-jakarta uppercase tracking-tight">{aiTools.length} AI Tools</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-bank-neural" />
              <span className="text-black text-sm font-semibold font-plus-jakarta uppercase tracking-tight">{categories.length} Categories</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-bank-neural" />
              <span className="text-black text-sm font-semibold font-plus-jakarta uppercase tracking-tight">Global Coverage</span>
            </div>
          </div>
        </div>
      </section>

      {/* AI Tools Grid */}
      <section className="w-full px-6 pb-20 flex flex-col items-center">
        <div className="w-full max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {aiTools.map((tool, index) => {
              const IconComponent = tool.icon;
              return (
                <Card key={index} className="bg-white border border-black/10 hover:shadow-neural transition-smooth group">
                  <div className="p-6 space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className={`w-12 h-12 ${tool.gradient} rounded-lg flex items-center justify-center group-hover:animate-pulse-glow`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-semibold text-black">{tool.rating}</span>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-black">{tool.name}</h3>
                        <ExternalLink className="w-4 h-4 text-black/40 group-hover:text-bank-neural transition-smooth" />
                      </div>
                      <Badge variant="outline" className="text-xs font-plus-jakarta uppercase tracking-tight">
                        {tool.category}
                      </Badge>
                      <p className="text-sm text-black/60 leading-relaxed">{tool.description}</p>
                    </div>
                    
                    {/* Features */}
                    <div className="space-y-2">
                      <div className="text-xs font-semibold font-plus-jakarta uppercase tracking-tight text-black/60">Key Features</div>
                      <div className="flex flex-wrap gap-1">
                        {tool.features.map((feature, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-black/10">
                      <div className="text-sm font-semibold text-black">{tool.pricing}</div>
                      <Button size="sm" className="bg-black text-neutral-50 hover:bg-gradient-neural transition-smooth">
                        Explore
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology Philosophy */}
      <section className="w-full px-6 py-20 bg-black">
        <div className="w-full max-w-4xl mx-auto text-center">
          <h2 className="text-neutral-50 text-4xl xl:text-6xl font-semibold uppercase leading-tight mb-8">
            Technology Vision
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-neural rounded-full flex items-center justify-center mx-auto animate-pulse-glow">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">AI Integration</h3>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                Seamlessly integrate AI capabilities into every aspect of human workflow and decision-making.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-data rounded-full flex items-center justify-center mx-auto animate-pulse-glow" style={{animationDelay: '0.5s'}}>
                <Database className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">Data Synthesis</h3>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                Transform raw data into actionable intelligence through advanced AI processing and analysis.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-tech rounded-full flex items-center justify-center mx-auto animate-pulse-glow" style={{animationDelay: '1s'}}>
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">Cognitive Amplification</h3>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                Amplify human cognitive abilities through AI-powered tools and interfaces.
              </p>
            </div>
          </div>
          
          <blockquote className="text-neutral-50 text-2xl font-semibold italic leading-relaxed">
            "Technology is not just a tool, it's the extension of human consciousness into the digital realm."
          </blockquote>
          <cite className="text-neutral-50/60 text-sm font-plus-jakarta uppercase tracking-tight mt-4 block">
            — BANK Corporation Technology Division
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
              <Link to="/research" className="text-black hover:text-bank-neural text-sm font-semibold font-plus-jakarta uppercase tracking-tight transition-smooth">Research</Link>
              <Link to="/technology" className="text-bank-neural text-sm font-semibold font-plus-jakarta uppercase tracking-tight">Technology</Link>
              <Link to="/innovation" className="text-black hover:text-bank-neural text-sm font-semibold font-plus-jakarta uppercase tracking-tight transition-smooth">Innovation</Link>
              <Link to="/staff" className="text-black hover:text-bank-neural text-sm font-semibold font-plus-jakarta uppercase tracking-tight transition-smooth">Staff</Link>
            </nav>
          </div>
          <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase tracking-tight">
            2026 © BANK Corporation Technology Division
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Technology;