import { useState, useEffect, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RefreshCw, CheckCircle2, XCircle } from "lucide-react";

interface SimpleCaptchaProps {
  onVerify: (isValid: boolean) => void;
}

const SimpleCaptcha = ({ onVerify }: SimpleCaptchaProps) => {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [hasError, setHasError] = useState(false);

  const generateNewChallenge = useCallback(() => {
    setNum1(Math.floor(Math.random() * 10) + 1);
    setNum2(Math.floor(Math.random() * 10) + 1);
    setUserAnswer("");
    setIsVerified(false);
    setHasError(false);
    onVerify(false);
  }, [onVerify]);

  useEffect(() => {
    generateNewChallenge();
  }, []);

  const handleVerify = () => {
    const correctAnswer = num1 + num2;
    const isCorrect = parseInt(userAnswer) === correctAnswer;
    setIsVerified(isCorrect);
    setHasError(!isCorrect);
    onVerify(isCorrect);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleVerify();
    }
  };

  return (
    <div className="p-4 bg-muted/50 rounded-xl border border-border">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-foreground">
          Verificación de seguridad
        </span>
        <button
          type="button"
          onClick={generateNewChallenge}
          className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          title="Generar nuevo desafío"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-card px-4 py-2.5 rounded-lg border border-border">
          <span className="text-lg font-semibold text-primary">{num1}</span>
          <span className="text-muted-foreground">+</span>
          <span className="text-lg font-semibold text-primary">{num2}</span>
          <span className="text-muted-foreground">=</span>
        </div>

        <Input
          type="number"
          value={userAnswer}
          onChange={(e) => {
            setUserAnswer(e.target.value);
            setHasError(false);
          }}
          onKeyDown={handleKeyDown}
          placeholder="?"
          className={`w-20 text-center font-semibold form-input-focus ${
            hasError ? "border-destructive" : isVerified ? "border-accent" : ""
          }`}
          disabled={isVerified}
        />

        <Button
          type="button"
          onClick={handleVerify}
          disabled={!userAnswer || isVerified}
          variant={isVerified ? "outline" : "default"}
          size="sm"
          className={isVerified ? "bg-accent/10 text-accent border-accent" : ""}
        >
          {isVerified ? (
            <CheckCircle2 className="w-4 h-4" />
          ) : (
            "Verificar"
          )}
        </Button>
      </div>

      {hasError && (
        <div className="flex items-center gap-2 mt-2 text-sm text-destructive">
          <XCircle className="w-4 h-4" />
          <span>Respuesta incorrecta, intenta de nuevo</span>
        </div>
      )}

      {isVerified && (
        <div className="flex items-center gap-2 mt-2 text-sm text-accent">
          <CheckCircle2 className="w-4 h-4" />
          <span>¡Verificación completada!</span>
        </div>
      )}
    </div>
  );
};

export default SimpleCaptcha;
