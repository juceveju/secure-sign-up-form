import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import SimpleCaptcha from "./SimpleCaptcha";
import { User, Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const registrationSchema = z.object({
  firstName: z
    .string()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(50, "El nombre no puede exceder 50 caracteres"),
  lastName: z
    .string()
    .min(2, "El apellido debe tener al menos 2 caracteres")
    .max(50, "El apellido no puede exceder 50 caracteres"),
  email: z.string().email("Ingresa un email válido"),
  phone: z
    .string()
    .min(9, "El teléfono debe tener al menos 9 dígitos")
    .max(15, "El teléfono no puede exceder 15 dígitos")
    .regex(/^[0-9+\-\s]+$/, "Formato de teléfono inválido"),
  city: z
    .string()
    .min(2, "La ciudad debe tener al menos 2 caracteres")
    .max(100, "La ciudad no puede exceder 100 caracteres"),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: "Debes aceptar los términos y condiciones",
  }),
});

type RegistrationFormData = z.infer<typeof registrationSchema>;

const RegistrationForm = () => {
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      acceptTerms: false,
    },
  });

  const acceptTerms = watch("acceptTerms");

  const onSubmit = async (data: RegistrationFormData) => {
    if (!isCaptchaVerified) {
      toast.error("Por favor, completa la verificación de seguridad");
      return;
    }

    try {
      const { data: response, error } = await supabase.functions.invoke('send-registration-email', {
        body: {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          city: data.city,
        },
      });

      if (error) {
        console.error("Error sending email:", error);
        toast.error("Error al enviar el registro. Por favor, inténtalo de nuevo.");
        return;
      }

      console.log("Registration email sent:", response);
      setIsSubmitted(true);
      toast.success("¡Registro completado con éxito!");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Error al procesar el registro. Por favor, inténtalo de nuevo.");
    }
  };

  const handleReset = () => {
    reset();
    setIsCaptchaVerified(false);
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-12 animate-in fade-in-0 zoom-in-95 duration-500">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full gradient-bg flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10 text-primary-foreground" />
        </div>
        <h3 className="text-2xl font-bold text-foreground mb-2">
          ¡Registro Exitoso!
        </h3>
        <p className="text-muted-foreground mb-6">
          Tu cuenta ha sido creada correctamente.
        </p>
        <Button onClick={handleReset} variant="outline">
          Registrar otra persona
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Nombre */}
        <div className="space-y-2">
          <Label htmlFor="firstName" className="text-sm font-medium">
            Nombre
          </Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="firstName"
              {...register("firstName")}
              placeholder="Juan"
              className="pl-10 form-input-focus"
            />
          </div>
          {errors.firstName && (
            <p className="text-sm text-destructive">{errors.firstName.message}</p>
          )}
        </div>

        {/* Apellido */}
        <div className="space-y-2">
          <Label htmlFor="lastName" className="text-sm font-medium">
            Apellido
          </Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="lastName"
              {...register("lastName")}
              placeholder="García"
              className="pl-10 form-input-focus"
            />
          </div>
          {errors.lastName && (
            <p className="text-sm text-destructive">{errors.lastName.message}</p>
          )}
        </div>
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-medium">
          Email
        </Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            id="email"
            type="email"
            {...register("email")}
            placeholder="juan@ejemplo.com"
            className="pl-10 form-input-focus"
          />
        </div>
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        )}
      </div>

      {/* Teléfono */}
      <div className="space-y-2">
        <Label htmlFor="phone" className="text-sm font-medium">
          Teléfono
        </Label>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            id="phone"
            type="tel"
            {...register("phone")}
            placeholder="+34 612 345 678"
            className="pl-10 form-input-focus"
          />
        </div>
        {errors.phone && (
          <p className="text-sm text-destructive">{errors.phone.message}</p>
        )}
      </div>

      {/* Ciudad */}
      <div className="space-y-2">
        <Label htmlFor="city" className="text-sm font-medium">
          Ciudad
        </Label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            id="city"
            {...register("city")}
            placeholder="Madrid"
            className="pl-10 form-input-focus"
          />
        </div>
        {errors.city && (
          <p className="text-sm text-destructive">{errors.city.message}</p>
        )}
      </div>

      {/* Captcha */}
      <SimpleCaptcha onVerify={setIsCaptchaVerified} />

      {/* Términos y condiciones */}
      <div className="space-y-2">
        <div className="flex items-start gap-3">
          <Checkbox
            id="acceptTerms"
            checked={acceptTerms}
            onCheckedChange={(checked) => setValue("acceptTerms", checked === true)}
            className="mt-0.5"
          />
          <Label htmlFor="acceptTerms" className="text-sm leading-relaxed cursor-pointer">
            Acepto los{" "}
            <a href="#" className="text-primary hover:underline font-medium">
              términos y condiciones
            </a>{" "}
            y la{" "}
            <a href="#" className="text-primary hover:underline font-medium">
              política de privacidad
            </a>
          </Label>
        </div>
        {errors.acceptTerms && (
          <p className="text-sm text-destructive">{errors.acceptTerms.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isSubmitting || !isCaptchaVerified}
        className="w-full btn-gradient border-0 text-base py-6"
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
            Registrando...
          </span>
        ) : (
          "Crear cuenta"
        )}
      </Button>
    </form>
  );
};

export default RegistrationForm;
