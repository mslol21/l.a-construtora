import { Building2, Wrench, Clock, Award } from "lucide-react";
import experienceImage from "@/assets/experience-calhas.jpg";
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
            Nossa experiência na L.A Calhas Inoxel e Coifas é a base sólida para
            os serviços da L.A Construtora.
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
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* L.A Calhas Card */}
          <div className="bg-card rounded-2xl overflow-hidden shadow-card card-hover">
            <div className="relative h-56">
              <img
                src={experienceImage}
                alt="L.A Calhas Inoxel e Coifas"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-navy/20" />
              <div className="absolute bottom-4 left-4">
                <span className="bg-gold text-navy-dark text-xs font-bold px-3 py-1 rounded-full">
                  Empresa Ativa
                </span>
              </div>
            </div>
            <div className="p-6 lg:p-8">
              <h3 className="font-heading text-xl lg:text-2xl font-bold text-foreground mb-4">
                L.A Calhas Inoxel e Coifas
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Atuando há mais de 10 anos no mercado, a L.A Calhas Inoxel e
                Coifas é referência em fabricação e instalação de:
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                  Calhas e rufos em aço inox
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                  Coifas industriais e residenciais
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                  Estruturas metálicas especiais
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                  Equipamentos para cozinhas profissionais
                </li>
              </ul>
            </div>
          </div>

          {/* L.A Construtora Card */}
          <div className="bg-card rounded-2xl overflow-hidden shadow-card card-hover">
            <div className="relative h-56">
              <img
                src={heroImage}
                alt="L.A Construtora - Obras em expansão"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-navy/20" />
              <div className="absolute bottom-4 left-4">
                <span className="bg-navy text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  Em Expansão
                </span>
              </div>
            </div>
            <div className="p-6 lg:p-8">
              <h3 className="font-heading text-xl lg:text-2xl font-bold text-foreground mb-4">
                L.A Construtora
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Nascida da expertise acumulada, a L.A Construtora está pronta
                para entregar projetos de construção civil com a mesma
                excelência:
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                  Construções residenciais completas
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                  Reformas e ampliações
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                  Projetos comerciais
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                  Manutenção predial especializada
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Coming Soon Section */}
        <div className="mt-12 bg-navy/5 border border-navy/10 rounded-2xl p-8 text-center">
          <h4 className="font-heading text-xl font-bold text-foreground mb-2">
            Portfólio em Construção
          </h4>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Em breve, apresentaremos aqui os projetos realizados pela L.A
            Construtora. Enquanto isso, nossa experiência da L.A Calhas Inoxel e
            Coifas garante a qualidade dos nossos serviços.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Experience;
