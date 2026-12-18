type ArtworkProps = { variant?: 'hero' | 'portrait' | 'adolescent' | 'adult' | 'couple' | 'contact'; className?: string };

export function Artwork({ variant = 'hero', className = '' }: ArtworkProps) {
  if (variant === 'hero') return (
    <div className={`hero-art ${className}`} aria-hidden="true">
      <svg className="hero-composition" viewBox="0 0 560 620" fill="none">
        <defs>
          <clipPath id="hero-clip"><path d="M0 236C0 106 106 0 236 0H324C454 0 560 106 560 236V592C560 607 547 620 532 620H28C13 620 0 607 0 592V236Z" /></clipPath>
          <linearGradient id="ribbon" x1="100" y1="120" x2="450" y2="630" gradientUnits="userSpaceOnUse"><stop stopColor="#5F4A8B"/><stop offset="1" stopColor="#49366F"/></linearGradient>
        </defs>
        <g clipPath="url(#hero-clip)">
          <path d="M0 0H560V620H0Z" fill="#EBEFF7"/>
          <ellipse className="art-float-slow" cx="373" cy="104" rx="124" ry="124" fill="#FEFFAF"/>
          <path className="art-float" d="M408 118C515 118 600 240 555 365C521 462 437 479 425 620H132C136 523 208 482 258 428C350 328 268 232 322 161C342 135 370 118 408 118Z" fill="#78A2D2"/>
          <path d="M89 620C53 526 61 438 126 364C190 290 214 269 197 201C180 130 194 68 258 27C305 -4 353 7 362 44C371 81 341 107 312 138C268 183 271 232 304 284C347 351 356 410 320 473C286 534 279 580 295 620H89Z" fill="url(#ribbon)"/>
          <g stroke="#FFFFFF" strokeOpacity=".42" strokeWidth="1.2">
            <path d="M107 648C62 504 138 424 207 346C265 279 219 228 227 164C234 102 306 70 320 26"/>
            <path d="M125 649C81 507 155 425 224 347C281 281 234 229 243 166C250 105 321 73 335 28"/>
            <path d="M144 650C100 510 173 427 241 349C298 283 251 232 259 169C266 108 337 76 350 32"/>
            <path d="M163 652C119 513 190 430 258 351C315 286 268 235 275 173C282 112 352 80 365 37"/>
          </g>
          <path d="M-79 609C-41 515 16 474 109 506C201 538 231 630 340 662" stroke="#FEFFAF" strokeWidth="60"/>
          <path d="M392 620C370 548 389 510 455 467C520 425 548 382 553 325" stroke="#5F4A8B" strokeOpacity=".35"/>
          <path d="M408 631C385 558 405 522 470 478C536 433 565 389 569 333" stroke="#5F4A8B" strokeOpacity=".35"/>
        </g>
      </svg>
      <span className="art-caption">Cada história,<br/><i>um novo olhar.</i></span>
      <span className="art-side-label">ESCUTA QUE ACOLHE. CUIDADO QUE RESPEITA.</span>
      <div className="art-note"><span className="art-note-symbol">✳</span><span>Há espaço para<br/><strong>ser você.</strong></span></div>
    </div>
  );
  if (variant === 'portrait') return (
    <div className={`portrait-art ${className}`} aria-label="Composição abstrata da identidade Geane Crozeta. Espaço reservado para fotografia profissional." role="img">
      <svg viewBox="0 0 500 590" fill="none" aria-hidden="true">
        <rect width="500" height="590" rx="4" fill="#ECEAF2"/>
        <path d="M70 590V270C70 162 146 78 250 78C354 78 430 162 430 270V590" fill="#D6DBED"/>
        <path d="M-30 575C80 499 87 403 148 337C215 265 272 301 303 232C331 170 305 95 388 15" stroke="#78A2D2" strokeWidth="98"/>
        <path d="M500 590C359 529 274 558 273 445C272 335 403 343 426 247" stroke="#5F4A8B" strokeWidth="104"/>
        <circle cx="345" cy="164" r="57" fill="#FEFFAF"/>
        <path d="M25 580C190 469 168 354 260 294C339 241 304 147 415 62" stroke="white" strokeOpacity=".7"/>
        <path d="M43 590C208 480 186 365 278 305C357 252 322 158 433 73" stroke="white" strokeOpacity=".7"/>
      </svg>
      <span className="portrait-monogram">gc.</span>
      <div className="portrait-label"><span>Geane Crozeta</span><small>PSICÓLOGA · DESDE 1996</small></div>
    </div>
  );
  if (variant === 'adolescent') return <svg className={`service-art ${className}`} viewBox="0 0 320 165" fill="none" aria-hidden="true"><path d="M74 151C74 94 109 42 166 42C222 42 253 94 253 151" stroke="currentColor" strokeWidth="30"/><path d="M98 151C98 104 122 66 166 66C210 66 229 104 229 151" stroke="currentColor" strokeWidth="1"/><circle cx="230" cy="38" r="25" fill="#FEFFAF"/><path d="M44 151H283" stroke="currentColor" strokeOpacity=".4"/></svg>;
  if (variant === 'adult') return <svg className={`service-art ${className}`} viewBox="0 0 320 165" fill="none" aria-hidden="true"><path d="M76 154C72 118 102 103 142 99C190 94 212 64 200 25" stroke="currentColor" strokeWidth="31"/><path d="M105 159C98 124 132 123 169 114C216 102 239 69 229 25" stroke="currentColor"/><path d="M119 163C112 137 147 137 182 126C229 111 252 78 243 28" stroke="currentColor"/><circle cx="93" cy="51" r="25" fill="#FEFFAF"/></svg>;
  if (variant === 'couple') return <svg className={`service-art ${className}`} viewBox="0 0 320 165" fill="none" aria-hidden="true"><ellipse cx="128" cy="92" rx="49" ry="62" transform="rotate(-28 128 92)" stroke="currentColor" strokeWidth="23"/><ellipse cx="194" cy="92" rx="49" ry="62" transform="rotate(28 194 92)" stroke="currentColor" strokeWidth="23"/><path d="M140 26C181 59 187 109 163 153" stroke="#FEFFAF" strokeWidth="2"/></svg>;
  return <svg className={`wave-art wave-art-${variant} ${className}`} viewBox="0 0 600 600" fill="none" aria-hidden="true"><path className="art-float-slow" d="M616 -80C402 -9 651 219 386 284C153 341 290 557 59 680" stroke="#78A2D2" strokeWidth="115"/><path d="M641 -75C427 -4 676 224 411 289C178 346 315 562 84 685" stroke="#FEFFAF" strokeWidth="2"/><path d="M667 -70C453 1 702 229 437 294C204 351 341 567 110 690" stroke="#FEFFAF" strokeWidth="2"/><path d="M693 -65C479 6 728 234 463 299C230 356 367 572 136 695" stroke="#FEFFAF" strokeWidth="2"/></svg>;
}
