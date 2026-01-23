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
      nameEn: "Michael Thompson",
      position: "Chief AI Officer",
      positionJa: "最高AI責任者",
      specialization: "Large Language Models (LLM)",
      specializationJa: "大規模言語モデル",
      image: "/images/20260123-9cc3b470ffa3458e80c5f688191f1718-attachment.jpg",
      experience: "8年",
      experienceEn: "8 years",
      education: "Ph.D. in Computer Science, Stanford University",
      educationEn: "Ph.D. in Computer Science, Stanford University",
      achievements: [
        "GPT-4レベルのマルチモーダルLLMを開発",
        "NeurIPS 2023 最優秀論文賞受賞",
        "特許取得18件"
      ],
      achievementsEn: [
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
      nameEn: "Sarah Johnson",
      position: "Video AI Lead Engineer",
      positionJa: "映像AI主任エンジニア",
      specialization: "Video Generation & Auto AI",
      specializationJa: "映像生成・自動AI",
      image: "/images/staff_yuki_sato_20260123_183519.png",
      experience: "6年",
      experienceEn: "6 years",
      education: "M.S. in Computer Science, MIT",
      educationEn: "M.S. in Computer Science, MIT",
      achievements: [
        "リアルタイム映像生成AIシステム構築",
        "CVPR 2024 最優秀論文賞",
        "映像AI特許12件"
      ],
      achievementsEn: [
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
      nameEn: "David Chen",
      position: "Generative AI Research Director",
      positionJa: "生成AI研究ディレクター",
      specialization: "Multimodal Generative AI",
      specializationJa: "マルチモーダル生成AI",
      image: "/images/20260123-81a4c01c3e9b416aa2c5c118493221bc-attachment.jpg",
      experience: "10年",
      experienceEn: "10 years",
      education: "Ph.D. in Computer Science, Stanford University",
      educationEn: "Ph.D. in Computer Science, Stanford University",
      achievements: [
        "世界初のマルチモーダル統合AI開発",
        "Nature AI論文掲載 (2023)",
        "生成AI分野の国際会議基調講演20回"
      ],
      achievementsEn: [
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
      nameEn: "Emily Rodriguez",
      position: "Audio AI Senior Engineer",
      positionJa: "音響AI上級エンジニア",
      specialization: "Audio Generation & Speech AI",
      specializationJa: "音声生成・音響AI",
      image: "/images/staff_mei_chen_20260123_183520.png",
      experience: "7年",
      experienceEn: "7 years",
      education: "Ph.D. in Machine Learning, MIT",
      educationEn: "Ph.D. in Machine Learning, MIT",
      achievements: [
        "人間レベルの音声合成AI開発",
        "ICASSP 2024 技術革新賞",
        "音声AI特許18件"
      ],
      achievementsEn: [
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
      nameEn: "James Wilson",
      position: "Neural Interface Engineer",
      positionJa: "神経インターフェースエンジニア",
      specialization: "Brain-Computer Interface AI",
      specializationJa: "脳コンピュータインターフェースAI",
      image: "/images/staff_kenji_nakamura_20260123_183520.png",
      experience: "5年",
      experienceEn: "5 years",
      education: "Ph.D. in Neuroscience, Stanford University",
      educationEn: "Ph.D. in Neuroscience, Stanford University",
      achievements: [
        "脳波リアルタイム解析AIシステム構築",
        "IEEE Brain-AI 2023 最優秀賞",
        "BCI技術特許8件"
      ],
      achievementsEn: [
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
      nameEn: "Jessica Kim",
      position: "Computer Vision Lead",
      positionJa: "コンピュータビジョンリード",
      specialization: "Advanced Vision AI",
      specializationJa: "先進視覚AI",
      image: "/images/staff_sophia_kim_20260123_183520.png",
      experience: "6年",
      experienceEn: "6 years",
      education: "Ph.D. in Computer Vision, MIT",
      educationEn: "Ph.D. in Computer Vision, MIT",
      achievements: [
        "超高精度物体認識AI開発 (99.8%)",
        "ICCV 2023 最優秀論文賞",
        "視覚AI特許14件"
      ],
      achievementsEn: [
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
      nameEn: "Robert Davis",
      position: "Machine Learning Engineer",
      positionJa: "機械学習エンジニア",
      specialization: "Reinforcement Learning AI",
      specializationJa: "強化学習AI",
      image: "/images/staff_ryota_ishida_20260123_183521.png",
      experience: "4年",
      experienceEn: "4 years",
      education: "M.S. in Computer Science, Stanford University",
      educationEn: "M.S. in Computer Science, Stanford University",
      achievements: [
        "自律型AI意思決定システム開発",
        "NeurIPS 2023 論文採択",
        "強化学習特許6件"
      ],
      achievementsEn: [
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
      nameEn: "Amanda Miller",
      position: "AI Ethics & Safety Engineer",
      positionJa: "AI倫理・安全性エンジニア",
      specialization: "AI Safety & Alignment",
      specializationJa: "AI安全性・アライメント",
      image: "/images/staff_anna_petrov_20260123_183519.png",
      experience: "5年",
      experienceEn: "5 years",
      education: "Ph.D. in AI Ethics, Stanford University",
      educationEn: "Ph.D. in AI Ethics, Stanford University",
      achievements: [
        "AI安全性評価フレームワーク構築",
        "AI Ethics Journal 編集委員",
        "AI安全性ガイドライン国際標準化"
      ],
      achievementsEn: [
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
      nameEn: "Christopher Brown",
      position: "AI Infrastructure Architect",
      positionJa: "AIインフラアーキテクト",
      specialization: "Distributed AI Systems",
      specializationJa: "分散AIシステム",
      image: "/images/20260123-23eb8e8ed8144fdb914e15986895f46b-attachment.jpg",
      experience: "12年",
      experienceEn: "12 years",
      education: "Ph.D. in Distributed Systems, MIT",
      educationEn: "Ph.D. in Distributed Systems, MIT",
      achievements: [
        "ペタスケールAI計算基盤構築",
        "分散AI処理効率98%達成",
        "クラウドAI特許22件"
      ],
      achievementsEn: [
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
      nameEn: "Nicole Garcia",
      position: "Quantum AI Research Scientist",
      positionJa: "量子AI研究科学者",
      specialization: "Quantum Machine Learning",
      specializationJa: "量子機械学習",
      image: "/images/staff_elena_rodriguez_20260123_183519.png",
      experience: "7年",
      experienceEn: "7 years",
      education: "Ph.D. in Quantum Information, MIT",
      educationEn: "Ph.D. in Quantum Information, MIT",
      achievements: [
        "量子AI加速アルゴリズム開発",
        "Nature Quantum Information 論文掲載",
        "量子AI特許10件"
      ],
      achievementsEn: [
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
    <div className="min-h-screen bg-neutral-50 flex flex-col items-center min-w-[1000px]">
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
            <div className="text-black/60 text-xl font-plus-jakarta max-w-4xl space-y-4">
              <p>
                スタンフォード大学とMITを中心とした世界最高峰のAIエンジニアチームが、
                人類の可能性を解き放つ革新的な技術を開発しています。
              </p>
              <p className="text-sm italic">
                Our world-class AI engineering team from Stanford and MIT develops innovative technologies 
                that unlock human potential across LLM, Video AI, Generative AI, and Audio AI fields.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 w-full max-w-4xl">
            <div className="text-center">
              <div className="text-3xl font-bold text-bank-neural mb-2">10</div>
              <div className="text-sm font-plus-jakarta uppercase tracking-tight text-black/60">AI Experts</div>
              <div className="text-xs text-black/40">AI専門家</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-bank-neural mb-2">150+</div>
              <div className="text-sm font-plus-jakarta uppercase tracking-tight text-black/60">Patents</div>
              <div className="text-xs text-black/40">特許取得数</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-bank-neural mb-2">8</div>
              <div className="text-sm font-plus-jakarta uppercase tracking-tight text-black/60">AI Specializations</div>
              <div className="text-xs text-black/40">AI専門分野</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-bank-neural mb-2">50+</div>
              <div className="text-sm font-plus-jakarta uppercase tracking-tight text-black/60">Awards</div>
              <div className="text-xs text-black/40">受賞歴</div>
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
                        <div className="text-xs text-black/60">{member.positionJa}</div>
                      </div>
                      <Badge className="bg-black/5 text-black border-black/10 text-xs">
                        {member.specialization}
                      </Badge>
                    </div>
                  </div>

                  {/* Experience & Education */}
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <div className="text-xs font-semibold font-plus-jakarta uppercase tracking-tight text-black/60 mb-1">Experience / 経験</div>
                      <div className="text-sm text-black">{member.experience} / {member.experienceEn}</div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold font-plus-jakarta uppercase tracking-tight text-black/60 mb-1">Education / 学歴</div>
                      <div className="text-sm text-black leading-relaxed">{member.education}</div>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div>
                    <div className="text-xs font-semibold font-plus-jakarta uppercase tracking-tight text-black/60 mb-2">Key Achievements / 主要実績</div>
                    <div className="space-y-2">
                      {member.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <Award className="w-3 h-3 text-bank-neural flex-shrink-0 mt-0.5" />
                          <div>
                            <div className="text-sm text-black">{achievement}</div>
                            <div className="text-xs text-black/60 italic">{member.achievementsEn[idx]}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Skills */}
                  <div>
                    <div className="text-xs font-semibold font-plus-jakarta uppercase tracking-tight text-black/60 mb-2">Technical Skills / 技術スキル</div>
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
              <h3 className="text-neutral-50 text-xl font-semibold">革新的思考</h3>
              <h4 className="text-neutral-50/60 text-sm">Innovative Thinking</h4>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                スタンフォードとMITの最先端研究を基盤とした革新的なAI技術の開発に挑戦し続けます。
              </p>
              <p className="text-neutral-50/40 text-xs italic">
                Continuously challenging to develop innovative AI technologies based on cutting-edge research from Stanford and MIT.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-data rounded-full flex items-center justify-center mx-auto animate-pulse-glow" style={{animationDelay: '0.5s'}}>
                <Code className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">技術的卓越性</h3>
              <h4 className="text-neutral-50/60 text-sm">Technical Excellence</h4>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                世界最高水準の技術力で、人類の可能性を拡張するAIシステムを構築します。
              </p>
              <p className="text-neutral-50/40 text-xs italic">
                Building AI systems that expand human potential with world-class technical capabilities.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-tech rounded-full flex items-center justify-center mx-auto animate-pulse-glow" style={{animationDelay: '1s'}}>
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">社会的インパクト</h3>
              <h4 className="text-neutral-50/60 text-sm">Social Impact</h4>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                AI技術を通じて社会課題を解決し、人類全体の進歩に貢献します。
              </p>
              <p className="text-neutral-50/40 text-xs italic">
                Solving social issues through AI technology and contributing to the progress of all humanity.
              </p>
            </div>
          </div>
          
          <blockquote className="text-neutral-50 text-2xl font-semibold leading-relaxed mb-2">
            「私たちは単なるエンジニアではない—人類の未来を創造する革新者である。」
          </blockquote>
          <blockquote className="text-neutral-50/60 text-lg italic leading-relaxed mb-6">
            "We are not just engineers—we are innovators creating the future of humanity."
          </blockquote>
          <cite className="text-neutral-50/60 text-sm font-plus-jakarta uppercase tracking-tight block">
            — BANK Corporation Engineering Team
          </cite>
          
          <div className="mt-12 p-8 bg-gradient-neural rounded-lg">
            <div className="text-white text-lg font-semibold mb-2">Join Our Team</div>
            <div className="text-white/80 text-sm mb-4">チームに参加しませんか？</div>
            <div className="text-white/80 text-sm font-plus-jakarta mb-6">
              世界を変えるAI技術の開発に参加し、人類の可能性を共に解き放ちましょう。
            </div>
            <div className="text-white/60 text-xs italic mb-6">
              Join us in developing AI technologies that change the world and unlock human potential together.
            </div>
            <Button className="bg-white text-black hover:bg-neutral-200 transition-smooth">
              採用情報を見る / View Careers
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