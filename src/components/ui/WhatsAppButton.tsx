import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "./Button";

type Props = {
  message?: string;
  label?: string;
  className?: string;
  variant?: "primary" | "secondary" | "ghost" | "light";
};

export function WhatsAppButton({
  message,
  label = "WhatsApp us",
  className,
  variant = "secondary",
}: Props) {
  return (
    <Button
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      variant={variant}
      className={className}
    >
      <MessageCircle className="h-4 w-4" aria-hidden />
      {label}
    </Button>
  );
}
