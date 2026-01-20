import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-construction.jpg";

const Hero = () => {
  const scrollToContact = () => {
    const element = document.querySelector("#contato");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openWhatsApp = () => {
    window.open(
      "https://wa.me/5500000000000?text=Olá! Gostaria de solicitar um orçamento.",
      "_blank"
    );
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Construção moderna em andamento"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom px-4 md:px-6 py-20 pt-32">
        <div className="max-w-3xl animate-slide-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gold/20 backdrop-blur-sm border border-gold/30 rounded-full px-4 py-2 mb-6">
            <span className="w-2 h-2 bg-gold rounded-full animate-pulse-soft" />
            <span className="text-gold font-medium text-sm">
              Tradição e Experiência em Construção
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
            Construindo seu futuro com{" "}
            <span className="text-gold">solidez</span> e{" "}
            <span className="text-gold">confiança</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-primary-foreground/85 leading-relaxed mb-8 max-w-2xl">
            A L.A Construtora nasce da experiência consolidada da{" "}
            <strong className="text-gold">L.A Calhas Inoxel e Coifas</strong>,
            trazendo anos de excelência em estruturas metálicas para o mercado
            da construção civil.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-gold hover:bg-gold-light text-navy-dark font-semibold text-base px-8 py-6 shadow-medium transition-all hover:shadow-strong hover:-translate-y-0.5"
            >
              Solicitar Orçamento
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              onClick={openWhatsApp}
              variant="outline"
              size="lg"
              className="border-2 border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground hover:text-navy font-semibold text-base px-8 py-6 backdrop-blur-sm"
            >
              <Phone className="mr-2 h-5 w-5" />
              Fale pelo WhatsApp
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-primary-foreground/20">
            <div className="text-center">
              <div className="font-heading text-3xl font-bold text-gold">+10</div>
              <div className="text-sm text-primary-foreground/70">Anos de Experiência</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-3xl font-bold text-gold">100%</div>
              <div className="text-sm text-primary-foreground/70">Comprometimento</div>
            </div>
            <div className="text-center">
              <div className="font-heading text-3xl font-bold text-gold">Qualidade</div>
              <div className="text-sm text-primary-foreground/70">Garantida</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-float">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-gold rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
