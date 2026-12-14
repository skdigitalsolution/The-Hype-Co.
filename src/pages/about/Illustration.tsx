export function Illustration({ kind = 'door' }: { kind?: string }) {
  return (
    <svg
      viewBox="0 0 600 480"
      aria-hidden="true"
      focusable="false"
      className={'about-art about-art-' + kind}
    >
      <g stroke="currentColor" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx="300" cy="435" rx="255" ry="18" fill="#F3E6DE" stroke="none" />
        {kind === 'door' ? (
          <>
            <path d="M125 420V105L422 65V420" fill="#FF5400" />
            <path d="M155 420V130L397 98V420" fill="#000" />
            <path d="M155 130L275 166V440L155 420Z" fill="#FDF8F5" />
            <path d="M397 98L315 163V440L397 420Z" fill="#F8B89B" />
            <circle cx="248" cy="290" r="5" fill="#FF5400" />
            <circle cx="338" cy="287" r="5" fill="#000" />
            <path d="M105 97L420 54M300 38V16M449 77L473 54M86 129L58 114" fill="none" />
            <path d="M338 408L468 317L533 335L410 437" fill="#FDF8F5" />
            <path d="M432 366L458 346L482 356M455 345L449 364" fill="none" />
            <path d="M46 392L77 340L105 392Z" fill="#FF5400" />
            <path d="M77 340V315" fill="none" />
          </>
        ) : kind === 'pass' ? (
          <>
            <path d="M205 147C110 6 464 0 382 166" fill="none" stroke="#FF5400" strokeWidth="22" />
            <g transform="rotate(-12 300 290)">
              <rect x="145" y="142" width="310" height="290" rx="22" fill="#FDF8F5" />
              <rect x="145" y="142" width="310" height="63" rx="22" fill="#FF5400" />
              <path d="M170 204H430" />
              <circle cx="235" cy="275" r="33" fill="#F8B89B" />
              <path d="M186 361C180 304 290 304 284 361Z" fill="#000" />
              <path d="M325 252H410M325 279H395M325 320H410M325 344H370M180 394H410" fill="none" />
              <path d="M210 156H390" strokeWidth="12" />
            </g>
            <path d="M92 245L65 226M98 290H56M480 308L525 287" fill="none" />
          </>
        ) : (
          <>
            <path d="M70 370L310 430L550 345L310 286Z" fill="#FF5400" />
            <path d="M70 370V398L310 457L550 372V345M310 430V457" fill="#F8B89B" />
            <path d="M105 359V91L469 70V354M105 120L469 99" fill="none" strokeWidth="10" />
            <path
              d="M105 91L140 128L175 87L210 124L245 83L280 120L315 79L350 116L385 75L420 112L469 70"
              fill="none"
            />
            <path d="M175 180L397 166V306L175 320Z" fill="#FDF8F5" />
            <path
              d="M220 286L265 226L303 258L350 205"
              fill="none"
              stroke="#FF5400"
              strokeWidth="16"
            />
            <path d="M132 144L154 194L194 157M400 129L378 180L424 166" fill="#000" />
            <path d="M327 367L363 355L363 387L327 399Z" fill="#000" />
          </>
        )}
      </g>
    </svg>
  );
}
