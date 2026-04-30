import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, ArrowLeft, Server, Shield, Clock, Users, Cpu, Database, Globe, Bot, CheckCircle, XCircle, TrendingUp, Wrench, AlertTriangle, BarChart } from "lucide-react";
import { Link } from "react-router-dom";

const Innovation = () => {
  const currentProblems = [
    {
      title: "手動サーバー監視",
      titleEn: "Manual Server Monitoring",
      description: "ITチームは時間の60%を手動でのサーバー状態、ログ、パフォーマンス指標の確認に費やしています。",
      descriptionEn: "IT teams spend 60% of their time manually checking server status, logs, and performance metrics.",
      impact: "高",
      impactEn: "High",
      frequency: "毎日",
      frequencyEn: "Daily",
      cost: "$2.5M/年",
      costEn: "$2.5M/year",
      icon: Server
    },
    {
      title: "リアクティブメンテナンス",
      titleEn: "Reactive Maintenance",
      description: "システムが予期せず故障し、予防可能だったダウンタイムと緊急修理が発生しています。",
      descriptionEn: "Systems fail unexpectedly, causing downtime and emergency fixes that could be prevented.",
      impact: "重大",
      impactEn: "Critical",
      frequency: "毎週",
      frequencyEn: "Weekly",
      cost: "$5.2M/年",
      costEn: "$5.2M/year",
      icon: AlertTriangle
    },
    {
      title: "デプロイメントでのヒューマンエラー",
      titleEn: "Human Error in Deployments",
      description: "手動デプロイメントが設定エラー、ロールバック、サービス中断を引き起こしています。",
      descriptionEn: "Manual deployments lead to configuration errors, rollbacks, and service interruptions.",
      impact: "高",
      impactEn: "High",
      frequency: "毎月",
      frequencyEn: "Monthly",
      cost: "$1.8M/年",
      costEn: "$1.8M/year",
      icon: XCircle
    },
    {
      title: "インシデント対応の遅延",
      titleEn: "Slow Incident Response",
      description: "手動診断と調整により、平均インシデント解決時間が4-6時間かかっています。",
      descriptionEn: "Average incident resolution time is 4-6 hours due to manual diagnosis and coordination.",
      impact: "重大",
      impactEn: "Critical",
      frequency: "毎週",
      frequencyEn: "Weekly",
      cost: "$3.1M/年",
      costEn: "$3.1M/year",
      icon: Clock
    },
    {
      title: "リソースの無駄",
      titleEn: "Resource Waste",
      description: "予測的洞察の欠如により、過剰プロビジョニングと非効率的なリソース配分が発生しています。",
      descriptionEn: "Over-provisioning and inefficient resource allocation due to lack of predictive insights.",
      impact: "中",
      impactEn: "Medium",
      frequency: "継続的",
      frequencyEn: "Ongoing",
      cost: "$2.9M/年",
      costEn: "$2.9M/year",
      icon: TrendingUp
    },
    {
      title: "セキュリティ脆弱性",
      titleEn: "Security Vulnerabilities",
      description: "手動セキュリティ監査では重要な脆弱性とコンプライアンス問題を見逃しています。",
      descriptionEn: "Manual security audits miss critical vulnerabilities and compliance issues.",
      impact: "重大",
      impactEn: "Critical",
      frequency: "毎月",
      frequencyEn: "Monthly",
      cost: "$4.5M/年",
      costEn: "$4.5M/year",
      icon: Shield
    }
  ];

  const solutions = [
    {
      title: "自律的インフラ管理",
      titleEn: "Autonomous Infrastructure Management",
      description: "人間の介入なしにサーバープロビジョニング、スケーリング、最適化を完全に管理するAIシステム。",
      descriptionEn: "AI systems that completely manage server provisioning, scaling, and optimization without human intervention.",
      benefits: ["99.9%稼働率保証", "手動介入ゼロ", "予測的スケーリング", "コスト最適化"],
      benefitsEn: ["99.9% uptime guarantee", "Zero manual intervention", "Predictive scaling", "Cost optimization"],
      technology: "ニューラルネットワークインフラAI",
      technologyEn: "Neural Network Infrastructure AI",
      implementation: "6ヶ月",
      implementationEn: "6 months",
      savings: "運用コスト85%削減",
      savingsEn: "85% operational cost reduction",
      icon: Server,
      gradient: "bg-gradient-neural"
    },
    {
      title: "予測的故障防止",
      titleEn: "Predictive Failure Prevention",
      description: "システム故障を72時間前に予測し、自動的に予防措置を実装する高度なAI。",
      descriptionEn: "Advanced AI that predicts system failures 72 hours in advance and automatically implements preventive measures.",
      benefits: ["72時間故障予測", "自動予防", "ダウンタイムゼロ", "プロアクティブメンテナンス"],
      benefitsEn: ["72-hour failure prediction", "Automatic prevention", "Zero downtime", "Proactive maintenance"],
      technology: "量子強化予測モデル",
      technologyEn: "Quantum-Enhanced Prediction Models",
      implementation: "4ヶ月",
      implementationEn: "4 months",
      savings: "計画外ダウンタイム95%削減",
      savingsEn: "95% reduction in unplanned downtime",
      icon: Shield,
      gradient: "bg-gradient-data"
    },
    {
      title: "インテリジェントデプロイメント統制",
      titleEn: "Intelligent Deployment Orchestration",
      description: "複雑なマルチサービスデプロイメントをゼロエラー保証で処理するAI駆動デプロイメントシステム。",
      descriptionEn: "AI-driven deployment system that handles complex multi-service deployments with zero-error guarantee.",
      benefits: ["デプロイメントエラーゼロ", "自動ロールバック", "マルチ環境同期", "コンプライアンス検証"],
      benefitsEn: ["Zero deployment errors", "Automatic rollback", "Multi-environment sync", "Compliance validation"],
      technology: "認知デプロイメントエンジン",
      technologyEn: "Cognitive Deployment Engine",
      implementation: "3ヶ月",
      implementationEn: "3 months",
      savings: "デプロイメントエラー100%排除",
      savingsEn: "100% elimination of deployment errors",
      icon: Zap,
      gradient: "bg-gradient-tech"
    },
    {
      title: "瞬時インシデント解決",
      titleEn: "Instant Incident Resolution",
      description: "人間の関与なしに30秒以内でインシデントを検出、診断、解決するAIシステム。",
      descriptionEn: "AI system that detects, diagnoses, and resolves incidents in under 30 seconds without human involvement.",
      benefits: ["<30秒解決", "自動診断", "自己修復システム", "根本原因分析"],
      benefitsEn: ["<30 second resolution", "Automatic diagnosis", "Self-healing systems", "Root cause analysis"],
      technology: "自律インシデント対応AI",
      technologyEn: "Autonomous Incident Response AI",
      implementation: "5ヶ月",
      implementationEn: "5 months",
      savings: "インシデント解決98%高速化",
      savingsEn: "98% faster incident resolution",
      icon: Bot,
      gradient: "bg-gradient-neural"
    },
    {
      title: "動的リソース最適化",
      titleEn: "Dynamic Resource Optimization",
      description: "使用パターンと予測分析に基づくコンピューティングリソースのリアルタイムAI最適化。",
      descriptionEn: "Real-time AI optimization of computing resources based on usage patterns and predictive analytics.",
      benefits: ["リアルタイム最適化", "予測的スケーリング", "コスト最小化", "パフォーマンス最大化"],
      benefitsEn: ["Real-time optimization", "Predictive scaling", "Cost minimization", "Performance maximization"],
      technology: "適応リソースインテリジェンス",
      technologyEn: "Adaptive Resource Intelligence",
      implementation: "2ヶ月",
      implementationEn: "2 months",
      savings: "インフラコスト70%削減",
      savingsEn: "70% infrastructure cost reduction",
      icon: Cpu,
      gradient: "bg-gradient-data"
    },
    {
      title: "継続的セキュリティ自動化",
      titleEn: "Continuous Security Automation",
      description: "リアルタイムで脅威を継続的に監視、検出、無力化するAIセキュリティシステム。",
      descriptionEn: "AI security system that continuously monitors, detects, and neutralizes threats in real-time.",
      benefits: ["リアルタイム脅威検出", "自動無力化", "コンプライアンス監視", "ゼロトラストアーキテクチャ"],
      benefitsEn: ["Real-time threat detection", "Automatic neutralization", "Compliance monitoring", "Zero-trust architecture"],
      technology: "量子セキュリティインテリジェンス",
      technologyEn: "Quantum Security Intelligence",
      implementation: "4ヶ月",
      implementationEn: "4 months",
      savings: "脅威防止率99.9%",
      savingsEn: "99.9% threat prevention rate",
      icon: Shield,
      gradient: "bg-gradient-tech"
    }
  ];

  const transformationAreas = [
    {
      area: "Webサービス運用",
      areaEn: "Web Service Operations",
      current: "手動監視、リアクティブ修正、ヒューマンエラー",
      currentEn: "Manual monitoring, reactive fixes, human errors",
      future: "完全自律、自己修復、予測システム",
      futureEn: "Fully autonomous, self-healing, predictive systems",
      impact: "運用オーバーヘッド90%削減",
      impactEn: "90% reduction in operational overhead",
      timeline: "12ヶ月",
      timelineEn: "12 months"
    },
    {
      area: "インフラ管理",
      areaEn: "Infrastructure Management",
      current: "静的プロビジョニング、過剰配分、手動スケーリング",
      currentEn: "Static provisioning, over-allocation, manual scaling",
      future: "動的最適化、予測スケーリング、コスト効率",
      futureEn: "Dynamic optimization, predictive scaling, cost efficiency",
      impact: "コスト75%削減、稼働率99.9%",
      impactEn: "75% cost reduction, 99.9% uptime",
      timeline: "8ヶ月",
      timelineEn: "8 months"
    },
    {
      area: "セキュリティ・コンプライアンス",
      areaEn: "Security & Compliance",
      current: "定期監査、手動脆弱性評価",
      currentEn: "Periodic audits, manual vulnerability assessment",
      future: "継続監視、自動脅威対応",
      futureEn: "Continuous monitoring, automatic threat response",
      impact: "コンプライアンス100%、セキュリティインシデントゼロ",
      impactEn: "100% compliance, zero security incidents",
      timeline: "6ヶ月",
      timelineEn: "6 months"
    },
    {
      area: "開発・デプロイメント",
      areaEn: "Development & Deployment",
      current: "手動デプロイメント、設定エラー、ロールバック",
      currentEn: "Manual deployments, configuration errors, rollbacks",
      future: "インテリジェント統制、ゼロエラーデプロイメント",
      futureEn: "Intelligent orchestration, zero-error deployments",
      impact: "デプロイメント成功率100%",
      impactEn: "100% deployment success rate",
      timeline: "4ヶ月",
      timelineEn: "4 months"
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col items-center w-full overflow-x-hidden">
      {/* Header */}
      <header className="w-full px-6 pt-6 pb-4 flex justify-between items-start relative">
        <Link to="/" className="flex items-center gap-2 text-black hover:text-bank-neural transition-smooth relative z-40">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm font-semibold font-plus-jakarta uppercase tracking-tight">ホームに戻る</span>
        </Link>
        
        <div className="absolute w-full inset-[-32px] p-12 z-30">
          <div className="text-black text-[100px] xl:text-[150px] font-semibold uppercase leading-[0.8] opacity-10">
            <div>イノベ</div>
            <div>ーション</div>
          </div>
        </div>
        
        <div className="flex flex-col items-end gap-1 relative z-40">
          <div className="text-black/60 text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">革命:</div>
          <div className="text-black text-xs font-semibold font-plus-jakarta uppercase leading-5 tracking-tight">Webサービス変革</div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="w-full px-6 pt-[5rem] pb-12 flex flex-col items-center">
        <div className="w-full max-w-6xl flex flex-col items-center gap-12">
          <div className="text-center">
            <h1 className="text-black text-6xl xl:text-8xl font-semibold uppercase leading-tight mb-6">
              イノベーション
            </h1>
            <div className="text-black/60 text-xl font-plus-jakarta max-w-4xl space-y-4">
              <p>
                完全なAI自動化によるWebサービス運用・保守の革命的変革。
                人間の介入を排除し、故障を予防し、前例のない信頼性を実現します。
              </p>
              <p className="text-sm italic">
                Revolutionizing web service operations and maintenance through complete AI automation. 
                Eliminating human intervention, preventing failures, and achieving unprecedented reliability.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 w-full max-w-4xl">
            <div className="text-center">
              <div className="text-3xl font-bold text-bank-neural mb-2">100%</div>
              <div className="text-sm font-plus-jakarta uppercase tracking-tight text-black/60">自動化率</div>
              <div className="text-xs text-black/40">Automation Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-bank-neural mb-2">99.9%</div>
              <div className="text-sm font-plus-jakarta uppercase tracking-tight text-black/60">稼働率保証</div>
              <div className="text-xs text-black/40">Uptime Guarantee</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-bank-neural mb-2">90%</div>
              <div className="text-sm font-plus-jakarta uppercase tracking-tight text-black/60">コスト削減</div>
              <div className="text-xs text-black/40">Cost Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-bank-neural mb-2">0</div>
              <div className="text-sm font-plus-jakarta uppercase tracking-tight text-black/60">ヒューマンエラー</div>
              <div className="text-xs text-black/40">Human Errors</div>
            </div>
          </div>
        </div>
      </section>

      {/* Current Problems */}
      <section className="w-full px-6 py-16 bg-black">
        <div className="w-full max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-neutral-50 text-4xl xl:text-6xl font-semibold uppercase leading-tight mb-6">
              現在の問題
            </h2>
            <div className="text-neutral-50/60 text-lg font-plus-jakarta max-w-3xl mx-auto space-y-2">
              <p>
                Webサービス業界は非効率性、手動プロセス、リアクティブなアプローチに悩まされており、
                年間数十億円の損失と信頼性の低下を招いています。
              </p>
              <p className="text-sm italic">
                The web service industry is plagued by inefficiencies, manual processes, and reactive approaches 
                that cost billions annually and compromise reliability.
              </p>
            </div>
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
                    <h3 className="text-lg font-semibold text-black mb-1">{problem.title}</h3>
                    <h4 className="text-sm font-medium text-black/60 mb-2">{problem.titleEn}</h4>
                    <p className="text-sm text-black/60 leading-relaxed mb-2">{problem.description}</p>
                    <p className="text-xs text-black/40 leading-relaxed italic">{problem.descriptionEn}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-black/10">
                    <div>
                      <div className="text-xs font-plus-jakarta uppercase tracking-tight text-black/60 mb-1">頻度 / Frequency</div>
                      <div className="text-sm font-semibold text-black">{problem.frequency}</div>
                      <div className="text-xs text-black/40">{problem.frequencyEn}</div>
                    </div>
                    <div>
                      <div className="text-xs font-plus-jakarta uppercase tracking-tight text-black/60 mb-1">年間コスト / Annual Cost</div>
                      <div className="text-sm font-semibold text-red-600">{problem.cost}</div>
                      <div className="text-xs text-red-400">{problem.costEn}</div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
          
          <div className="text-center mt-12">
            <div className="text-neutral-50 text-2xl font-semibold mb-2">
              総年間損失: <span className="text-red-400">$20.0M+</span>
            </div>
            <div className="text-neutral-50/60 text-sm font-plus-jakarta uppercase tracking-tight">
              企業あたり • 機会損失を除く / Per Enterprise • Excluding Opportunity Costs
            </div>
          </div>
        </div>
      </section>

      {/* AI Solutions */}
      <section className="w-full px-6 py-16">
        <div className="w-full max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-black text-4xl xl:text-6xl font-semibold uppercase leading-tight mb-6">
              AIソリューション
            </h2>
            <div className="text-black/60 text-lg font-plus-jakarta max-w-3xl mx-auto space-y-2">
              <p>
                手動プロセスを完全に排除し、故障を予測・防止し、
                前例のないレベルの自動化と信頼性を実現する革命的AIシステム。
              </p>
              <p className="text-sm italic">
                Revolutionary AI systems that completely eliminate manual processes, predict and prevent failures, 
                and achieve unprecedented levels of automation and reliability.
              </p>
            </div>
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
                        ソリューション準備完了
                      </Badge>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold text-black mb-1">{solution.title}</h3>
                      <h4 className="text-lg font-medium text-black/60 mb-3">{solution.titleEn}</h4>
                      <p className="text-black/60 leading-relaxed mb-2">{solution.description}</p>
                      <p className="text-sm text-black/40 leading-relaxed italic mb-4">{solution.descriptionEn}</p>
                      
                      <div className="space-y-2">
                        <div className="text-sm font-semibold font-plus-jakarta uppercase tracking-tight text-black/60">主要メリット / Key Benefits</div>
                        <div className="grid grid-cols-1 gap-2">
                          {solution.benefits.map((benefit, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-black">{benefit}</span>
                            </div>
                          ))}
                          {solution.benefitsEn.map((benefit, idx) => (
                            <div key={`en-${idx}`} className="flex items-center gap-2 ml-6">
                              <span className="text-xs text-black/40 italic">{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-4 pt-4 border-t border-black/10">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-xs font-plus-jakarta uppercase tracking-tight text-black/60 mb-1">技術 / Technology</div>
                          <div className="text-sm font-semibold text-black">{solution.technology}</div>
                          <div className="text-xs text-black/40">{solution.technologyEn}</div>
                        </div>
                        <div>
                          <div className="text-xs font-plus-jakarta uppercase tracking-tight text-black/60 mb-1">実装期間 / Implementation</div>
                          <div className="text-sm font-semibold text-black">{solution.implementation}</div>
                          <div className="text-xs text-black/40">{solution.implementationEn}</div>
                        </div>
                      </div>
                      <div>
                        <div className="text-xs font-plus-jakarta uppercase tracking-tight text-black/60 mb-1">期待される削減効果 / Expected Savings</div>
                        <div className="text-lg font-semibold text-green-600">{solution.savings}</div>
                        <div className="text-sm text-green-500">{solution.savingsEn}</div>
                      </div>
                    </div>
                    
                    <Button className="w-full bg-black text-neutral-50 hover:bg-gradient-neural transition-smooth">
                      ソリューションを導入 / Deploy Solution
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
              変革領域
            </h2>
            <div className="text-black/60 text-lg font-plus-jakarta max-w-3xl mx-auto space-y-2">
              <p>
                リアクティブなメンテナンスからプロアクティブなAI駆動管理まで、
                すべての重要領域におけるWebサービス運用の完全変革。
              </p>
              <p className="text-sm italic">
                Complete transformation of web service operations across all critical areas, 
                from reactive maintenance to proactive AI-driven management.
              </p>
            </div>
          </div>
          
          <div className="space-y-8">
            {transformationAreas.map((area, index) => (
              <Card key={index} className="bg-white border border-black/10 p-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-center">
                  <div>
                    <h3 className="text-xl font-semibold text-black mb-1">{area.area}</h3>
                    <h4 className="text-lg font-medium text-black/60 mb-2">{area.areaEn}</h4>
                    <Badge variant="outline" className="text-xs font-plus-jakarta uppercase">
                      {area.timeline} / {area.timelineEn}
                    </Badge>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="text-sm font-semibold font-plus-jakarta uppercase tracking-tight text-black/60">現在の状態 / Current State</div>
                    <div className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm text-black">{area.current}</div>
                        <div className="text-xs text-black/40 italic">{area.currentEn}</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="text-sm font-semibold font-plus-jakarta uppercase tracking-tight text-black/60">未来の状態 / Future State</div>
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm text-black">{area.future}</div>
                        <div className="text-xs text-black/40 italic">{area.futureEn}</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="text-sm font-semibold font-plus-jakarta uppercase tracking-tight text-black/60">期待される効果 / Expected Impact</div>
                    <div>
                      <div className="text-lg font-semibold text-green-600">{area.impact}</div>
                      <div className="text-sm text-green-500">{area.impactEn}</div>
                    </div>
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
            イノベーションビジョン
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-neural rounded-full flex items-center justify-center mx-auto animate-pulse-glow">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">完全自動化</h3>
              <h4 className="text-neutral-50/60 text-sm">Complete Automation</h4>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                インテリジェントなAIシステムによりWebサービス運用のすべての手動プロセスを排除。
              </p>
              <p className="text-neutral-50/40 text-xs italic">
                Eliminate all manual processes in web service operations through intelligent AI systems.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-data rounded-full flex items-center justify-center mx-auto animate-pulse-glow" style={{animationDelay: '0.5s'}}>
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">予測的予防</h3>
              <h4 className="text-neutral-50/60 text-sm">Predictive Prevention</h4>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                高度な予測分析とAI介入により故障が発生する前に防止。
              </p>
              <p className="text-neutral-50/40 text-xs italic">
                Prevent failures before they occur through advanced predictive analytics and AI intervention.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-gradient-tech rounded-full flex items-center justify-center mx-auto animate-pulse-glow" style={{animationDelay: '1s'}}>
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-neutral-50 text-xl font-semibold">継続的最適化</h3>
              <h4 className="text-neutral-50/60 text-sm">Continuous Optimization</h4>
              <p className="text-neutral-50/60 text-sm font-plus-jakarta">
                リアルタイムAI分析によりパフォーマンス、コスト、信頼性を継続的に最適化。
              </p>
              <p className="text-neutral-50/40 text-xs italic">
                Continuously optimize performance, costs, and reliability through real-time AI analysis.
              </p>
            </div>
          </div>
          
          <blockquote className="text-neutral-50 text-2xl font-semibold leading-relaxed mb-2">
            「Webサービスの未来は単なる自動化ではない—それはインテリジェントで、予測的で、完全に自律的である。」
          </blockquote>
          <blockquote className="text-neutral-50/60 text-lg italic leading-relaxed mb-6">
            "The future of web services is not just automated—it's intelligent, predictive, and completely autonomous."
          </blockquote>
          <cite className="text-neutral-50/60 text-sm font-plus-jakarta uppercase tracking-tight block">
            — BANK Corporation Innovation Manifesto
          </cite>
          
          <div className="mt-12 p-8 bg-gradient-neural rounded-lg">
            <div className="text-white text-lg font-semibold mb-2">運用変革の準備はできていますか？</div>
            <div className="text-white/80 text-sm mb-4">Ready to Transform Your Operations?</div>
            <div className="text-white/80 text-sm font-plus-jakarta mb-6">
              Webサービス自動化の革命に参加し、運用オーバーヘッドを永続的に排除しましょう。
            </div>
            <div className="text-white/60 text-xs italic mb-6">
              Join the revolution in web service automation and eliminate operational overhead forever.
            </div>
            <Button className="bg-white text-black hover:bg-neutral-200 transition-smooth">
              変革を開始 / Start Transformation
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
              <Link to="/staff" className="text-black hover:text-bank-neural text-sm font-semibold font-plus-jakarta uppercase tracking-tight transition-smooth">Staff</Link>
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