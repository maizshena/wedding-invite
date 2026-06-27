export default function BatikFrame() {
  return (
    <svg
      data-testid="batik-frame"
      viewBox="0 0 244 314"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      {/* Top-left Parang corner */}
      <g stroke="#B59A6A" strokeWidth="1" fill="none" opacity="0.85">
        <path d="M2,2 L60,2 L60,8 L8,8 L8,60 L2,60 Z" />
        <path d="M14,14 Q22,10 28,18 Q22,26 14,22 Z" strokeWidth="0.8" />
        <path d="M26,14 Q34,10 40,18 Q34,26 26,22 Z" strokeWidth="0.8" />
        <path d="M14,26 Q22,22 28,30 Q22,38 14,34 Z" strokeWidth="0.8" />
        <circle cx="20" cy="18" r="1.5" fill="#B59A6A" />
        <circle cx="32" cy="18" r="1.5" fill="#B59A6A" />
        <circle cx="20" cy="30" r="1.5" fill="#B59A6A" />
        <path d="M16,42 Q20,38 24,42 Q20,46 16,42 Z" strokeWidth="0.7" />
        <path d="M28,42 Q32,38 36,42 Q32,46 28,42 Z" strokeWidth="0.7" />
      </g>

      {/* Top-right Parang corner */}
      <g stroke="#B59A6A" strokeWidth="1" fill="none" opacity="0.85">
        <path d="M242,2 L184,2 L184,8 L236,8 L236,60 L242,60 Z" />
        <path d="M230,14 Q222,10 216,18 Q222,26 230,22 Z" strokeWidth="0.8" />
        <path d="M218,14 Q210,10 204,18 Q210,26 218,22 Z" strokeWidth="0.8" />
        <path d="M230,26 Q222,22 216,30 Q222,38 230,34 Z" strokeWidth="0.8" />
        <circle cx="224" cy="18" r="1.5" fill="#B59A6A" />
        <circle cx="212" cy="18" r="1.5" fill="#B59A6A" />
        <circle cx="224" cy="30" r="1.5" fill="#B59A6A" />
        <path d="M228,42 Q224,38 220,42 Q224,46 228,42 Z" strokeWidth="0.7" />
        <path d="M216,42 Q212,38 208,42 Q212,46 216,42 Z" strokeWidth="0.7" />
      </g>

      {/* Bottom-left Parang corner */}
      <g stroke="#B59A6A" strokeWidth="1" fill="none" opacity="0.85">
        <path d="M2,312 L60,312 L60,306 L8,306 L8,254 L2,254 Z" />
        <path d="M14,300 Q22,304 28,296 Q22,288 14,292 Z" strokeWidth="0.8" />
        <path d="M26,300 Q34,304 40,296 Q34,288 26,292 Z" strokeWidth="0.8" />
        <circle cx="20" cy="296" r="1.5" fill="#B59A6A" />
        <circle cx="32" cy="296" r="1.5" fill="#B59A6A" />
        <path d="M16,272 Q20,276 24,272 Q20,268 16,272 Z" strokeWidth="0.7" />
        <path d="M28,272 Q32,276 36,272 Q32,268 28,272 Z" strokeWidth="0.7" />
      </g>

      {/* Bottom-right Parang corner */}
      <g stroke="#B59A6A" strokeWidth="1" fill="none" opacity="0.85">
        <path d="M242,312 L184,312 L184,306 L236,306 L236,254 L242,254 Z" />
        <path d="M230,300 Q222,304 216,296 Q222,288 230,292 Z" strokeWidth="0.8" />
        <path d="M218,300 Q210,304 204,296 Q210,288 218,292 Z" strokeWidth="0.8" />
        <circle cx="224" cy="296" r="1.5" fill="#B59A6A" />
        <circle cx="212" cy="296" r="1.5" fill="#B59A6A" />
        <path d="M228,272 Q224,268 220,272 Q224,276 228,272 Z" strokeWidth="0.7" />
        <path d="M216,272 Q212,268 208,272 Q212,276 216,272 Z" strokeWidth="0.7" />
      </g>

      {/* Top & bottom center ornament */}
      <g stroke="#B59A6A" strokeWidth="0.8" fill="none" opacity="0.6">
        <path d="M100,2 Q122,10 144,2" />
        <circle cx="122" cy="6" r="2" fill="#B59A6A" opacity="0.8" />
        <path d="M110,2 L110,7 M134,2 L134,7" />
        <path d="M100,312 Q122,304 144,312" />
        <circle cx="122" cy="308" r="2" fill="#B59A6A" opacity="0.8" />
      </g>
    </svg>
  );
}