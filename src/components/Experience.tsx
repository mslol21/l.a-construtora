import { Building2, Wrench, Clock, Award } from "lucide-react";
import heroImage from "@/assets/hero-construction.jpg";

const Experience = () => {
  const stats = [
    { icon: Clock, value: "+10", label: "Anos de Experiência" },
    { icon: Building2, value: "100+", label: "Projetos Realizados" },
    { icon: Award, value: "100%", label: "Clientes Satisfeitos" },
    { icon: Wrench, value: "24/7", label: "Suporte Disponível" },
  ];

  return (
    <section id="experiencia" className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <span className="inline-block text-gold font-semibold text-sm uppercase tracking-wider mb-3">
            Experiência
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Tradição que se transforma em{" "}
            <span className="text-navy">qualidade</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Nossa experiência no setor é a base sólida para entregar 
            os melhores serviços de construção civil.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 text-center shadow-card card-hover"
            >
              <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-6 w-6 text-navy" />
              </div>
              <div className="font-heading text-2xl md:text-3xl font-bold text-gold mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Experience Content */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-strong transition-all duration-300">
            <div className="grid md:grid-cols-2">
              <div className="relative h-64 md:h-full min-h-[300px]">
                <img
                  src={heroImage}
                  alt="L.A Construtora - Obras em expansão"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-navy/20 md:bg-gradient-to-r" />
              </div>
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <span className="text-gold font-bold text-xs uppercase tracking-widest mb-2 block">
                  Excelência Técnica
                </span>
                <h3 className="font-heading text-2xl lg:text-3xl font-bold text-foreground mb-4">
                  L.A Construtora
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Estamos prontos para entregar projetos de construção civil 
                  com excelência, segurança e qualidade técnica em cada etapa:
                </p>
                <ul className="space-y-3">
                  {[
                    "Construções residenciais completas",
                    "Reformas e ampliações",
                    "Projetos comerciais",
                    "Manutenção predial especializada"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                      <div className="w-2 h-2 bg-gold rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Final Words Section */}
        <div className="mt-16 bg-navy/5 border border-navy/10 rounded-2xl p-8 text-center max-w-2xl mx-auto">
          <h4 className="font-heading text-xl font-bold text-foreground mb-2">
            Qualidade Garantida
          </h4>
          <p className="text-muted-foreground">
            Trabalhamos com os melhores materiais e técnicas construtivas para 
            garantir que sua obra seja entregue dentro do prazo e com o 
            padrão de qualidade que você merece.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Experience;
