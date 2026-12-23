/**
 * The five-petal flower, drawn once and reused through <use href="#bloom">.
 */
function BloomSymbol() {
	return (
		<symbol id="bloom" viewBox="0 0 60 60">
			<g fill="currentColor" stroke="#55705A" strokeWidth="1.2" strokeLinejoin="round">
				{[0, 72, 144, 216, 288].map((angle) => (
					<ellipse key={angle} cx="30" cy="15" rx="8.5" ry="12" transform={`rotate(${angle} 30 30)`} />
				))}
			</g>
			<circle cx="30" cy="30" r="5" fill="#F6DE9C" stroke="#55705A" strokeWidth="1.2" />
		</symbol>
	)
}

/**
 * A stem with leaves and three flowers, reused through <use href="#sprig">.
 */
function SprigSymbol() {
	return (
		<symbol id="sprig" viewBox="0 0 220 300">
			<g fill="none" stroke="#55705A" strokeWidth="1.8" strokeLinecap="round">
				<path d="M112 296 C 104 226, 122 150, 102 64" />
				<path d="M110 206 C 84 188, 62 176, 48 146" />
				<path d="M113 164 C 140 146, 160 134, 174 100" />
			</g>
			<g fill="#CFE0CC" stroke="#55705A" strokeWidth="1.4" strokeLinejoin="round">
				<path d="M109 250 c -28 -4 -40 -22 -40 -40 c 24 4 38 18 40 40z" />
				<path d="M111 262 c 28 -6 38 -24 36 -42 c -22 6 -35 20 -36 42z" />
				<path d="M84 186 c -4 -18 4 -30 16 -36 c 4 16 -2 30 -16 36z" />
				<path d="M146 142 c 16 -2 26 6 30 18 c -14 4 -26 -4 -30 -18z" />
			</g>
			<use href="#bloom" x="68" y="30" width="68" height="68" style={{ color: '#F2B8C6' }} />
			<use href="#bloom" x="20" y="116" width="56" height="56" style={{ color: '#D9C9EE' }} />
			<use href="#bloom" x="148" y="72" width="52" height="52" style={{ color: '#F7CDB0' }} />
		</symbol>
	)
}

/**
 * Washi tape with torn ends and a paper grain, reused through <use href="#tape">.
 */
function TapeSymbol() {
	return (
		<>
			<filter id="tapeTex" x="-6%" y="-30%" width="112%" height="160%">
				<feTurbulence type="fractalNoise" baseFrequency="0.11" numOctaves="2" seed="7" result="w" />
				<feDisplacementMap in="SourceGraphic" in2="w" scale="5" xChannelSelector="R" yChannelSelector="G" result="shape" />
				<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3" result="n" />
				<feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.1 0.72" result="a" />
				<feComposite in="a" in2="shape" operator="in" result="fib" />
				<feMerge>
					<feMergeNode in="shape" />
					<feMergeNode in="fib" />
				</feMerge>
			</filter>
			<symbol id="tape" viewBox="0 0 120 34" overflow="visible">
				<path
					filter="url(#tapeTex)"
					fill="currentColor"
					fillOpacity=".93"
					d="M6 3 L116 2 L110 5 L118 8 L111 12 L117 15 L109 19 L118 23 L112 27 L117 32 L4 31 L10 28 L2 25 L9 21 L3 17 L11 13 L2 10 L8 6 Z"
				/>
			</symbol>
		</>
	)
}

/**
 * The flowery paper lining the inside of the envelope, used as fill="url(#lining)".
 */
function LiningPattern() {
	return (
		<pattern id="lining" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
			<rect width="46" height="46" fill="#F8E3E8" />
			<use href="#bloom" x="4" y="5" width="17" height="17" style={{ color: '#FFFEFB' }} />
			<use href="#bloom" x="27" y="28" width="13" height="13" style={{ color: '#F2B8C6' }} />
			<g fill="#B4536B" opacity=".45">
				<circle cx="33" cy="11" r="1.3" />
				<circle cx="11" cy="34" r="1.3" />
			</g>
		</pattern>
	)
}

/**
 * Hidden store of the shared drawings. Render it once, near the top of the page.
 */
export function SvgDefs() {
	return (
		<svg aria-hidden="true" width="0" height="0" className="absolute">
			<BloomSymbol />
			<SprigSymbol />
			<TapeSymbol />
			<LiningPattern />
		</svg>
	)
}
