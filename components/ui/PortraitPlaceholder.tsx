import Image from "next/image";

// Reserva o espaço da fotografia real da Dra. Natália. Enquanto a imagem
// definitiva não é fornecida, exibe uma composição geométrica abstrata —
// nunca um rosto gerado por IA — para preservar a integridade da identidade
// da médica. Substitua `imageSrc` por um arquivo real em /public/images.
type PortraitPlaceholderProps = {
  imageSrc?: string;
  alt?: string;
  className?: string;
};

export function PortraitPlaceholder({ imageSrc, alt = "", className = "" }: PortraitPlaceholderProps) {
  if (imageSrc) {
    return (
      <Image
        src={imageSrc}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 480px, 90vw"
        className={`object-cover object-top ${className}`}
        priority
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt || "Espaço reservado para fotografia profissional da Dra. Natália Mondini"}
      className={`relative h-full w-full overflow-hidden bg-mineral-fade ${className}`}
    >
      <svg viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="portraitGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D3C4DE" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#79558D" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="190" r="88" fill="url(#portraitGrad)" />
        <path
          d="M60 500 C60 360 130 300 200 300 C270 300 340 360 340 500 Z"
          fill="url(#portraitGrad)"
          opacity="0.85"
        />
      </svg>
    </div>
  );
}
