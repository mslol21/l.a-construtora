import { CheckCircle, Award, Users, Shield } from "lucide-react";
import experienceImage from "@/assets/obra-metalica.png";

const About = () => {
  const values = [
    {
      icon: Shield,
      title: "Missão",
      description:
        "Oferecer serviços de construção civil de alta qualidade, priorizando a satisfação do cliente e o compromisso com prazos e orçamentos.",
    },
    {
      icon: Award,
      title: "Visão",
      description:
        "Ser reconhecida como uma construtora de referência em qualidade e confiabilidade na região, expandindo nossa atuação de forma sustentável.",
    },
    {
      icon: Users,
      title: "Valores",
      description:
        "Integridade, qualidade, responsabilidade, inovação e respeito ao cliente e aos colaboradores em todas as etapas do projeto.",
    },
  ];

  const differentials = [
    "Atuação rigorosa conforme normas técnicas (NBR)",
    "Experiência consolidada em estruturas metálicas",
    "Planejamento e controle físico-financeiro de obra",
    "Equipe técnica altamente qualificada",
    "Materiais de procedência garantida",
    "Acompanhamento técnico em todas as fases",
    "Cumprimento rigoroso de cronograma",
    "Transparência em orçamentos e vistorias",
  ];

  return (
    <section id="sobre" className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <span className="inline-block text-gold font-semibold text-sm uppercase tracking-wider mb-3">
            Sobre Nós
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Construindo com experiência e{" "}
            <span className="text-navy">tradição</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Conheça a história por trás da L.A Construtora e nossa conexão com
            anos de experiência no mercado.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Image */}
          <div className="relative animate-slide-in-left">
            <div className="relative rounded-2xl overflow-hidden shadow-strong">
              <img
                src={experienceImage}
                alt="L.A Calhas inox - Experiência em calhas inox"
                className="w-full h-80 md:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-primary-foreground font-medium text-lg">
                  L.A Calhas inox
                </p>
                <p className="text-primary-foreground/80 text-sm">
                  Anos de excelência em calhas de aço inox
                </p>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold/20 rounded-2xl -z-10" />
          </div>

          {/* Text Content */}
          <div className="animate-slide-in-right">
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6">
              Nossa História
            </h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                A <strong className="text-foreground">L.A Construtora</strong>{" "}
                surge como uma evolução natural da experiência adquirida pela{" "}
                <strong className="text-navy">L.A Calhas inox</strong>
                , empresa consolidada no mercado de fabricação e instalação de
                calhas e rufos em aço inox.
              </p>
              <p>
                Com mais de uma década atuando com excelência em estruturas
                metálicas, nossos sócios decidiram expandir sua atuação para o
                mercado da construção civil, levando consigo todo o conhecimento
                técnico, comprometimento com qualidade e relacionamento de
                confiança construído ao longo dos anos.
              </p>
              <p>
                Hoje, a L.A Construtora está preparada para atender clientes
                residenciais e comerciais, oferecendo serviços completos de
                construção, reforma e manutenção predial com a mesma dedicação e
                profissionalismo que sempre marcou nossa trajetória.
              </p>
            </div>

            {/* Differentials */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {differentials.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-gold flex-shrink-0" />
                  <span className="text-foreground text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {values.map((item, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 lg:p-8 shadow-card card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 bg-navy/10 rounded-lg flex items-center justify-center mb-5">
                <item.icon className="h-6 w-6 text-navy" />
              </div>
              <h4 className="font-heading text-xl font-bold text-foreground mb-3">
                {item.title}
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
