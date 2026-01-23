import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import residentialImage from "@/assets/obra-residencial.png";
import reformImage from "@/assets/service-reform.jpg";
import maintenanceImage from "@/assets/obra-fundacao.png";
import projectsImage from "@/assets/equipe-obra.png";

const Services = () => {
  const services = [
    {
      image: residentialImage,
      title: "Construção Residencial",
      description:
        "Execução completa de obras residenciais, desde a infraestrutura até a entrega das chaves, com foco em qualidade técnica e rigoroso controle de prazos.",
      features: ["Fundação e Alvenaria", "Estrutura e Telhado", "Acabamento de Alto Padrão", "Cronograma físico-financeiro"],
    },
    {
      image: reformImage,
      title: "Reformas e Ampliações",
      description:
        "Especialistas em renovação de espaços com segurança e inteligência. Realizamos intervenções estruturais e ampliações planejadas para valorizar seu imóvel.",
      features: ["Reformas estruturais", "Adequações técnicas", "Ampliação com cálculo estrutural", "Gestão de resíduos"],
    },
    {
      image: maintenanceImage,
      title: "Manutenção Predial",
      description:
        "Serviços de manutenção preventiva e corretiva para garantir a durabilidade e segurança das edificações. Diagnóstico técnico e soluções eficientes.",
      features: ["Impermeabilização", "Manutenção Hidráulica e Elétrica", "Pintura Externa", "Laudos de Inspeção"],
    },
    {
      image: projectsImage,
      title: "Estruturas Metálicas",
      description:
        "Projetos e montagem de estruturas metálicas para galpões, coberturas e mezaninos, unindo a força do metal com a precisão da engenharia.",
      features: ["Fabricação Própria", "Montagem Especializada", "Cálculo Estrutural", "Proteção Anticorrosiva"],
    },
  ];

  const scrollToContact = () => {
    const element = document.querySelector("#contato");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="servicos" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <span className="inline-block text-gold font-semibold text-sm uppercase tracking-wider mb-3">
            Nossos Serviços
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Soluções completas em{" "}
            <span className="text-navy">construção civil</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Da fundação ao acabamento, oferecemos serviços especializados para
            todas as etapas do seu projeto.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl overflow-hidden shadow-card card-hover"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <h3 className="font-heading text-xl lg:text-2xl font-bold text-foreground mb-3 group-hover:text-navy transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center gap-2 text-sm text-foreground"
                    >
                      <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  variant="ghost"
                  onClick={scrollToContact}
                  className="p-0 h-auto text-navy hover:text-gold hover:bg-transparent font-semibold group/btn"
                >
                  Solicitar orçamento
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-navy rounded-2xl p-8 md:p-12 text-center shadow-strong">
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            Precisa de um serviço personalizado?
          </h3>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Entre em contato conosco para discutir seu projeto. Oferecemos
            consultoria gratuita e orçamentos sem compromisso.
          </p>
          <Button
            onClick={scrollToContact}
            size="lg"
            className="bg-gold hover:bg-gold-light text-navy-dark font-semibold"
          >
            Fale com um especialista
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
