import os, sys
OUT=sys.argv[1]
B='#2B7FFF'; N='#1B2F5E'; LB='#E3EEFC'; MB='#B7D2F7'; HB='#A9C8F5'; G='#2DBE5A'; Y='#FFD21F'; W='#FFFFFF'

def car(tx,ty,s=1.0,extra=''):
    return f'''<g transform="translate({tx},{ty}) scale({s})">
  <ellipse cx="230" cy="318" rx="270" ry="16" fill="#DCE8FA"/>
  <rect x="32" y="262" width="76" height="48" rx="14" fill="{N}"/>
  <rect x="352" y="262" width="76" height="48" rx="14" fill="{N}"/>
  <ellipse cx="-4" cy="104" rx="30" ry="17" fill="{MB}"/>
  <ellipse cx="464" cy="104" rx="30" ry="17" fill="{MB}"/>
  <path d="M78 124 L128 26 Q140 4 166 4 L294 4 Q320 4 332 26 L382 124 Z" fill="#F4F8FE" stroke="{MB}" stroke-width="8" stroke-linejoin="round"/>
  <path d="M112 118 L150 40 Q157 26 174 26 L286 26 Q303 26 310 40 L348 118 Z" fill="{W}"/>
  <rect x="0" y="110" width="460" height="168" rx="58" fill="{LB}" stroke="{MB}" stroke-width="8"/>
  <circle cx="112" cy="182" r="21" fill="{N}"/>
  <circle cx="348" cy="182" r="21" fill="{N}"/>
  <path d="M164 226 Q230 252 296 226" fill="none" stroke="{N}" stroke-width="8" stroke-linecap="round"/>
  <rect x="38" y="232" width="72" height="22" rx="11" fill="{HB}"/>
  <rect x="350" y="232" width="72" height="22" rx="11" fill="{HB}"/>
  {extra}
</g>'''

def sparkle(x,y):
    return f'''<g stroke="{B}" stroke-width="12" stroke-linecap="round">
  <line x1="{x}" y1="{y+50}" x2="{x+28}" y2="{y}"/>
  <line x1="{x+22}" y1="{y+72}" x2="{x+72}" y2="{y+46}"/>
  <line x1="{x+26}" y1="{y+102}" x2="{x+72}" y2="{y+110}"/></g>'''

def tyre(cx,cy,r,hub=B):
    return f'''<circle cx="{cx}" cy="{cy}" r="{r}" fill="{N}"/>
<circle cx="{cx}" cy="{cy}" r="{r*0.62}" fill="{LB}" stroke="{MB}" stroke-width="6"/>
<circle cx="{cx}" cy="{cy}" r="{r*0.2}" fill="{hub}"/>'''

