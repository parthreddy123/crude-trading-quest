const chapterDiagrams = {

// Chapter 1: What Is Crude Oil? — Geological cross-section
1: `<svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg" fill="none">
  <style>text{font-family:Inter,sans-serif;fill:var(--text)}.dim{fill:var(--dim)}.label{font-size:10px;font-weight:600}.sub{font-size:9px}.title{font-size:12px;font-weight:700}</style>
  <text x="250" y="18" text-anchor="middle" class="title">Geological Formation of Crude Oil</text>
  <!-- Surface layer -->
  <rect x="50" y="32" width="400" height="36" rx="3" fill="var(--green)" opacity="0.18" stroke="var(--green)" stroke-width="1"/>
  <text x="70" y="48" class="label" fill="var(--green)">Surface</text>
  <text x="70" y="60" class="sub dim">Topsoil, vegetation, water table</text>
  <!-- Sedimentary rock -->
  <rect x="50" y="72" width="400" height="36" rx="3" fill="var(--gold)" opacity="0.15" stroke="var(--gold)" stroke-width="1"/>
  <text x="70" y="88" class="label" fill="var(--gold)">Sedimentary Rock</text>
  <text x="70" y="100" class="sub dim">Sandstone, limestone layers</text>
  <!-- Cap rock -->
  <rect x="50" y="112" width="400" height="32" rx="3" fill="var(--border)" opacity="0.4" stroke="var(--border)" stroke-width="1.5"/>
  <text x="70" y="132" class="label" fill="var(--dim)">Cap Rock (Seal)</text>
  <!-- Reservoir -->
  <rect x="50" y="148" width="400" height="50" rx="3" fill="var(--cyan)" opacity="0.18" stroke="var(--cyan)" stroke-width="1.5"/>
  <text x="70" y="168" class="label" fill="var(--cyan)">Reservoir Rock</text>
  <text x="70" y="182" class="sub dim">Porous sandstone trapping oil &amp; gas</text>
  <!-- Oil droplets in reservoir -->
  <circle cx="300" cy="168" r="4" fill="var(--gold)" opacity="0.6"/>
  <circle cx="320" cy="175" r="3" fill="var(--gold)" opacity="0.5"/>
  <circle cx="340" cy="165" r="5" fill="var(--gold)" opacity="0.6"/>
  <circle cx="360" cy="173" r="3.5" fill="var(--gold)" opacity="0.5"/>
  <circle cx="380" cy="168" r="4" fill="var(--gold)" opacity="0.6"/>
  <circle cx="400" cy="176" r="3" fill="var(--gold)" opacity="0.5"/>
  <!-- Source rock -->
  <rect x="50" y="202" width="400" height="40" rx="3" fill="var(--accent)" opacity="0.15" stroke="var(--accent)" stroke-width="1"/>
  <text x="70" y="220" class="label" fill="var(--accent)">Source Rock</text>
  <text x="70" y="232" class="sub dim">Organic-rich shale (kerogen) — origin of hydrocarbons</text>
  <!-- Depth arrow -->
  <line x1="30" y1="35" x2="30" y2="240" stroke="var(--dim)" stroke-width="1" stroke-dasharray="3,3"/>
  <polygon points="27,240 30,248 33,240" fill="var(--dim)"/>
  <text x="28" y="268" text-anchor="middle" class="sub dim" transform="rotate(-90,28,170)">Depth (km)</text>
  <!-- Drill -->
  <line x1="380" y1="28" x2="380" y2="170" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="4,2"/>
  <rect x="372" y="20" width="16" height="12" rx="2" fill="var(--red)" opacity="0.3" stroke="var(--red)" stroke-width="1"/>
  <text x="410" y="110" class="sub" fill="var(--red)">Drill</text>
</svg>`,

// Chapter 2: Crude Oil Classification — API Gravity Scale
2: `<svg viewBox="0 0 500 260" xmlns="http://www.w3.org/2000/svg" fill="none">
  <style>text{font-family:Inter,sans-serif;fill:var(--text)}.dim{fill:var(--dim)}.label{font-size:9px;font-weight:600}.sub{font-size:8px}.title{font-size:12px;font-weight:700}.grade{font-size:8px;font-weight:600}</style>
  <text x="250" y="18" text-anchor="middle" class="title">API Gravity Scale &amp; Classification</text>
  <!-- Scale bar background -->
  <defs>
    <linearGradient id="apiGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="var(--red)" stop-opacity="0.7"/>
      <stop offset="35%" stop-color="var(--gold)" stop-opacity="0.7"/>
      <stop offset="70%" stop-color="var(--green)" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="var(--cyan)" stop-opacity="0.7"/>
    </linearGradient>
  </defs>
  <rect x="60" y="50" width="380" height="24" rx="12" fill="url(#apiGrad)" opacity="0.5"/>
  <rect x="60" y="50" width="380" height="24" rx="12" stroke="var(--border)" stroke-width="1" fill="none"/>
  <!-- Scale labels -->
  <text x="60" y="44" text-anchor="middle" class="sub dim">10°</text>
  <text x="155" y="44" text-anchor="middle" class="sub dim">20°</text>
  <text x="250" y="44" text-anchor="middle" class="sub dim">30°</text>
  <text x="345" y="44" text-anchor="middle" class="sub dim">40°</text>
  <text x="440" y="44" text-anchor="middle" class="sub dim">50°+</text>
  <!-- Tick marks -->
  <line x1="60" y1="47" x2="60" y2="50" stroke="var(--dim)" stroke-width="1"/>
  <line x1="155" y1="47" x2="155" y2="50" stroke="var(--dim)" stroke-width="1"/>
  <line x1="250" y1="47" x2="250" y2="50" stroke="var(--dim)" stroke-width="1"/>
  <line x1="345" y1="47" x2="345" y2="50" stroke="var(--dim)" stroke-width="1"/>
  <line x1="440" y1="47" x2="440" y2="50" stroke="var(--dim)" stroke-width="1"/>
  <!-- Category brackets -->
  <rect x="60" y="82" width="115" height="20" rx="4" fill="var(--red)" opacity="0.15" stroke="var(--red)" stroke-width="0.8"/>
  <text x="117" y="95" text-anchor="middle" class="label" fill="var(--red)">Heavy (&lt;22°)</text>
  <rect x="175" y="82" width="130" height="20" rx="4" fill="var(--gold)" opacity="0.15" stroke="var(--gold)" stroke-width="0.8"/>
  <text x="240" y="95" text-anchor="middle" class="label" fill="var(--gold)">Medium (22-31°)</text>
  <rect x="305" y="82" width="135" height="20" rx="4" fill="var(--green)" opacity="0.15" stroke="var(--green)" stroke-width="0.8"/>
  <text x="372" y="95" text-anchor="middle" class="label" fill="var(--green)">Light (31°+)</text>
  <!-- Grade markers -->
  <!-- Venezuelan Boscan ~10° -->
  <line x1="65" y1="74" x2="65" y2="112" stroke="var(--red)" stroke-width="1" stroke-dasharray="2,2"/>
  <circle cx="65" cy="62" r="4" fill="var(--red)" opacity="0.7"/>
  <rect x="20" y="114" width="90" height="30" rx="4" fill="var(--code-bg)" stroke="var(--red)" stroke-width="0.8"/>
  <text x="65" y="127" text-anchor="middle" class="grade" fill="var(--red)">Boscan</text>
  <text x="65" y="138" text-anchor="middle" class="sub dim">Venezuela ~10°</text>
  <!-- Arab Heavy ~27° -->
  <line x1="222" y1="74" x2="222" y2="150" stroke="var(--gold)" stroke-width="1" stroke-dasharray="2,2"/>
  <circle cx="222" cy="62" r="4" fill="var(--gold)" opacity="0.7"/>
  <rect x="177" y="152" width="90" height="30" rx="4" fill="var(--code-bg)" stroke="var(--gold)" stroke-width="0.8"/>
  <text x="222" y="165" text-anchor="middle" class="grade" fill="var(--gold)">Arab Heavy</text>
  <text x="222" y="176" text-anchor="middle" class="sub dim">Saudi ~27°</text>
  <!-- Dubai ~31° -->
  <line x1="270" y1="74" x2="270" y2="112" stroke="var(--gold)" stroke-width="1" stroke-dasharray="2,2"/>
  <circle cx="270" cy="62" r="4" fill="var(--gold)" opacity="0.7"/>
  <rect x="240" y="114" width="60" height="30" rx="4" fill="var(--code-bg)" stroke="var(--gold)" stroke-width="0.8"/>
  <text x="270" y="127" text-anchor="middle" class="grade" fill="var(--gold)">Dubai</text>
  <text x="270" y="138" text-anchor="middle" class="sub dim">UAE ~31°</text>
  <!-- Brent ~38° -->
  <line x1="333" y1="74" x2="333" y2="152" stroke="var(--green)" stroke-width="1" stroke-dasharray="2,2"/>
  <circle cx="333" cy="62" r="4" fill="var(--green)" opacity="0.7"/>
  <rect x="298" y="152" width="70" height="30" rx="4" fill="var(--code-bg)" stroke="var(--green)" stroke-width="0.8"/>
  <text x="333" y="165" text-anchor="middle" class="grade" fill="var(--green)">Brent</text>
  <text x="333" y="176" text-anchor="middle" class="sub dim">North Sea ~38°</text>
  <!-- WTI ~39.6° -->
  <line x1="365" y1="74" x2="365" y2="112" stroke="var(--green)" stroke-width="1" stroke-dasharray="2,2"/>
  <circle cx="365" cy="62" r="4" fill="var(--green)" opacity="0.7"/>
  <rect x="340" y="114" width="50" height="30" rx="4" fill="var(--code-bg)" stroke="var(--green)" stroke-width="0.8"/>
  <text x="365" y="127" text-anchor="middle" class="grade" fill="var(--green)">WTI</text>
  <text x="365" y="138" text-anchor="middle" class="sub dim">US ~40°</text>
  <!-- Condensate ~50°+ -->
  <line x1="430" y1="74" x2="430" y2="112" stroke="var(--cyan)" stroke-width="1" stroke-dasharray="2,2"/>
  <circle cx="430" cy="62" r="4" fill="var(--cyan)" opacity="0.7"/>
  <rect x="395" y="114" width="70" height="30" rx="4" fill="var(--code-bg)" stroke="var(--cyan)" stroke-width="0.8"/>
  <text x="430" y="127" text-anchor="middle" class="grade" fill="var(--cyan)">Condensate</text>
  <text x="430" y="138" text-anchor="middle" class="sub dim">~50°+</text>
  <!-- Sulfur axis -->
  <text x="250" y="210" text-anchor="middle" class="label" fill="var(--text)">Sulfur Content</text>
  <rect x="80" y="218" width="150" height="18" rx="4" fill="var(--green)" opacity="0.15" stroke="var(--green)" stroke-width="0.8"/>
  <text x="155" y="231" text-anchor="middle" class="sub" fill="var(--green)">Sweet (&lt;0.5% S)</text>
  <rect x="270" y="218" width="150" height="18" rx="4" fill="var(--red)" opacity="0.15" stroke="var(--red)" stroke-width="0.8"/>
  <text x="345" y="231" text-anchor="middle" class="sub" fill="var(--red)">Sour (&gt;0.5% S)</text>
  <text x="250" y="252" text-anchor="middle" class="sub dim">Light-sweet crudes (Brent, WTI) command higher prices</text>
</svg>`,

// Chapter 3: Global Crude Grades — World map with producing regions
3: `<svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg" fill="none">
  <style>text{font-family:Inter,sans-serif;fill:var(--text)}.dim{fill:var(--dim)}.label{font-size:9px;font-weight:600}.sub{font-size:7.5px}.title{font-size:12px;font-weight:700}.region{font-size:8px;font-weight:600}</style>
  <text x="250" y="18" text-anchor="middle" class="title">Key Global Crude Grades &amp; Producing Regions</text>
  <!-- Simplified world map outline -->
  <rect x="20" y="30" width="460" height="210" rx="6" fill="var(--code-bg)" stroke="var(--border)" stroke-width="0.8"/>
  <!-- Grid lines for reference -->
  <line x1="20" y1="120" x2="480" y2="120" stroke="var(--border)" stroke-width="0.3" stroke-dasharray="4,4"/>
  <text x="485" y="123" class="sub dim">Equator</text>
  <!-- North America / US Gulf -->
  <circle cx="115" cy="95" r="18" fill="var(--green)" opacity="0.15" stroke="var(--green)" stroke-width="1"/>
  <text x="115" y="93" text-anchor="middle" class="region" fill="var(--green)">US Gulf</text>
  <text x="115" y="102" text-anchor="middle" class="sub" fill="var(--green)">WTI, Mars</text>
  <text x="115" y="110" text-anchor="middle" class="sub dim">LLS, Midland</text>
  <!-- Canada -->
  <circle cx="105" cy="60" r="14" fill="var(--gold)" opacity="0.15" stroke="var(--gold)" stroke-width="1"/>
  <text x="105" y="59" text-anchor="middle" class="region" fill="var(--gold)">Canada</text>
  <text x="105" y="68" text-anchor="middle" class="sub" fill="var(--gold)">WCS</text>
  <!-- North Sea -->
  <circle cx="250" cy="62" r="18" fill="var(--cyan)" opacity="0.15" stroke="var(--cyan)" stroke-width="1"/>
  <text x="250" y="60" text-anchor="middle" class="region" fill="var(--cyan)">North Sea</text>
  <text x="250" y="69" text-anchor="middle" class="sub" fill="var(--cyan)">Brent, Forties</text>
  <text x="250" y="77" text-anchor="middle" class="sub dim">Ekofisk, Oseberg</text>
  <!-- Russia -->
  <circle cx="350" cy="58" r="18" fill="var(--pink)" opacity="0.15" stroke="var(--pink)" stroke-width="1"/>
  <text x="350" y="56" text-anchor="middle" class="region" fill="var(--pink)">Russia</text>
  <text x="350" y="65" text-anchor="middle" class="sub" fill="var(--pink)">Urals, ESPO</text>
  <text x="350" y="73" text-anchor="middle" class="sub dim">Sokol</text>
  <!-- Middle East -->
  <circle cx="335" cy="115" r="24" fill="var(--gold)" opacity="0.15" stroke="var(--gold)" stroke-width="1.5"/>
  <text x="335" y="108" text-anchor="middle" class="region" fill="var(--gold)">Middle East</text>
  <text x="335" y="117" text-anchor="middle" class="sub" fill="var(--gold)">Dubai, Oman</text>
  <text x="335" y="126" text-anchor="middle" class="sub dim">Arab Lt/Hvy, Murban</text>
  <text x="335" y="134" text-anchor="middle" class="sub dim">Basrah, Kuwait</text>
  <!-- West Africa -->
  <circle cx="235" cy="140" r="18" fill="var(--accent)" opacity="0.15" stroke="var(--accent)" stroke-width="1"/>
  <text x="235" y="137" text-anchor="middle" class="region" fill="var(--accent)">W. Africa</text>
  <text x="235" y="146" text-anchor="middle" class="sub" fill="var(--accent)">Bonny Lt, Forcados</text>
  <text x="235" y="154" text-anchor="middle" class="sub dim">Djeno, Cabinda</text>
  <!-- Latin America -->
  <circle cx="130" cy="160" r="16" fill="var(--red)" opacity="0.15" stroke="var(--red)" stroke-width="1"/>
  <text x="130" y="157" text-anchor="middle" class="region" fill="var(--red)">LatAm</text>
  <text x="130" y="166" text-anchor="middle" class="sub" fill="var(--red)">Maya, Merey</text>
  <text x="130" y="174" text-anchor="middle" class="sub dim">Castilla</text>
  <!-- Asia-Pacific -->
  <circle cx="430" cy="130" r="16" fill="var(--cyan)" opacity="0.15" stroke="var(--cyan)" stroke-width="1"/>
  <text x="430" y="128" text-anchor="middle" class="region" fill="var(--cyan)">Asia-Pac</text>
  <text x="430" y="137" text-anchor="middle" class="sub" fill="var(--cyan)">Tapis, Minas</text>
  <text x="430" y="145" text-anchor="middle" class="sub dim">Daqing, Cossack</text>
  <!-- Legend -->
  <text x="250" y="258" text-anchor="middle" class="sub dim">Benchmarks: Brent (Global), WTI (Americas), Dubai/Oman (Asia)</text>
  <text x="250" y="272" text-anchor="middle" class="sub dim">Each region's crude has unique API gravity &amp; sulfur characteristics</text>
</svg>`,

// Chapter 4: Crude Oil Pricing — Flow diagram
4: `<svg viewBox="0 0 500 260" xmlns="http://www.w3.org/2000/svg" fill="none">
  <style>text{font-family:Inter,sans-serif;fill:var(--text)}.dim{fill:var(--dim)}.label{font-size:9px;font-weight:600}.sub{font-size:8px}.title{font-size:12px;font-weight:700}.val{font-size:11px;font-weight:700}</style>
  <text x="250" y="18" text-anchor="middle" class="title">How Crude Oil Is Priced</text>
  <!-- Price reporting agencies -->
  <rect x="30" y="36" width="90" height="36" rx="6" fill="var(--accent)" opacity="0.15" stroke="var(--accent)" stroke-width="1"/>
  <text x="75" y="52" text-anchor="middle" class="label" fill="var(--accent)">Platts (S&amp;P)</text>
  <text x="75" y="63" text-anchor="middle" class="sub dim">Price assessments</text>
  <rect x="140" y="36" width="90" height="36" rx="6" fill="var(--accent)" opacity="0.15" stroke="var(--accent)" stroke-width="1"/>
  <text x="185" y="52" text-anchor="middle" class="label" fill="var(--accent)">Argus</text>
  <text x="185" y="63" text-anchor="middle" class="sub dim">Price assessments</text>
  <rect x="250" y="36" width="90" height="36" rx="6" fill="var(--cyan)" opacity="0.15" stroke="var(--cyan)" stroke-width="1"/>
  <text x="295" y="52" text-anchor="middle" class="label" fill="var(--cyan)">ICE</text>
  <text x="295" y="63" text-anchor="middle" class="sub dim">Futures exchange</text>
  <rect x="360" y="36" width="90" height="36" rx="6" fill="var(--cyan)" opacity="0.15" stroke="var(--cyan)" stroke-width="1"/>
  <text x="405" y="52" text-anchor="middle" class="label" fill="var(--cyan)">NYMEX</text>
  <text x="405" y="63" text-anchor="middle" class="sub dim">Futures exchange</text>
  <!-- Arrows down to benchmark -->
  <line x1="75" y1="72" x2="220" y2="100" stroke="var(--accent)" stroke-width="1"/>
  <line x1="185" y1="72" x2="240" y2="100" stroke="var(--accent)" stroke-width="1"/>
  <line x1="295" y1="72" x2="260" y2="100" stroke="var(--cyan)" stroke-width="1"/>
  <line x1="405" y1="72" x2="280" y2="100" stroke="var(--cyan)" stroke-width="1"/>
  <!-- Benchmark box -->
  <rect x="170" y="98" width="160" height="42" rx="8" fill="var(--gold)" opacity="0.18" stroke="var(--gold)" stroke-width="1.5"/>
  <text x="250" y="115" text-anchor="middle" class="label" fill="var(--gold)">Benchmark Price</text>
  <text x="250" y="131" text-anchor="middle" class="val" fill="var(--gold)">e.g. Brent $75.00/bbl</text>
  <!-- Plus/minus differential -->
  <line x1="250" y1="140" x2="250" y2="160" stroke="var(--text)" stroke-width="1.5"/>
  <polygon points="245,157 250,165 255,157" fill="var(--text)"/>
  <rect x="170" y="166" width="160" height="36" rx="8" fill="var(--pink)" opacity="0.15" stroke="var(--pink)" stroke-width="1"/>
  <text x="250" y="181" text-anchor="middle" class="label" fill="var(--pink)">+/- Differential</text>
  <text x="250" y="194" text-anchor="middle" class="sub dim">Quality, location, timing</text>
  <!-- Differential factors -->
  <rect x="30" y="170" width="120" height="28" rx="4" fill="var(--code-bg)" stroke="var(--border)" stroke-width="0.5"/>
  <text x="90" y="183" text-anchor="middle" class="sub dim">Quality (API, sulfur)</text>
  <text x="90" y="193" text-anchor="middle" class="sub dim">e.g. +$1.50 sweet premium</text>
  <line x1="150" y1="184" x2="170" y2="184" stroke="var(--border)" stroke-width="0.8"/>
  <rect x="350" y="170" width="120" height="28" rx="4" fill="var(--code-bg)" stroke="var(--border)" stroke-width="0.5"/>
  <text x="410" y="183" text-anchor="middle" class="sub dim">Freight / Location</text>
  <text x="410" y="193" text-anchor="middle" class="sub dim">e.g. -$2.00 FOB discount</text>
  <line x1="330" y1="184" x2="350" y2="184" stroke="var(--border)" stroke-width="0.8"/>
  <!-- Final delivered price -->
  <line x1="250" y1="202" x2="250" y2="218" stroke="var(--text)" stroke-width="1.5"/>
  <polygon points="245,215 250,223 255,215" fill="var(--text)"/>
  <rect x="160" y="224" width="180" height="30" rx="8" fill="var(--green)" opacity="0.18" stroke="var(--green)" stroke-width="1.5"/>
  <text x="250" y="238" text-anchor="middle" class="label" fill="var(--green)">Delivered Price</text>
  <text x="250" y="249" text-anchor="middle" class="val" fill="var(--green)">$74.50/bbl CIF</text>
</svg>`,

// Chapter 5: OPEC & Supply Politics — Organizational chart
5: `<svg viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg" fill="none">
  <style>text{font-family:Inter,sans-serif;fill:var(--text)}.dim{fill:var(--dim)}.label{font-size:9px;font-weight:600}.sub{font-size:7px}.title{font-size:12px;font-weight:700}.member{font-size:7.5px}</style>
  <text x="250" y="18" text-anchor="middle" class="title">OPEC &amp; OPEC+ Structure</text>
  <!-- OPEC core header -->
  <rect x="150" y="30" width="200" height="30" rx="6" fill="var(--gold)" opacity="0.2" stroke="var(--gold)" stroke-width="1.5"/>
  <text x="250" y="49" text-anchor="middle" class="label" fill="var(--gold)">OPEC (13 Members)</text>
  <!-- Connecting line down -->
  <line x1="250" y1="60" x2="250" y2="72" stroke="var(--gold)" stroke-width="1"/>
  <!-- OPEC members grid -->
  <rect x="40" y="72" width="420" height="68" rx="6" fill="var(--gold)" opacity="0.08" stroke="var(--gold)" stroke-width="0.8"/>
  <!-- Row 1 -->
  <rect x="52" y="78" width="72" height="20" rx="3" fill="var(--code-bg)" stroke="var(--gold)" stroke-width="0.5"/>
  <text x="88" y="92" text-anchor="middle" class="member" fill="var(--gold)">Saudi Arabia</text>
  <rect x="132" y="78" width="52" height="20" rx="3" fill="var(--code-bg)" stroke="var(--gold)" stroke-width="0.5"/>
  <text x="158" y="92" text-anchor="middle" class="member" fill="var(--gold)">Iraq</text>
  <rect x="192" y="78" width="52" height="20" rx="3" fill="var(--code-bg)" stroke="var(--gold)" stroke-width="0.5"/>
  <text x="218" y="92" text-anchor="middle" class="member" fill="var(--gold)">Iran</text>
  <rect x="252" y="78" width="52" height="20" rx="3" fill="var(--code-bg)" stroke="var(--gold)" stroke-width="0.5"/>
  <text x="278" y="92" text-anchor="middle" class="member" fill="var(--gold)">Kuwait</text>
  <rect x="312" y="78" width="52" height="20" rx="3" fill="var(--code-bg)" stroke="var(--gold)" stroke-width="0.5"/>
  <text x="338" y="92" text-anchor="middle" class="member" fill="var(--gold)">UAE</text>
  <rect x="372" y="78" width="76" height="20" rx="3" fill="var(--code-bg)" stroke="var(--gold)" stroke-width="0.5"/>
  <text x="410" y="92" text-anchor="middle" class="member" fill="var(--gold)">Venezuela</text>
  <!-- Row 2 -->
  <rect x="52" y="104" width="52" height="20" rx="3" fill="var(--code-bg)" stroke="var(--gold)" stroke-width="0.5"/>
  <text x="78" y="118" text-anchor="middle" class="member" fill="var(--gold)">Libya</text>
  <rect x="112" y="104" width="62" height="20" rx="3" fill="var(--code-bg)" stroke="var(--gold)" stroke-width="0.5"/>
  <text x="143" y="118" text-anchor="middle" class="member" fill="var(--gold)">Algeria</text>
  <rect x="182" y="104" width="62" height="20" rx="3" fill="var(--code-bg)" stroke="var(--gold)" stroke-width="0.5"/>
  <text x="213" y="118" text-anchor="middle" class="member" fill="var(--gold)">Nigeria</text>
  <rect x="252" y="104" width="56" height="20" rx="3" fill="var(--code-bg)" stroke="var(--gold)" stroke-width="0.5"/>
  <text x="280" y="118" text-anchor="middle" class="member" fill="var(--gold)">Angola</text>
  <rect x="316" y="104" width="56" height="20" rx="3" fill="var(--code-bg)" stroke="var(--gold)" stroke-width="0.5"/>
  <text x="344" y="118" text-anchor="middle" class="member" fill="var(--gold)">Congo</text>
  <rect x="380" y="104" width="68" height="20" rx="3" fill="var(--code-bg)" stroke="var(--gold)" stroke-width="0.5"/>
  <text x="414" y="118" text-anchor="middle" class="member" fill="var(--gold)">Eq. Guinea</text>
  <text x="474" y="118" text-anchor="end" class="member" fill="var(--gold)">Gabon</text>
  <!-- Plus sign -->
  <text x="250" y="156" text-anchor="middle" font-size="16" font-weight="700" fill="var(--accent)">+</text>
  <!-- OPEC+ partners -->
  <rect x="100" y="164" width="300" height="26" rx="6" fill="var(--accent)" opacity="0.15" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="250" y="181" text-anchor="middle" class="label" fill="var(--accent)">OPEC+ Partners (10 Non-OPEC)</text>
  <line x1="250" y1="190" x2="250" y2="198" stroke="var(--accent)" stroke-width="1"/>
  <rect x="40" y="198" width="420" height="38" rx="6" fill="var(--accent)" opacity="0.06" stroke="var(--accent)" stroke-width="0.8"/>
  <rect x="52" y="204" width="52" height="20" rx="3" fill="var(--code-bg)" stroke="var(--accent)" stroke-width="0.5"/>
  <text x="78" y="218" text-anchor="middle" class="member" fill="var(--accent)">Russia</text>
  <rect x="112" y="204" width="65" height="20" rx="3" fill="var(--code-bg)" stroke="var(--accent)" stroke-width="0.5"/>
  <text x="144" y="218" text-anchor="middle" class="member" fill="var(--accent)">Kazakhstan</text>
  <rect x="185" y="204" width="56" height="20" rx="3" fill="var(--code-bg)" stroke="var(--accent)" stroke-width="0.5"/>
  <text x="213" y="218" text-anchor="middle" class="member" fill="var(--accent)">Mexico</text>
  <rect x="249" y="204" width="48" height="20" rx="3" fill="var(--code-bg)" stroke="var(--accent)" stroke-width="0.5"/>
  <text x="273" y="218" text-anchor="middle" class="member" fill="var(--accent)">Oman</text>
  <rect x="305" y="204" width="68" height="20" rx="3" fill="var(--code-bg)" stroke="var(--accent)" stroke-width="0.5"/>
  <text x="339" y="218" text-anchor="middle" class="member" fill="var(--accent)">Azerbaijan</text>
  <rect x="381" y="204" width="68" height="20" rx="3" fill="var(--code-bg)" stroke="var(--accent)" stroke-width="0.5"/>
  <text x="415" y="218" text-anchor="middle" class="member" fill="var(--accent)">Malaysia+</text>
  <!-- Quota concept -->
  <rect x="80" y="248" width="340" height="40" rx="6" fill="var(--code-bg)" stroke="var(--border)" stroke-width="1"/>
  <text x="250" y="264" text-anchor="middle" class="label" fill="var(--text)">Production Quota System</text>
  <text x="250" y="278" text-anchor="middle" class="sub dim">OPEC+ sets collective output targets to manage global supply &amp; stabilize prices</text>
</svg>`,

// Chapter 6: Physical Trading — Tanker voyage diagram
6: `<svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg" fill="none">
  <style>text{font-family:Inter,sans-serif;fill:var(--text)}.dim{fill:var(--dim)}.label{font-size:9px;font-weight:600}.sub{font-size:8px}.title{font-size:12px;font-weight:700}.doc{font-size:7.5px;font-weight:600}</style>
  <text x="250" y="18" text-anchor="middle" class="title">Physical Crude Oil Trading — Voyage Flow</text>
  <!-- Loading port -->
  <rect x="20" y="55" width="100" height="60" rx="8" fill="var(--gold)" opacity="0.18" stroke="var(--gold)" stroke-width="1.5"/>
  <text x="70" y="75" text-anchor="middle" class="label" fill="var(--gold)">Loading Port</text>
  <text x="70" y="88" text-anchor="middle" class="sub dim">Ras Tanura</text>
  <text x="70" y="100" text-anchor="middle" class="sub dim">Saudi Arabia</text>
  <!-- Sea route -->
  <line x1="120" y1="85" x2="180" y2="85" stroke="var(--cyan)" stroke-width="1.5"/>
  <!-- Tanker icon (simplified ship) -->
  <rect x="180" y="68" width="140" height="34" rx="4" fill="var(--cyan)" opacity="0.12" stroke="var(--cyan)" stroke-width="1"/>
  <polygon points="320,75 340,85 320,95" fill="var(--cyan)" opacity="0.4" stroke="var(--cyan)" stroke-width="0.8"/>
  <text x="250" y="83" text-anchor="middle" class="label" fill="var(--cyan)">VLCC Tanker</text>
  <text x="250" y="96" text-anchor="middle" class="sub dim">~2M barrels, 30-45 days</text>
  <!-- Sea route continued -->
  <line x1="340" y1="85" x2="380" y2="85" stroke="var(--cyan)" stroke-width="1.5"/>
  <polygon points="377,81 385,85 377,89" fill="var(--cyan)"/>
  <!-- Discharge port -->
  <rect x="380" y="55" width="100" height="60" rx="8" fill="var(--green)" opacity="0.18" stroke="var(--green)" stroke-width="1.5"/>
  <text x="430" y="75" text-anchor="middle" class="label" fill="var(--green)">Discharge Port</text>
  <text x="430" y="88" text-anchor="middle" class="sub dim">Jamnagar</text>
  <text x="430" y="100" text-anchor="middle" class="sub dim">India</text>
  <!-- Wave decoration -->
  <path d="M130,108 Q145,100 160,108 Q175,116 190,108 Q205,100 220,108 Q235,116 250,108 Q265,100 280,108 Q295,116 310,108 Q325,100 340,108 Q355,116 370,108" stroke="var(--cyan)" stroke-width="0.8" opacity="0.3" fill="none"/>
  <!-- Key documents section -->
  <text x="250" y="140" text-anchor="middle" class="label" fill="var(--text)">Key Trading Documents</text>
  <!-- Document boxes -->
  <rect x="20" y="150" width="105" height="50" rx="5" fill="var(--accent)" opacity="0.1" stroke="var(--accent)" stroke-width="0.8"/>
  <text x="72" y="166" text-anchor="middle" class="doc" fill="var(--accent)">Bill of Lading (B/L)</text>
  <text x="72" y="178" text-anchor="middle" class="sub dim">Title document for</text>
  <text x="72" y="188" text-anchor="middle" class="sub dim">cargo ownership</text>
  <rect x="138" y="150" width="105" height="50" rx="5" fill="var(--pink)" opacity="0.1" stroke="var(--pink)" stroke-width="0.8"/>
  <text x="190" y="166" text-anchor="middle" class="doc" fill="var(--pink)">Letter of Credit (L/C)</text>
  <text x="190" y="178" text-anchor="middle" class="sub dim">Bank guarantee of</text>
  <text x="190" y="188" text-anchor="middle" class="sub dim">payment to seller</text>
  <rect x="256" y="150" width="105" height="50" rx="5" fill="var(--gold)" opacity="0.1" stroke="var(--gold)" stroke-width="0.8"/>
  <text x="308" y="166" text-anchor="middle" class="doc" fill="var(--gold)">Certificate of Origin</text>
  <text x="308" y="178" text-anchor="middle" class="sub dim">Grade, quality specs,</text>
  <text x="308" y="188" text-anchor="middle" class="sub dim">origin country</text>
  <rect x="374" y="150" width="105" height="50" rx="5" fill="var(--green)" opacity="0.1" stroke="var(--green)" stroke-width="0.8"/>
  <text x="426" y="166" text-anchor="middle" class="doc" fill="var(--green)">Charter Party</text>
  <text x="426" y="178" text-anchor="middle" class="sub dim">Ship hire contract</text>
  <text x="426" y="188" text-anchor="middle" class="sub dim">(voyage / time)</text>
  <!-- Pricing terms -->
  <text x="250" y="222" text-anchor="middle" class="label" fill="var(--text)">Common Pricing Terms</text>
  <rect x="60" y="230" width="90" height="24" rx="4" fill="var(--code-bg)" stroke="var(--border)" stroke-width="0.5"/>
  <text x="105" y="244" text-anchor="middle" class="sub" fill="var(--cyan)">FOB</text>
  <text x="105" y="253" text-anchor="middle" class="sub dim">Free on Board</text>
  <rect x="170" y="230" width="90" height="24" rx="4" fill="var(--code-bg)" stroke="var(--border)" stroke-width="0.5"/>
  <text x="215" y="244" text-anchor="middle" class="sub" fill="var(--gold)">CIF</text>
  <text x="215" y="253" text-anchor="middle" class="sub dim">Cost+Ins+Freight</text>
  <rect x="280" y="230" width="90" height="24" rx="4" fill="var(--code-bg)" stroke="var(--border)" stroke-width="0.5"/>
  <text x="325" y="244" text-anchor="middle" class="sub" fill="var(--green)">DES</text>
  <text x="325" y="253" text-anchor="middle" class="sub dim">Delivered Ex Ship</text>
  <text x="250" y="275" text-anchor="middle" class="sub dim">Typical cargo: 500k-2M barrels per VLCC shipment</text>
</svg>`,

// Chapter 7: Paper Trading & Derivatives — Futures curves
7: `<svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg" fill="none">
  <style>text{font-family:Inter,sans-serif;fill:var(--text)}.dim{fill:var(--dim)}.label{font-size:9px;font-weight:600}.sub{font-size:8px}.title{font-size:12px;font-weight:700}.axis{font-size:7.5px;fill:var(--dim)}</style>
  <text x="250" y="18" text-anchor="middle" class="title">Futures Curve: Contango vs Backwardation</text>
  <!-- Chart area -->
  <!-- Y axis -->
  <line x1="70" y1="40" x2="70" y2="210" stroke="var(--border)" stroke-width="1"/>
  <text x="25" y="130" text-anchor="middle" class="label" transform="rotate(-90,25,130)">Price ($/bbl)</text>
  <!-- Y axis labels -->
  <text x="64" y="54" text-anchor="end" class="axis">82</text>
  <text x="64" y="86" text-anchor="end" class="axis">79</text>
  <text x="64" y="118" text-anchor="end" class="axis">76</text>
  <text x="64" y="150" text-anchor="end" class="axis">73</text>
  <text x="64" y="182" text-anchor="end" class="axis">70</text>
  <text x="64" y="210" text-anchor="end" class="axis">67</text>
  <!-- Y grid lines -->
  <line x1="70" y1="50" x2="460" y2="50" stroke="var(--border)" stroke-width="0.3" stroke-dasharray="3,3"/>
  <line x1="70" y1="82" x2="460" y2="82" stroke="var(--border)" stroke-width="0.3" stroke-dasharray="3,3"/>
  <line x1="70" y1="114" x2="460" y2="114" stroke="var(--border)" stroke-width="0.3" stroke-dasharray="3,3"/>
  <line x1="70" y1="146" x2="460" y2="146" stroke="var(--border)" stroke-width="0.3" stroke-dasharray="3,3"/>
  <line x1="70" y1="178" x2="460" y2="178" stroke="var(--border)" stroke-width="0.3" stroke-dasharray="3,3"/>
  <!-- X axis -->
  <line x1="70" y1="210" x2="460" y2="210" stroke="var(--border)" stroke-width="1"/>
  <text x="250" y="232" text-anchor="middle" class="label">Contract Month (Forward)</text>
  <!-- X axis labels -->
  <text x="100" y="224" text-anchor="middle" class="axis">M1</text>
  <text x="160" y="224" text-anchor="middle" class="axis">M2</text>
  <text x="220" y="224" text-anchor="middle" class="axis">M3</text>
  <text x="280" y="224" text-anchor="middle" class="axis">M6</text>
  <text x="340" y="224" text-anchor="middle" class="axis">M9</text>
  <text x="400" y="224" text-anchor="middle" class="axis">M12</text>
  <text x="445" y="224" text-anchor="middle" class="axis">M18</text>
  <!-- Contango curve (upward sloping — far months > near months) -->
  <path d="M100,170 C140,158 180,148 220,140 Q280,126 340,116 Q400,110 445,106" stroke="var(--cyan)" stroke-width="2" fill="none"/>
  <circle cx="100" cy="170" r="3" fill="var(--cyan)"/>
  <circle cx="445" cy="106" r="3" fill="var(--cyan)"/>
  <!-- Backwardation curve (downward sloping — near months > far months) -->
  <path d="M100,75 C140,88 180,100 220,110 Q280,126 340,138 Q400,148 445,155" stroke="var(--gold)" stroke-width="2" fill="none"/>
  <circle cx="100" cy="75" r="3" fill="var(--gold)"/>
  <circle cx="445" cy="155" r="3" fill="var(--gold)"/>
  <!-- Intersection area -->
  <circle cx="245" cy="128" r="4" fill="var(--text)" opacity="0.3"/>
  <!-- Spot price marker -->
  <line x1="100" y1="40" x2="100" y2="210" stroke="var(--border)" stroke-width="0.5" stroke-dasharray="2,4"/>
  <text x="100" y="42" text-anchor="middle" class="axis">Spot</text>
  <!-- Labels -->
  <rect x="350" y="62" width="110" height="32" rx="5" fill="var(--cyan)" opacity="0.12" stroke="var(--cyan)" stroke-width="0.8"/>
  <text x="405" y="76" text-anchor="middle" class="label" fill="var(--cyan)">Contango</text>
  <text x="405" y="88" text-anchor="middle" class="sub dim">Future &gt; Spot</text>
  <line x1="405" y1="94" x2="440" y2="106" stroke="var(--cyan)" stroke-width="0.8" stroke-dasharray="2,2"/>
  <rect x="350" y="160" width="110" height="32" rx="5" fill="var(--gold)" opacity="0.12" stroke="var(--gold)" stroke-width="0.8"/>
  <text x="405" y="174" text-anchor="middle" class="label" fill="var(--gold)">Backwardation</text>
  <text x="405" y="186" text-anchor="middle" class="sub dim">Spot &gt; Future</text>
  <line x1="405" y1="160" x2="440" y2="155" stroke="var(--gold)" stroke-width="0.8" stroke-dasharray="2,2"/>
  <!-- Key insight -->
  <text x="250" y="252" text-anchor="middle" class="sub dim">Contango: oversupply / storage play | Backwardation: tight supply / immediate demand</text>
  <text x="250" y="268" text-anchor="middle" class="sub dim">Futures contracts: standardized, exchange-traded, settled via margin</text>
</svg>`,

// Chapter 8: Hedging & Risk Management — Payoff diagram
8: `<svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg" fill="none">
  <style>text{font-family:Inter,sans-serif;fill:var(--text)}.dim{fill:var(--dim)}.label{font-size:9px;font-weight:600}.sub{font-size:8px}.title{font-size:12px;font-weight:700}.axis{font-size:7.5px;fill:var(--dim)}</style>
  <text x="250" y="18" text-anchor="middle" class="title">Hedging: Protected vs Unprotected P&amp;L</text>
  <text x="250" y="32" text-anchor="middle" class="sub dim">Airline buying jet fuel — hedged with futures vs unhedged exposure</text>
  <!-- Chart area -->
  <!-- Y axis -->
  <line x1="80" y1="50" x2="80" y2="200" stroke="var(--border)" stroke-width="1"/>
  <text x="30" y="130" text-anchor="middle" class="label" transform="rotate(-90,30,130)">Profit / Loss</text>
  <!-- Y labels -->
  <text x="74" y="65" text-anchor="end" class="axis">+Profit</text>
  <text x="74" y="200" text-anchor="end" class="axis">-Loss</text>
  <!-- X axis -->
  <line x1="80" y1="130" x2="440" y2="130" stroke="var(--border)" stroke-width="1"/>
  <text x="260" y="220" text-anchor="middle" class="label">Crude / Fuel Price</text>
  <!-- X labels -->
  <text x="120" y="214" text-anchor="middle" class="axis">$50</text>
  <text x="200" y="214" text-anchor="middle" class="axis">$65</text>
  <text x="260" y="214" text-anchor="middle" class="axis">$75</text>
  <text x="340" y="214" text-anchor="middle" class="axis">$90</text>
  <text x="420" y="214" text-anchor="middle" class="axis">$100</text>
  <!-- Zero line label -->
  <text x="450" y="128" class="axis">$0</text>
  <!-- Grid -->
  <line x1="80" y1="90" x2="440" y2="90" stroke="var(--border)" stroke-width="0.3" stroke-dasharray="3,3"/>
  <line x1="80" y1="170" x2="440" y2="170" stroke="var(--border)" stroke-width="0.3" stroke-dasharray="3,3"/>
  <!-- Hedge price marker -->
  <line x1="260" y1="50" x2="260" y2="200" stroke="var(--border)" stroke-width="0.5" stroke-dasharray="3,3"/>
  <text x="260" y="48" text-anchor="middle" class="axis">Hedge @ $75</text>
  <!-- Unhedged line (diagonal — higher prices = more cost = loss) -->
  <line x1="100" y1="65" x2="430" y2="195" stroke="var(--red)" stroke-width="2"/>
  <circle cx="100" cy="65" r="3" fill="var(--red)"/>
  <circle cx="430" cy="195" r="3" fill="var(--red)"/>
  <!-- Hedged line (flattened beyond hedge point) -->
  <line x1="100" y1="75" x2="240" y2="120" stroke="var(--green)" stroke-width="2"/>
  <line x1="240" y1="120" x2="430" y2="140" stroke="var(--green)" stroke-width="2"/>
  <circle cx="100" cy="75" r="3" fill="var(--green)"/>
  <circle cx="430" cy="140" r="3" fill="var(--green)"/>
  <!-- Hedge benefit zone -->
  <path d="M260,130 L430,195 L430,140 Z" fill="var(--green)" opacity="0.08"/>
  <text x="370" y="168" text-anchor="middle" class="sub" fill="var(--green)">Hedge saves</text>
  <!-- Hedge cost zone -->
  <path d="M100,65 L100,75 L230,118 L230,110 Z" fill="var(--red)" opacity="0.06"/>
  <text x="145" y="82" text-anchor="middle" class="sub" fill="var(--red)">Hedge cost</text>
  <!-- Legend -->
  <line x1="100" y1="240" x2="130" y2="240" stroke="var(--red)" stroke-width="2"/>
  <text x="140" y="244" class="label" fill="var(--red)">Unhedged</text>
  <text x="140" y="255" class="sub dim">Full exposure to price swings</text>
  <line x1="280" y1="240" x2="310" y2="240" stroke="var(--green)" stroke-width="2"/>
  <text x="320" y="244" class="label" fill="var(--green)">Hedged</text>
  <text x="320" y="255" class="sub dim">Capped downside via futures</text>
  <text x="250" y="275" text-anchor="middle" class="sub dim">Tools: Futures, Swaps, Options (puts/calls), Collars</text>
</svg>`,

// Chapter 9: Price Formation — Platts MOC window timeline
9: `<svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg" fill="none">
  <style>text{font-family:Inter,sans-serif;fill:var(--text)}.dim{fill:var(--dim)}.label{font-size:9px;font-weight:600}.sub{font-size:8px}.title{font-size:12px;font-weight:700}.time{font-size:8px;font-weight:700}.price{font-size:10px;font-weight:700}</style>
  <text x="250" y="18" text-anchor="middle" class="title">Platts MOC — Market on Close Price Assessment</text>
  <text x="250" y="34" text-anchor="middle" class="sub dim">Singapore Window for Dubai/Oman crude (Asia benchmark)</text>
  <!-- Timeline bar -->
  <rect x="40" y="55" width="420" height="8" rx="4" fill="var(--border)" opacity="0.3"/>
  <!-- Pre-window -->
  <rect x="40" y="55" width="140" height="8" rx="4" fill="var(--dim)" opacity="0.2"/>
  <!-- MOC Window (highlighted) -->
  <rect x="180" y="50" width="160" height="18" rx="6" fill="var(--gold)" opacity="0.25" stroke="var(--gold)" stroke-width="1.5"/>
  <text x="260" y="63" text-anchor="middle" class="label" fill="var(--gold)">MOC Window</text>
  <!-- Post-window -->
  <rect x="340" y="55" width="120" height="8" rx="4" fill="var(--dim)" opacity="0.2"/>
  <!-- Time markers -->
  <line x1="40" y1="72" x2="40" y2="80" stroke="var(--dim)" stroke-width="1"/>
  <text x="40" y="92" text-anchor="middle" class="time dim">3:00 PM</text>
  <line x1="180" y1="72" x2="180" y2="80" stroke="var(--gold)" stroke-width="1.5"/>
  <text x="180" y="92" text-anchor="middle" class="time" fill="var(--gold)">4:00 PM</text>
  <line x1="340" y1="72" x2="340" y2="80" stroke="var(--gold)" stroke-width="1.5"/>
  <text x="340" y="92" text-anchor="middle" class="time" fill="var(--gold)">4:30 PM</text>
  <line x1="460" y1="72" x2="460" y2="80" stroke="var(--dim)" stroke-width="1"/>
  <text x="460" y="92" text-anchor="middle" class="time dim">5:00 PM</text>
  <text x="250" y="104" text-anchor="middle" class="sub dim">Singapore time (SGT)</text>
  <!-- Bid/Offer convergence diagram -->
  <text x="250" y="125" text-anchor="middle" class="label" fill="var(--text)">Price Discovery During Window</text>
  <!-- Price chart area -->
  <rect x="60" y="132" width="380" height="100" rx="4" fill="var(--code-bg)" stroke="var(--border)" stroke-width="0.5"/>
  <!-- Bids (ascending) -->
  <circle cx="90" cy="210" r="4" fill="var(--green)" opacity="0.5"/>
  <circle cx="130" cy="200" r="4" fill="var(--green)" opacity="0.6"/>
  <circle cx="170" cy="192" r="4" fill="var(--green)" opacity="0.6"/>
  <circle cx="210" cy="182" r="5" fill="var(--green)" opacity="0.7"/>
  <circle cx="250" cy="176" r="5" fill="var(--green)" opacity="0.8"/>
  <circle cx="290" cy="172" r="5" fill="var(--green)" opacity="0.9"/>
  <circle cx="330" cy="170" r="5" fill="var(--green)"/>
  <path d="M90,210 Q170,192 250,176 Q310,170 330,170" stroke="var(--green)" stroke-width="1" fill="none" stroke-dasharray="3,2"/>
  <text x="92" y="224" class="sub" fill="var(--green)">Bids</text>
  <!-- Offers (descending) -->
  <circle cx="90" cy="150" r="4" fill="var(--red)" opacity="0.5"/>
  <circle cx="130" cy="158" r="4" fill="var(--red)" opacity="0.6"/>
  <circle cx="170" cy="162" r="4" fill="var(--red)" opacity="0.6"/>
  <circle cx="210" cy="166" r="5" fill="var(--red)" opacity="0.7"/>
  <circle cx="250" cy="170" r="5" fill="var(--red)" opacity="0.8"/>
  <circle cx="290" cy="171" r="5" fill="var(--red)" opacity="0.9"/>
  <circle cx="330" cy="170" r="5" fill="var(--red)"/>
  <path d="M90,150 Q170,162 250,170 Q310,171 330,170" stroke="var(--red)" stroke-width="1" fill="none" stroke-dasharray="3,2"/>
  <text x="92" y="146" class="sub" fill="var(--red)">Offers</text>
  <!-- Convergence point -->
  <circle cx="345" cy="170" r="8" fill="none" stroke="var(--gold)" stroke-width="2"/>
  <line x1="355" y1="170" x2="390" y2="158" stroke="var(--gold)" stroke-width="1"/>
  <rect x="370" y="142" width="70" height="22" rx="4" fill="var(--gold)" opacity="0.18" stroke="var(--gold)" stroke-width="1"/>
  <text x="405" y="152" text-anchor="middle" class="price" fill="var(--gold)">$74.85</text>
  <text x="405" y="161" text-anchor="middle" class="sub dim">Assessed</text>
  <!-- Bottom text -->
  <text x="250" y="250" text-anchor="middle" class="sub dim">Platts editors assess the &quot;fair value&quot; at 4:30 PM based on bids, offers &amp; trades</text>
  <text x="250" y="264" text-anchor="middle" class="sub dim">This assessed price becomes the benchmark for physical contract settlements</text>
  <text x="250" y="276" text-anchor="middle" class="sub" fill="var(--accent)">Participants: BP, Shell, Vitol, Trafigura, Glencore, national oil companies</text>
</svg>`,

// Chapter 10: Indian Crude Market — Indian basket formula + import sources
10: `<svg viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg" fill="none">
  <style>text{font-family:Inter,sans-serif;fill:var(--text)}.dim{fill:var(--dim)}.label{font-size:9px;font-weight:600}.sub{font-size:8px}.title{font-size:12px;font-weight:700}.pct{font-size:14px;font-weight:700}.val{font-size:10px;font-weight:600}</style>
  <text x="250" y="18" text-anchor="middle" class="title">Indian Crude Oil Market</text>
  <!-- Indian Basket Formula Section -->
  <text x="250" y="40" text-anchor="middle" class="label" fill="var(--text)">Indian Basket Price Formula</text>
  <!-- Dubai component (72%) -->
  <rect x="40" y="50" width="180" height="55" rx="8" fill="var(--gold)" opacity="0.15" stroke="var(--gold)" stroke-width="1.5"/>
  <text x="130" y="68" text-anchor="middle" class="pct" fill="var(--gold)">72%</text>
  <text x="130" y="82" text-anchor="middle" class="label" fill="var(--gold)">Dubai / Oman</text>
  <text x="130" y="95" text-anchor="middle" class="sub dim">Sour, medium grade</text>
  <!-- Plus sign -->
  <text x="240" y="82" text-anchor="middle" font-size="18" font-weight="700" fill="var(--text)">+</text>
  <!-- Brent component (28%) -->
  <rect x="280" y="50" width="180" height="55" rx="8" fill="var(--cyan)" opacity="0.15" stroke="var(--cyan)" stroke-width="1.5"/>
  <text x="370" y="68" text-anchor="middle" class="pct" fill="var(--cyan)">28%</text>
  <text x="370" y="82" text-anchor="middle" class="label" fill="var(--cyan)">Dated Brent</text>
  <text x="370" y="95" text-anchor="middle" class="sub dim">Sweet, light grade</text>
  <!-- Equals -->
  <line x1="200" y1="110" x2="200" y2="118" stroke="var(--text)" stroke-width="1"/>
  <line x1="300" y1="110" x2="300" y2="118" stroke="var(--text)" stroke-width="1"/>
  <line x1="200" y1="118" x2="300" y2="118" stroke="var(--text)" stroke-width="1"/>
  <line x1="250" y1="118" x2="250" y2="128" stroke="var(--text)" stroke-width="1"/>
  <polygon points="246,126 250,133 254,126" fill="var(--text)"/>
  <rect x="170" y="134" width="160" height="28" rx="6" fill="var(--accent)" opacity="0.18" stroke="var(--accent)" stroke-width="1.5"/>
  <text x="250" y="152" text-anchor="middle" class="val" fill="var(--accent)">Indian Basket Price</text>
  <!-- Import sources bar chart -->
  <text x="250" y="182" text-anchor="middle" class="label" fill="var(--text)">Top Crude Import Sources (~85% import dependent)</text>
  <!-- Bars -->
  <!-- Iraq -->
  <rect x="50" y="192" width="100" height="18" rx="3" fill="var(--gold)" opacity="0.6"/>
  <text x="55" y="205" class="sub" style="fill:#000;font-weight:600">Iraq ~23%</text>
  <!-- Saudi -->
  <rect x="50" y="214" width="88" height="18" rx="3" fill="var(--cyan)" opacity="0.6"/>
  <text x="55" y="227" class="sub" style="fill:#000;font-weight:600">Saudi ~17%</text>
  <!-- Russia -->
  <rect x="50" y="236" width="80" height="18" rx="3" fill="var(--pink)" opacity="0.6"/>
  <text x="55" y="249" class="sub" style="fill:#000;font-weight:600">Russia ~15%</text>
  <!-- UAE -->
  <rect x="50" y="258" width="55" height="18" rx="3" fill="var(--green)" opacity="0.6"/>
  <text x="55" y="271" class="sub" style="fill:#000;font-weight:600">UAE ~10%</text>
  <!-- Kuwait -->
  <rect x="50" y="280" width="40" height="14" rx="3" fill="var(--accent)" opacity="0.6"/>
  <text x="55" y="291" class="sub" style="fill:#000;font-weight:600">Kuwait ~8%</text>
  <!-- Right side: key facts -->
  <rect x="260" y="192" width="210" height="100" rx="6" fill="var(--code-bg)" stroke="var(--border)" stroke-width="0.8"/>
  <text x="365" y="208" text-anchor="middle" class="label" fill="var(--text)">Key Facts</text>
  <text x="270" y="224" class="sub dim">Import volume: ~4.5 mb/d (2024)</text>
  <text x="270" y="238" class="sub dim">Top buyer: Indian Oil Corp (IOC)</text>
  <text x="270" y="252" class="sub dim">Key ports: Jamnagar, Vadinar, Paradip</text>
  <text x="270" y="266" class="sub dim">Pricing: mostly OSP + differential</text>
  <text x="270" y="280" class="sub dim">Refiners: RIL, IOC, BPCL, HPCL, MRPL</text>
</svg>`

};
