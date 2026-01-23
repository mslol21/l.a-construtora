import { MapPin, Calendar, CheckSquare } from "lucide-react";
import heroImage from "@/assets/obra-residencial.png";
import experienceImage from "@/assets/obra-metalica.png";

const Projects = () => {
  const projects = [
    {
      title: "Obra Residencial – Estrutura Metálica",
      type: "Construção de Residência",
      location: "Condomínio Residencial",
      scope: "Fundação, Alvenaria e Estrutura Metálica de Cobertura",
      deadline: "6 meses",
      image: heroImage,
    },
    {
      title: "Galpão Industrial",
      type: "Estrutura Metálica / Obra Civil",
      location: "Distrito Industrial",
      scope: "Piso industrial, pilares de concreto e fechamento metálico",
      deadline: "4 meses",
      image: experienceImage,
    },
  ];

  return (
    <section id="projetos" className="section-padding bg-background">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="inline-block text-gold font-semibold text-sm uppercase tracking-wider mb-3">
            Portfolio
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Obras e <span className="text-navy">Projetos</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Alguns de nossos projetos recentes que demonstram nossa capacidade técnica e compromisso com a qualidade.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group bg-card rounded-2xl overflow-hidden shadow-card card-hover flex flex-col md:flex-row">
              <div className="md:w-1/2 relative h-64 md:h-auto overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="md:w-1/2 p-6 lg:p-8">
                <div className="bg-gold/10 text-gold text-xs font-bold px-3 py-1 rounded-full w-fit mb-4">
                  {project.type}
                </div>
                <h3 className="font-heading text-xl font-bold text-foreground mb-4">
                  {project.title}
                </h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-gold flex-shrink-0" />
                    {project.location}
                  </div>
                  <div className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckSquare className="h-4 w-4 text-gold flex-shrink-0 mt-0.5" />
                    <span>{project.scope}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 text-gold flex-shrink-0" />
                    Prazo: {project.deadline}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