def svg(body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1536 1024" width="1536" height="1024">{body}</svg>'

CAR=car(700,480)
scenes={}

# Service: oil can + wrench + checklist dot
scenes['service']=svg(f'''
<ellipse cx="470" cy="800" rx="170" ry="14" fill="#DCE8FA"/>
<g transform="rotate(-12 470 600)">
  <rect x="360" y="520" width="230" height="260" rx="30" fill="{B}"/>
  <rect x="400" y="470" width="90" height="60" rx="14" fill="{N}"/>
  <path d="M590 560 L720 470 L736 492 L610 600 Z" fill="{N}"/>
  <rect x="395" y="600" width="160" height="90" rx="16" fill="{W}"/>
  <path d="M440 650 l22 22 l44 -48" fill="none" stroke="{G}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<path d="M748 520 q-26 40 0 58 q26 -18 0 -58z" fill="{Y}" stroke="#E5B800" stroke-width="4"/>
{CAR}{sparkle(1170,300)}''')

# Reparasjon: crossed wrench + screwdriver, gear
scenes['reparasjon']=svg(f'''
<g transform="translate(470 560)">
  <g transform="rotate(40)">
    <rect x="-22" y="-210" width="44" height="330" rx="22" fill="{N}"/>
    <path d="M-70 -230 a70 70 0 1 0 140 0 l-34 0 l0 40 l-72 0 l0 -40 z" fill="{N}"/>
  </g>
  <g transform="rotate(-40)">
    <rect x="-36" y="20" width="72" height="150" rx="24" fill="{B}"/>
    <rect x="-12" y="-220" width="24" height="250" rx="8" fill="#8FA3BF"/>
    <rect x="-24" y="-232" width="48" height="26" rx="8" fill="#8FA3BF"/>
  </g>
</g>
<ellipse cx="470" cy="800" rx="170" ry="14" fill="#DCE8FA"/>
<g transform="translate(600 300)">
  <circle r="58" fill="{Y}"/>
  <g fill="{Y}">{''.join(f'<rect x="-16" y="-84" width="32" height="34" rx="6" transform="rotate({a})"/>' for a in range(0,360,45))}</g>
  <circle r="22" fill="{W}"/>
</g>
{CAR}{sparkle(1170,300)}''')

# Feilsøking: tablet with waveform + cable + magnifier
scenes['feilsoking']=svg(f'''
<ellipse cx="440" cy="800" rx="180" ry="14" fill="#DCE8FA"/>
<g transform="rotate(-8 440 600)">
  <rect x="290" y="430" width="300" height="360" rx="34" fill="{N}"/>
  <rect x="314" y="460" width="252" height="270" rx="16" fill="{W}"/>
  <polyline points="330,610 380,610 405,550 440,680 470,580 495,610 550,610" fill="none" stroke="{B}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="440" cy="760" r="12" fill="{MB}"/>
  <rect x="340" y="490" width="110" height="18" rx="9" fill="#FCE6E6"/><circle cx="352" cy="499" r="8" fill="#E5484D"/>
</g>
<path d="M590 640 C 660 640 650 760 760 760" fill="none" stroke="{N}" stroke-width="12" stroke-linecap="round"/>
<g transform="translate(600 360) rotate(-30)">
  <circle r="74" fill="#EAF3FF" stroke="{B}" stroke-width="20"/>
  <rect x="-16" y="80" width="32" height="120" rx="16" fill="{B}"/>
</g>
{CAR}{sparkle(1170,300)}''')

# Klimaanlegg: snowflake badge + airflow + thermometer
flake=''.join(f'<g transform="rotate({a})"><line x1="0" y1="0" x2="0" y2="-96" /><line x1="0" y1="-62" x2="-24" y2="-84"/><line x1="0" y1="-62" x2="24" y2="-84"/></g>' for a in range(0,360,60))
scenes['klimaanlegg']=svg(f'''
<g transform="translate(470 470)">
  <circle r="150" fill="#EAF3FF" stroke="{B}" stroke-width="18"/>
  <g stroke="{B}" stroke-width="16" stroke-linecap="round">{flake}</g>
  <circle r="14" fill="{B}"/>
</g>
<g fill="none" stroke="{MB}" stroke-width="12" stroke-linecap="round">
  <path d="M330 690 q40 -26 80 0 t80 0 t80 0"/>
  <path d="M360 740 q40 -26 80 0 t80 0 t80 0"/>
</g>
<g transform="translate(1270 300)">
  <rect x="-22" y="-120" width="44" height="190" rx="22" fill="{W}" stroke="{N}" stroke-width="10"/>
  <circle cy="90" r="40" fill="{B}" stroke="{N}" stroke-width="10"/>
  <rect x="-8" y="-40" width="16" height="120" rx="8" fill="{B}"/>
</g>
{CAR}''')

# Hjulstilling: tyre with crosshair target + parallel arrows
scenes['hjulstilling']=svg(f'''
<ellipse cx="430" cy="800" rx="160" ry="14" fill="#DCE8FA"/>
{tyre(430,600,150)}
<g stroke="{G}" stroke-width="10" stroke-linecap="round" fill="none">
  <circle cx="430" cy="600" r="185" stroke-dasharray="26 22"/>
  <line x1="430" y1="385" x2="430" y2="435"/><line x1="430" y1="765" x2="430" y2="815"/>
  <line x1="215" y1="600" x2="265" y2="600"/><line x1="595" y1="600" x2="645" y2="600"/>
</g>
<g stroke="{B}" stroke-width="14" stroke-linecap="round" fill="none">
  <line x1="300" y1="300" x2="560" y2="300"/><path d="M530 274 l30 26 l-30 26"/>
  <line x1="300" y1="350" x2="560" y2="350"/><path d="M530 324 l30 26 l-30 26"/>
</g>
{CAR}{sparkle(1170,300)}''')

# Dekk: stack of tyres + snowflake tag
def stacked(cx,cy):
    return f'''<rect x="{cx-170}" y="{cy-56}" width="340" height="112" rx="56" fill="{N}"/>
<rect x="{cx-110}" y="{cy-24}" width="220" height="48" rx="24" fill="#2E4577"/>'''
scenes['dekk']=svg(f'''
<ellipse cx="460" cy="810" rx="200" ry="16" fill="#DCE8FA"/>
{stacked(460,740)}{stacked(460,620)}{stacked(460,500)}
<g transform="translate(640 380) rotate(14)">
  <rect x="-70" y="-50" width="140" height="100" rx="18" fill="{W}" stroke="{B}" stroke-width="10"/>
  <g stroke="{B}" stroke-width="8" stroke-linecap="round" transform="scale(.36)">{flake}</g>
</g>
{CAR}{sparkle(1170,300)}''')

# Montering: roof box on the car + towbar ball
box=f'<rect x="96" y="-70" width="268" height="66" rx="33" fill="{B}"/><rect x="150" y="-6" width="16" height="16" fill="{N}"/><rect x="294" y="-6" width="16" height="16" fill="{N}"/>'
scenes['montering']=svg(f'''
<ellipse cx="460" cy="800" rx="150" ry="14" fill="#DCE8FA"/>
<g transform="translate(460 610)">
  <rect x="-120" y="-30" width="160" height="56" rx="16" fill="{N}"/>
  <path d="M40 -6 C 110 -6 120 -60 120 -110" fill="none" stroke="{N}" stroke-width="34" stroke-linecap="round"/>
  <circle cx="120" cy="-150" r="46" fill="#8FA3BF" stroke="{N}" stroke-width="10"/>
  <rect x="-40" y="26" width="60" height="150" rx="18" fill="{MB}"/>
</g>
{car(700,520,1.0,box)}{sparkle(1170,300)}''')

# Bilpleie: bucket, sponge, bubbles, shine
bubbles=''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#EAF3FF" stroke="{HB}" stroke-width="6"/>' for x,y,r in [(400,430,34),(470,370,22),(540,420,28),(610,340,18),(660,460,24),(330,360,16)])
scenes['bilpleie']=svg(f'''
<ellipse cx="460" cy="810" rx="170" ry="14" fill="#DCE8FA"/>
{bubbles}
<path d="M330 560 L590 560 L560 800 L360 800 Z" fill="{B}"/>
<rect x="316" y="540" width="288" height="40" rx="14" fill="{N}"/>
<path d="M340 545 Q460 440 580 545" fill="none" stroke="{N}" stroke-width="12"/>
<rect x="420" y="490" width="150" height="80" rx="22" fill="{Y}" transform="rotate(-10 495 530)"/>
<g fill="{Y}">
  <path d="M1220 330 l14 36 l36 14 l-36 14 l-14 36 l-14 -36 l-36 -14 l36 -14z"/>
  <path d="M1300 440 l9 22 l22 9 l-22 9 l-9 22 l-9 -22 l-22 -9 l22 -9z"/>
</g>
{CAR}''')

for k,v in scenes.items():
    open(os.path.join(OUT,k+'.svg'),'w').write(v)
print(list(scenes))
