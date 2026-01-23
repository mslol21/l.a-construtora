import { ClipboardList, Calculator, HardHat, ShieldCheck, Key } from "lucide-react";

const WorkProcess = () => {
  const steps = [
    {
      icon: ClipboardList,
      title: "Visita Técnica e Levantamento",
      description: "Análise detalhada do local e das necessidades específicas para um planejamento preciso.",
    },
    {
      icon: Calculator,
      title: "Orçamento Detalhado e Cronograma",
      description: "Transparência total com custos discriminados e prazos reais de execução.",
    },
    {
      icon: HardHat,
      title: "Execução da Obra",
      description: "Mão de obra especializada e acompanhamento técnico em todas as fases da construção.",
    },
    {
      icon: ShieldCheck,
      title: "Controle de Qualidade",
      description: "Rigorosa inspeção de materiais e processos para garantir o padrão L.A Construtora.",
    },
    {
      icon: Key,
      title: "Entrega Final",
      description: "Entrega das chaves com a garantia de um projeto executado com excelência.",
    },
  ];

  return (
    <section className="section-padding bg-secondary/50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="inline-block text-gold font-semibold text-sm uppercase tracking-wider mb-3">
            Como Trabalhamos
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Nosso Processo de <span className="text-navy">Construção</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Garantimos tranquilidade e previsibilidade para sua obra através de um método estruturado.
          </p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-navy/10 -translate-y-1/2 z-0" />
          
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center group">
                <div className="w-16 h-16 bg-card rounded-full flex items-center justify-center shadow-card border border-navy/5 mb-6 group-hover:scale-110 group-hover:bg-navy group-hover:text-white transition-all duration-300">
                  <step.icon className="h-8 w-8 text-navy group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2 text-foreground group-hover:text-navy transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;
