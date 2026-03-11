import { ShapeType, Dimensions } from '../types';

interface VisualizationsProps {
  shape: ShapeType;
  dimensions: Dimensions;
}

export default function Visualizations({ shape, dimensions }: VisualizationsProps) {
  // Escala 1:20 (1mm = 20px)
  const scale = 20; 
  const getVal = (val: string | undefined, defaultVal: number) => {
    const parsed = parseFloat(val || '');
    return isNaN(parsed) ? defaultVal : parsed;
  };

  const getRoundedPoints = (points: [number, number][], radius: number, segments: number = 16): [number, number][] => {
    if (radius <= 0) return points;
    
    const dist = (p1: [number, number], p2: [number, number]) => Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const roundedPoints: [number, number][] = [];
    const len = points.length;
    
    for (let i = 0; i < len; i++) {
      const p1 = points[(i - 1 + len) % len];
      const p2 = points[i];
      const p3 = points[(i + 1) % len];
      
      const d1 = dist(p1, p2);
      const d2 = dist(p2, p3);
      const r = Math.min(radius, d1 / 2.1, d2 / 2.1); // 2.1 to avoid overlapping exactly
      
      const v1 = [(p1[0] - p2[0]) / d1, (p1[1] - p2[1]) / d1];
      const v2 = [(p3[0] - p2[0]) / d2, (p3[1] - p2[1]) / d2];
      
      const startX = p2[0] + v1[0] * r;
      const startY = p2[1] + v1[1] * r;
      const endX = p2[0] + v2[0] * r;
      const endY = p2[1] + v2[1] * r;
      
      for (let j = 0; j <= segments; j++) {
        const t = j / segments;
        const mt = 1 - t;
        const x = mt * mt * startX + 2 * mt * t * p2[0] + t * t * endX;
        const y = mt * mt * startY + 2 * mt * t * p2[1] + t * t * endY;
        roundedPoints.push([x, y]);
      }
    }
    return roundedPoints;
  };

  const DimLine = ({ x1, y1, x2, y2, label, offset = 20, isVertical = false }: any) => {
    const nx = isVertical ? offset : 0;
    const ny = isVertical ? 0 : offset;
    
    return (
      <g className="text-slate-800">
        {/* Extension lines */}
        <line x1={x1} y1={y1} x2={x1 + nx} y2={y1 + ny} stroke="currentColor" strokeWidth="0.5" />
        <line x1={x2} y1={y2} x2={x2 + nx} y2={y2 + ny} stroke="currentColor" strokeWidth="0.5" />
        {/* Dimension line */}
        <line 
          x1={x1 + nx} y1={y1 + ny} 
          x2={x2 + nx} y2={y2 + ny} 
          stroke="currentColor" 
          strokeWidth="0.75" 
          markerStart="url(#arrow-start)" 
          markerEnd="url(#arrow-end)" 
        />
        {/* Label Background for readability */}
        <rect 
          x={(x1 + x2) / 2 + nx - 20 + (isVertical ? 5 : 0)} 
          y={(y1 + y2) / 2 + ny - 8 + (isVertical ? 0 : -5)} 
          width="40" 
          height="16" 
          fill="white" 
          transform={isVertical ? `rotate(-90 ${(x1 + x2) / 2 + nx + 5},${(y1 + y2) / 2 + ny})` : ""}
        />
        {/* Label */}
        <text 
          x={(x1 + x2) / 2 + nx + (isVertical ? 5 : 0)} 
          y={(y1 + y2) / 2 + ny + (isVertical ? 0 : -5)} 
          fill="currentColor" 
          fontSize="10" 
          textAnchor="middle"
          dominantBaseline="middle"
          transform={isVertical ? `rotate(-90 ${(x1 + x2) / 2 + nx + 5},${(y1 + y2) / 2 + ny})` : ""}
          className="font-sans"
        >
          {label}
        </text>
      </g>
    );
  };

  const render2D = () => {
    const padding = 80;
    let pts: [number, number][] = [];
    let dims: any[] = [];
    let w = 0, h = 0;
    const r = getVal(dimensions.radius, 0) * scale;

    switch (shape) {
      case 'Perfil Chato':
      case 'Retangular': {
        w = Math.max(getVal(dimensions.width, 10) * scale, 20);
        h = Math.max(getVal(dimensions.height, 3) * scale, 20);
        pts = [[0, 0], [w, 0], [w, h], [0, h]];
        dims = [
          <DimLine key="w" x1={0} y1={0} x2={w} y2={0} label={`${getVal(dimensions.width, 10)}`} offset={-25} />,
          <DimLine key="h" x1={w} y1={0} x2={w} y2={h} label={`${getVal(dimensions.height, 3)}`} offset={25} isVertical={true} />
        ];
        break;
      }
      case 'Quadrado': {
        const s = Math.max(getVal(dimensions.side, 5) * scale, 20);
        w = s; h = s;
        pts = [[0, 0], [s, 0], [s, s], [0, s]];
        dims = [
          <DimLine key="s1" x1={0} y1={0} x2={s} y2={0} label={`${getVal(dimensions.side, 5)}`} offset={-25} />,
          <DimLine key="s2" x1={s} y1={0} x2={s} y2={s} label={`${getVal(dimensions.side, 5)}`} offset={25} isVertical={true} />
        ];
        break;
      }
      case 'Triângulo': {
        w = Math.max(getVal(dimensions.width, 8) * scale, 20);
        h = Math.max(getVal(dimensions.height, 6) * scale, 20);
        pts = [[w/2, 0], [w, h], [0, h]];
        dims = [
          <DimLine key="w" x1={0} y1={h} x2={w} y2={h} label={`${getVal(dimensions.width, 8)}`} offset={25} />,
          <DimLine key="h" x1={w} y1={0} x2={w} y2={h} label={`${getVal(dimensions.height, 6)}`} offset={25} isVertical={true} />
        ];
        break;
      }
      case 'Trapézio': {
        const bMaj = Math.max(getVal(dimensions.baseMajor, 8) * scale, 20);
        const bMin = Math.max(getVal(dimensions.baseMinor, 4) * scale, 10);
        h = Math.max(getVal(dimensions.height, 5) * scale, 20);
        const offset = Math.max(0, (bMaj - bMin) / 2);
        w = bMaj;
        pts = [[offset, 0], [offset + bMin, 0], [bMaj, h], [0, h]];
        dims = [
          <DimLine key="bmin" x1={offset} y1={0} x2={offset + bMin} y2={0} label={`${getVal(dimensions.baseMinor, 4)}`} offset={-25} />,
          <DimLine key="bmaj" x1={0} y1={h} x2={bMaj} y2={h} label={`${getVal(dimensions.baseMajor, 8)}`} offset={25} />,
          <DimLine key="h" x1={bMaj} y1={0} x2={bMaj} y2={h} label={`${getVal(dimensions.height, 5)}`} offset={25} isVertical={true} />
        ];
        break;
      }
      case 'Oval': {
        w = Math.max(getVal(dimensions.majorAxis, 9) * scale, 20);
        h = Math.max(getVal(dimensions.minorAxis, 5) * scale, 20);
        dims = [
          <DimLine key="maj" x1={0} y1={h/2} x2={w} y2={h/2} label={`${getVal(dimensions.majorAxis, 9)}`} offset={-h/2 - 25} />,
          <DimLine key="min" x1={w/2} y1={0} x2={w/2} y2={h} label={`${getVal(dimensions.minorAxis, 5)}`} offset={w/2 + 25} isVertical={true} />
        ];
        break;
      }
    }

    const svgW = w + padding * 2;
    const svgH = h + padding * 2;
    
    let shapeElement;
    if (shape === 'Oval') {
      shapeElement = (
        <>
          {/* Centerlines */}
          <line x1={-10} y1={h/2} x2={w+10} y2={h/2} stroke="#94a3b8" strokeWidth="0.5" strokeDasharray="10,2,2,2" />
          <line x1={w/2} y1={-10} x2={w/2} y2={h+10} stroke="#94a3b8" strokeWidth="0.5" strokeDasharray="10,2,2,2" />
          <ellipse cx={w/2} cy={h/2} rx={w/2} ry={h/2} fill="url(#hatch)" stroke="#0f172a" strokeWidth="1.5" />
        </>
      );
    } else {
      const roundedPts = getRoundedPoints(pts, r);
      shapeElement = <polygon points={roundedPts.map(p => p.join(',')).join(' ')} fill="url(#hatch)" stroke="#0f172a" strokeWidth="1.5" strokeLinejoin="round" />;
    }

    return (
      <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-full max-h-[400px]">
        <defs>
          <marker id="arrow-start" markerWidth="10" markerHeight="10" refX="0" refY="3" orient="auto-start-reverse">
            <path d="M 0 3 L 10 6 L 10 0 Z" fill="currentColor" />
          </marker>
          <marker id="arrow-end" markerWidth="10" markerHeight="10" refX="10" refY="3" orient="auto">
            <path d="M 0 0 L 10 3 L 0 6 Z" fill="currentColor" />
          </marker>
          <pattern id="hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#cbd5e1" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="white" />
        <g transform={`translate(${padding}, ${padding})`}>
          {shapeElement}
          {dims}
          {r > 0 && shape !== 'Oval' && (
            <g transform={`translate(${Math.min(r, w/2)}, ${Math.min(r, h/2)})`}>
              <line x1="0" y1="0" x2={r} y2={r} stroke="#0f172a" strokeWidth="0.5" markerEnd="url(#arrow-end)" />
              <text x={r + 5} y={r + 5} fill="#0f172a" fontSize="10" className="font-sans">R{getVal(dimensions.radius, 0)}</text>
            </g>
          )}
        </g>
      </svg>
    );
  };

  const render3D = () => {
    // SolidWorks style isometric projection
    const isoAngle = Math.PI / 6; // 30 degrees
    const cosA = Math.cos(isoAngle);
    const sinA = Math.sin(isoAngle);
    
    // Extrusion depth
    const depth = 80; 
    const r3d = getVal(dimensions.radius, 0) * scale;

    let pts: [number, number][] = [];
    let w = 0, h = 0;

    switch (shape) {
      case 'Perfil Chato':
      case 'Retangular': {
        w = Math.max(getVal(dimensions.width, 20) * scale, 20);
        h = Math.max(getVal(dimensions.height, 10) * scale, 20);
        pts = [[0, 0], [w, 0], [w, h], [0, h]];
        break;
      }
      case 'Quadrado': {
        const s = Math.max(getVal(dimensions.side, 15) * scale, 20);
        w = s; h = s;
        pts = [[0, 0], [s, 0], [s, s], [0, s]];
        break;
      }
      case 'Triângulo': {
        w = Math.max(getVal(dimensions.width, 20) * scale, 20);
        h = Math.max(getVal(dimensions.height, 15) * scale, 20);
        pts = [[w/2, 0], [w, h], [0, h]];
        break;
      }
      case 'Trapézio': {
        const bMaj = Math.max(getVal(dimensions.baseMajor, 25) * scale, 20);
        const bMin = Math.max(getVal(dimensions.baseMinor, 15) * scale, 10);
        h = Math.max(getVal(dimensions.height, 15) * scale, 20);
        const offset = Math.max(0, (bMaj - bMin) / 2);
        w = bMaj;
        pts = [[offset, 0], [offset + bMin, 0], [bMaj, h], [0, h]];
        break;
      }
      case 'Oval': {
        w = Math.max(getVal(dimensions.majorAxis, 20) * scale, 20);
        h = Math.max(getVal(dimensions.minorAxis, 10) * scale, 20);
        const cx = w/2;
        const cy = h/2;
        for (let i = 0; i < 64; i++) {
          const angle = (i * Math.PI * 2) / 64;
          pts.push([cx + (w/2) * Math.cos(angle), cy + (h/2) * Math.sin(angle)]);
        }
        break;
      }
    }

    if (pts.length === 0) return null;

    if (shape !== 'Oval') {
      pts = getRoundedPoints(pts, r3d, 16);
    }

    // Center the points around 0,0
    const cx = w / 2;
    const cy = h / 2;
    const centeredPts = pts.map(([x, y]) => [x - cx, y - cy]);

    // Project to Isometric
    const projectIso = (x: number, y: number, z: number): [number, number] => {
      const isoX = (x - z) * cosA;
      const isoY = y + (x + z) * sinA;
      return [isoX, isoY];
    };

    const frontPts = centeredPts.map(([x, y]) => projectIso(x, y, depth / 2));
    const backPts = centeredPts.map(([x, y]) => projectIso(x, y, -depth / 2));

    const faces = [];
    
    // Draw side faces
    for (let i = 0; i < centeredPts.length; i++) {
      const nextI = (i + 1) % centeredPts.length;
      const p1 = frontPts[i];
      const p2 = frontPts[nextI];
      const p3 = backPts[nextI];
      const p4 = backPts[i];
      
      // Calculate normal to determine visibility and shading
      const dx1 = centeredPts[nextI][0] - centeredPts[i][0];
      const dy1 = centeredPts[nextI][1] - centeredPts[i][1];
      
      // Normalize
      const len = Math.hypot(dx1, dy1);
      const nx = dy1 / len;
      const ny = -dx1 / len;
      
      // Visibility check using exact 2D cross product
      const dx_scr = p2[0] - p1[0];
      const dy_scr = p2[1] - p1[1];
      const ex_scr = p4[0] - p1[0];
      const ey_scr = p4[1] - p1[1];
      const cross = dx_scr * ey_scr - dy_scr * ex_scr;
      
      const isVisible = cross < 0;
      
      if (isVisible) {
        // SolidWorks-like metallic shading
        // Light source from top-left
        const lightX = -0.5;
        const lightY = -0.8;
        
        // Dot product for diffuse lighting
        const diffuse = Math.max(0, nx * lightX + ny * lightY);
        
        // Ambient + Diffuse
        const intensity = 0.3 + diffuse * 0.7;
        
        // Metallic color (steel/aluminum)
        const r = Math.round(180 * intensity + 40);
        const g = Math.round(190 * intensity + 40);
        const b = Math.round(200 * intensity + 50);
        
        // Use fill color for stroke to hide seams on curved surfaces
        faces.push(
          <polygon 
            key={`face-${i}`}
            points={`${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]} ${p4[0]},${p4[1]}`}
            fill={`rgb(${r},${g},${b})`}
            stroke={`rgb(${r},${g},${b})`}
            strokeWidth="1"
            strokeLinejoin="round"
          />
        );
      }
    }

    // Draw front face
    faces.push(
      <polygon 
        key="front"
        points={frontPts.map(p => p.join(',')).join(' ')}
        fill="url(#swMetalFront)"
        stroke="#334155"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    );

    // Add a highlight edge to the front face for realism
    faces.push(
      <polygon 
        key="front-highlight"
        points={frontPts.map(p => p.join(',')).join(' ')}
        fill="none"
        stroke="white"
        strokeWidth="1.5"
        strokeOpacity="0.4"
        strokeLinejoin="round"
        transform="translate(-0.5, -0.5)"
      />
    );

    // Calculate bounding box for viewBox
    const allPts = [...frontPts, ...backPts];
    const minX = Math.min(...allPts.map(p => p[0]));
    const maxX = Math.max(...allPts.map(p => p[0]));
    const minY = Math.min(...allPts.map(p => p[1]));
    const maxY = Math.max(...allPts.map(p => p[1]));
    
    const width = maxX - minX;
    const height = maxY - minY;
    
    const padding = 60;
    const viewBox = `${minX - padding} ${minY - padding} ${width + padding * 2} ${height + padding * 2}`;

    return (
      <svg viewBox={viewBox} className="w-full h-full max-h-[400px] drop-shadow-2xl">
        <defs>
          {/* SolidWorks style metallic gradient */}
          <linearGradient id="swMetalFront" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="20%" stopColor="#cbd5e1" />
            <stop offset="50%" stopColor="#94a3b8" />
            <stop offset="80%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          
          {/* Environment reflection gradient */}
          <linearGradient id="swBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="50%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>

          {/* Drop shadow for the object */}
          <filter id="drop-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="10" dy="15" stdDeviation="8" floodColor="#000000" floodOpacity="0.3" />
          </filter>
        </defs>
        
        {/* Background */}
        <rect x={minX - padding} y={minY - padding} width={width + padding * 2} height={height + padding * 2} fill="url(#swBg)" />
        
        {/* Group with shadow */}
        <g filter="url(#drop-shadow)">
          {faces}
        </g>
      </svg>
    );
  };

  return (
    <section className="px-4 py-2" data-purpose="visualizations">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">2. Visualização (Escala 1:20)</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 2D View - Technical Drawing Style */}
        <div className="bg-white border-2 border-slate-300 rounded-lg flex flex-col items-center justify-center overflow-hidden min-h-[400px] relative shadow-sm">
          <div className="absolute top-0 left-0 w-full bg-slate-100 border-b border-slate-300 px-3 py-1.5 flex justify-between items-center">
            <span className="text-xs text-slate-700 font-bold uppercase tracking-wider">Desenho Técnico 2D</span>
            <span className="text-[10px] text-slate-500 font-mono">ESCALA 1:20</span>
          </div>
          <div className="w-full h-full flex justify-center items-center pt-8">
            {render2D()}
          </div>
        </div>
        
        {/* 3D View - CAD Render Style */}
        <div className="bg-slate-200 border-2 border-slate-300 rounded-lg flex flex-col items-center justify-center overflow-hidden min-h-[400px] relative shadow-inner">
          <div className="absolute top-0 left-0 w-full bg-slate-800 border-b border-slate-900 px-3 py-1.5 flex justify-between items-center z-10">
            <span className="text-xs text-slate-200 font-bold uppercase tracking-wider">Renderização 3D</span>
            <span className="text-[10px] text-slate-400 font-mono">SOLIDWORKS STYLE</span>
          </div>
          <div className="w-full h-full flex justify-center items-center pt-8">
            {render3D()}
          </div>
        </div>
      </div>
    </section>
  );
}
