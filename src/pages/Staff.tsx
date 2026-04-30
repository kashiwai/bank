import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Github, Linkedin, Mail, Award, Code, Brain, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const Staff = () => {
  const staffMembers = [
    {
      id: 1,
      name: "Michael Thompson",
      position: "Chief AI Officer",
      specialization: "Large Language Models (LLM)",
      image: "/images/20260123-9cc3b470ffa3458e80c5f688191f1718-attachment.jpg",
      experience: "8 years",
      education: "Ph.D. in Computer Science, Stanford University",
      achievements: [
        "Developed GPT-4 level multimodal LLM",
        "NeurIPS 2023 Best Paper Award",
        "18 patents acquired"
      ],
      skills: ["Transformer Architecture", "Neural Networks", "Python", "PyTorch", "CUDA"],
      email: "m.thompson@bank-corp.com",
      github: "michael-thompson-ai",
      linkedin: "michael-thompson-llm"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      position: "Video AI Lead Engineer",
      specialization: "Video Generation & Auto AI",
      image: "/images/staff_yuki_sato_20260123_183519.png",
      experience: "6 years",
      education: "M.S. in Computer Science, MIT",
      achievements: [
        "Built real-time video generation AI system",
        "CVPR 2024 Best Paper Award",
        "12 video AI patents"
      ],
      skills: ["Computer Vision", "GANs", "Diffusion Models", "TensorFlow", "OpenCV"],
      email: "s.johnson@bank-corp.com",
      github: "sarah-johnson-video",
      linkedin: "sarah-johnson-videoai"
    },
    {
      id: 3,
      name: "David Chen",
      position: "Generative AI Research Director",
      specialization: "Multimodal Generative AI",
      image: "/images/20260123-81a4c01c3e9b416aa2c5c118493221bc-attachment.jpg",
      experience: "10 years",
      education: "Ph.D. in Computer Science, Stanford University",
      achievements: [
        "Developed world's first multimodal integrated AI",
        "Published in Nature AI (2023)",
        "20 keynote speeches at international conferences"
      ],
      skills: ["Multimodal AI", "Stable Diffusion", "CLIP", "JAX", "Research Leadership"],
      email: "d.chen@bank-corp.com",
      github: "david-chen-gen",
      linkedin: "david-chen-genai"
    },
    {
      id: 4,
      name: "Emily Rodriguez",
      position: "Audio AI Senior Engineer",
      specialization: "Audio Generation & Speech AI",
      image: "/images/staff_mei_chen_20260123_183520.png",
      experience: "7 years",
      education: "Ph.D. in Machine Learning, MIT",
      achievements: [
        "Developed human-level speech synthesis AI",
        "ICASSP 2024 Technical Innovation Award",
        "18 audio AI patents"
      ],
      skills: ["Speech Synthesis", "Audio Processing", "WaveNet", "Tacotron", "PyTorch Audio"],
      email: "e.rodriguez@bank-corp.com",
      github: "emily-rodriguez-audio",
      linkedin: "emily-rodriguez-audioai"
    },
    {
      id: 5,
      name: "James Wilson",
      position: "Neural Interface Engineer",
      specialization: "Brain-Computer Interface AI",
      image: "/images/staff_kenji_nakamura_20260123_183520.png",
      experience: "5 years",
      education: "Ph.D. in Neuroscience, Stanford University",
      achievements: [
        "Built real-time EEG analysis AI system",
        "IEEE Brain-AI 2023 Best Award",
        "8 BCI technology patents"
      ],
      skills: ["Neuroscience", "Signal Processing", "Brain Decoding", "Real-time AI", "MATLAB"],
      email: "j.wilson@bank-corp.com",
      github: "james-wilson-bci",
      linkedin: "james-wilson-neural"
    },
    {
      id: 6,
      name: "Jessica Kim",
      position: "Computer Vision Lead",
      specialization: "Advanced Vision AI",
      image: "/images/staff_sophia_kim_20260123_183520.png",
      experience: "6 years",
      education: "Ph.D. in Computer Vision, MIT",
      achievements: [
        "Developed ultra-high precision object recognition AI (99.8%)",
        "ICCV 2023 Best Paper Award",
        "14 vision AI patents"
      ],
      skills: ["Object Detection", "Semantic Segmentation", "YOLO", "Vision Transformers", "CUDA"],
      email: "j.kim@bank-corp.com",
      github: "jessica-kim-vision",
      linkedin: "jessica-kim-cv"
    },
    {
      id: 7,
      name: "Robert Davis",
      position: "Machine Learning Engineer",
      specialization: "Reinforcement Learning AI",
      image: "/images/staff_ryota_ishida_20260123_183521.png",
      experience: "4 years",
      education: "M.S. in Computer Science, Stanford University",
      achievements: [
        "Developed autonomous AI decision-making system",
        "NeurIPS 2023 paper accepted",
        "6 reinforcement learning patents"
      ],
      skills: ["Deep RL", "Multi-Agent Systems", "PPO", "DQN", "Gymnasium"],
      email: "r.davis@bank-corp.com",
      github: "robert-davis-rl",
      linkedin: "robert-davis-ml"
    },
    {
      id: 8,
      name: "Amanda Miller",
      position: "AI Ethics & Safety Engineer",
      specialization: "AI Safety & Alignment",
      image: "/images/staff_anna_petrov_20260123_183519.png",
      experience: "5 years",
      education: "Ph.D. in AI Ethics, Stanford University",
      achievements: [
        "Built AI safety evaluation framework",
        "Editorial board of AI Ethics Journal",
        "International standardization of AI safety guidelines"
      ],
      skills: ["AI Safety", "Ethical AI", "Bias Detection", "Interpretability", "Governance"],
      email: "a.miller@bank-corp.com",
      github: "amanda-miller-safety",
      linkedin: "amanda-miller-ethics"
    },
    {
      id: 9,
      name: "Christopher Brown",
      position: "AI Infrastructure Architect",
      specialization: "Distributed AI Systems",
      image: "/images/20260123-23eb8e8ed8144fdb914e15986895f46b-attachment.jpg",
      experience: "12 years",
      education: "Ph.D. in Distributed Systems, MIT",
      achievements: [
        "Built petascale AI computing infrastructure",
        "Achieved 98% distributed AI processing efficiency",
        "22 cloud AI patents"
      ],
      skills: ["Kubernetes", "Distributed Computing", "MLOps", "Cloud Architecture", "Docker"],
      email: "c.brown@bank-corp.com",
      github: "christopher-brown-infra",
      linkedin: "christopher-brown-arch"
    },
    {
      id: 10,
      name: "Nicole Garcia",
      position: "Quantum AI Research Scientist",
      specialization: "Quantum Machine Learning",
      image: "/images/staff_elena_rodriguez_20260123_183519.png",
      experience: "7 years",
      education: "Ph.D. in Quantum Information, MIT",
      achievements: [
        "Developed quantum AI acceleration algorithms",
        "Published in Nature Quantum Information",
        "10 quantum AI patents"
      ],
      skills: ["Quantum Computing", "Quantum ML", "Qiskit", "Cirq", "Quantum Algorithms"],
      email: "n.garcia@bank-corp.com",
      github: "nicole-garcia-quantum",
      linkedin: "nicole-garcia-qai"
    }
  ];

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
            <div>STAFF</div>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-1 relative z-40">
          <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Team:</div>
          <div className="text-black text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">AI Engineers</div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="w-full px-6 pt-[5rem] pb-12 flex flex-col items-center">
        <div className="w-full max-w-6xl flex flex-col items-center gap-12">
          <div className="text-center">
            <h1 className="text-black text-6xl xl:text-8xl font-semibold uppercase leading-tight mb-6">
              OUR TEAM
            </h1>
            
            {/* Japanese Philosophy Message */}
            <div className="bg-black p-8 rounded-lg mb-8 max-w-4xl">
              <div className="text-neutral-50 text-xl font-semibold leading-relaxed mb-2">
                失敗も成功のうち。失敗をいっぱいする会社なので成功もでかい。
              </div>
              <div className="text-neutral-50 text-xl font-semibold leading-relaxed">
                それを理解してくれるパートナーと仕事をします。
              </div>
            </div>
            
            <div className="text-black/60 text-xl font-plus-jakarta max-w-4xl space-y-4">
              <p>
                Our world-class AI engineering team from Stanford and MIT develops innovative technologies 
                that unlock human potential across LLM, Video AI, Generative AI, and Audio AI fields.
              </p>
              <p className="text-sm">
                We embrace failure as part of success. The more we fail, the bigger we succeed. 
                We work with partners who understand this philosophy.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 w-full max-w-4xl">
            <div className="text-center">
              <div className="text-3xl font-bold text-bank-neural mb-2">10</div>
              <div className="text-sm font-plus-jakarta uppercase tracking-tight text-black/60">AI Experts</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-bank-neural mb-2">150+</div>
              <div className="text-sm font-plus-jakarta uppercase tracking-tight text-black/60">Patents</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-bank-neural mb-2">8</div>
              <div className="text-sm font-plus-jakarta uppercase tracking-tight text-black/60">AI Specializations</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-bank-neural mb-2">50+</div>
              <div className="text-sm font-plus-jakarta uppercase tracking-tight text-black/60">Awards</div>
            </div>
          </div>
        </div>
      </section>

      {/* Staff Grid */}
      <section className="w-full px-6 py-16">
        <div className="w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {staffMembers.map((member) => (
              <Card key={member.id} className="bg-white border border-black/10 overflow-hidden hover:shadow-neural transition-smooth">
                <div className="p-8 space-y-6">
                  {/* Profile Header */}
                  <div className="flex items-start gap-6">
                    <div className="w-24 h-24 rounded-lg overflow-hidden bg-gradient-neural flex-shrink-0">
                      <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 space-y-2">
                      <h3 className="text-xl font-semibold text-black">{member.name}</h3>
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-bank-neural">{member.position}</div>
                      </div>
                      <Badge className="bg-black/5 text-black border-black/10 text-xs">
                        {member.specialization}
                      </Badge>
                    </div>
                  </div>

                  {/* Experience & Education */}
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <div className="text-xs font-semibold font-plus-jakarta uppercase tracking-tight text-black/60 mb-1">Experience</div>
                      <div className="text-sm text-black">{member.experience}</div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold font-plus-jakarta uppercase tracking-tight text-black/60 mb-1">Education</div>
                      <div className="text-sm text-black leading-relaxed">{member.education}</div>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div>
                    <div className="text-xs font-semibold font-plus-jakarta uppercase tracking-tight text-black/60 mb-2">Key Achievements</div>
                    <div className="space-y-2">
                      {member.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <Award className="w-3 h-3 text-bank-neural flex-shrink-0 mt-0.5" />
                          <div className="text-sm text-black">{achievement}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Skills */}
                  <div>
                    <div className="text-xs font-semibold font-plus-jakarta uppercase tracking-tight text-black/60 mb-2">Technical Skills</div>
                    <div className="flex flex-wrap gap-2">
                      {member.skills.map((skill, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Contact */}
                  <div className="flex items-center gap-4 pt-4 border-t border-black/10">
                    <a 
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-1 text-black hover:text-bank-neural transition-smooth"
                    >
                      <Mail className="w-4 h-4" />
                      <span className="text-xs">Email</span>
                    </a>
                    <a 
                      href={`https://github.com/${member.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-black hover:text-bank-neural transition-smooth"
                    >
                      <Github className="w-4 h-4" />
                      <span className="text-xs">GitHub</span>
                    </a>
                    <a 
                      href={`https://linkedin.com/in/${member.linkedin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-black hover:text-bank-neural transition-smooth"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span className="text-xs">LinkedIn</span>
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Vision */}
      <section className="w-full px-6 py-20 bg-black">
        <div className="w-full max-w-4xl mx-auto text-center">
          <h2 className="text-neutral-50 text-4xl xl:text-6xl font-semibold uppercase leading-tight mb-8">
            TEAM VISION
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-neural rounded-full flex items-center justify-center mx-auto animate-pulse-glow">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">Innovative Thinking</h3>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                Continuously challenging to develop innovative AI technologies based on cutting-edge research from Stanford and MIT.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-data rounded-full flex items-center justify-center mx-auto animate-pulse-glow" style={{animationDelay: '0.5s'}}>
                <Code className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">Technical Excellence</h3>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                Building AI systems that expand human potential with world-class technical capabilities.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-tech rounded-full flex items-center justify-center mx-auto animate-pulse-glow" style={{animationDelay: '1s'}}>
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">Social Impact</h3>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                Solving social issues through AI technology and contributing to the progress of all humanity.
              </p>
            </div>
          </div>
          
          <blockquote className="text-neutral-50 text-2xl font-semibold leading-relaxed mb-6">
            "We are not just engineers—we are innovators creating the future of humanity."
          </blockquote>
          <cite className="text-neutral-50/60 text-sm font-plus-jakarta uppercase tracking-tight block mb-8">
            — BANK Corporation Engineering Team
          </cite>
          
          <div className="mt-12 p-8 bg-gradient-neural rounded-lg">
            <div className="text-white text-lg font-semibold mb-2">Join Our Team</div>
            <div className="text-white/80 text-sm font-plus-jakarta mb-6">
              Join us in developing AI technologies that change the world and unlock human potential together. 
              We seek partners who understand that failure is part of the journey to extraordinary success.
            </div>
            <Button className="bg-white text-black hover:bg-neutral-200 transition-smooth">
              View Careers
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
              <Link to="/innovation" className="text-black hover:text-bank-neural text-sm font-semibold font-plus-jakarta uppercase tracking-tight transition-smooth">Innovation</Link>
              <Link to="/staff" className="text-bank-neural text-sm font-semibold font-plus-jakarta uppercase tracking-tight">Staff</Link>
            </nav>
          </div>
          <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase tracking-tight">
            2026 © BANK Corporation Engineering Team
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Staff;