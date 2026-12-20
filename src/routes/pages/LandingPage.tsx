import { AppRoutes } from "../../common/enums";
import {
  HeroSection,
  AboutSection,
  ServicesSection,
} from "../../components/sections";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-dark">
      <HeroSection
        title="QSP Quantum Institute"
        subtitle="Cálculo e interpretación para personas, marcas y procesos de coaching."
        ctaHref={AppRoutes.HIOXX}
        ctaLabel="Abrir HIOXX"
      />
      <AboutSection
        content={[
          "El instituto trabaja con sistemas de cálculo (pitagórico y otros en desarrollo) aplicados a nombres, fechas y perfiles.",
          "HIOXX es la calculadora web: capturas los datos, eliges el tipo de cálculo y ves la estructura vibracional.",
        ]}
      />
      <ServicesSection />
    </div>
  );
}
