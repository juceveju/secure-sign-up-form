import RegistrationForm from "@/components/RegistrationForm";
import CookieBanner from "@/components/CookieBanner";
import { Shield, Zap, Heart } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen hero-bg">
      {/* Header */}
      <header className="py-6 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">R</span>
            </div>
            <span className="font-bold text-xl text-foreground">RegistroApp</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Inicio</a>
            <a href="#" className="hover:text-foreground transition-colors">Características</a>
            <a href="#" className="hover:text-foreground transition-colors">Contacto</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Column - Info */}
            <div className="text-center lg:text-left">
              <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary mb-6">
                ✨ Registro rápido y seguro
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
                Únete a nuestra{" "}
                <span className="gradient-text">comunidad</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0">
                Crea tu cuenta en menos de un minuto. Tus datos están protegidos 
                con las mejores prácticas de seguridad.
              </p>

              {/* Features */}
              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-card card-shadow">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">100% Seguro</span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-card card-shadow">
                  <div className="p-2 rounded-lg bg-accent/10">
                    <Zap className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-sm font-medium text-foreground">Rápido</span>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-card card-shadow">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Heart className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">Gratis</span>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
              <div className="absolute -bottom-4 -left-4 w-48 h-48 bg-accent/5 rounded-full blur-3xl" />
              
              <div className="relative bg-card rounded-3xl card-shadow border border-border p-8 md:p-10">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Crear cuenta
                  </h2>
                  <p className="text-muted-foreground">
                    Completa el formulario para registrarte
                  </p>
                </div>
                <RegistrationForm />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2025 RegistroApp. Todos los derechos reservados.</p>
        </div>
      </footer>

      {/* Cookie Banner */}
      <CookieBanner />
    </div>
  );
};

export default Index;
