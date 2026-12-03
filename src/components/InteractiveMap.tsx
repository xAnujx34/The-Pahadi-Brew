import { useState } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';

interface Landmark {
  id: string;
  label: string;
  detail: string;
  x: number;
  y: number;
  isPrimary?: boolean;
}

const LANDMARKS: Landmark[] = [
  {
    id: 'cafe',
    label: 'The Pahadi Brew',
    detail: 'Plot 14, Old Rajpur Road · Foothill Lane',
    x: 295,
    y: 150,
    isPrimary: true,
  },
  {
    id: 'trail',
    label: 'Rajpur Nature Trail',
    detail: '4 min walk uphill towards Malsi forest edge',
    x: 420,
    y: 92,
  },
  {
    id: 'stop',
    label: 'Old Rajpur Stop',
    detail: '3 min walk from main Rajpur Road bus stand',
    x: 165,
    y: 215,
  },
];

export function InteractiveMap() {
  const [zoom, setZoom] = useState(1);
  const [selectedId, setSelectedId] = useState<string>('cafe');

  const selectedLandmark =
    LANDMARKS.find((item) => item.id === selectedId) ?? LANDMARKS[0];

  const handleZoomIn = () => setZoom((z) => Math.min(1.4, Number((z + 0.2).toFixed(1))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.9, Number((z - 0.2).toFixed(1))));
  const handleReset = () => {
    setZoom(1);
    setSelectedId('cafe');
  };

  return (
    <div className="rounded-md overflow-hidden border border-outline-variant bg-surface-container relative">
      {/* Interactive SVG Illustrated Foothill Map */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EFE8DA]">
        <svg
          viewBox="0 0 560 315"
          className="w-full h-full transition-transform duration-200 ease-out"
          style={{ transform: `scale(${zoom})`, transformOrigin: '52% 48%' }}
          role="img"
          aria-label="Interactive illustrated neighborhood map of Old Rajpur Road, Foothill Lane in Dehradun"
        >
          {/* Base Foothill Terrain */}
          <rect width="560" height="315" fill="#F4EFE4" />

          {/* Forest Reserve Shading (North-East Foothills) */}
          <path
            d="M320,0 L560,0 L560,185 C485,175 435,135 375,110 C340,95 330,45 320,0 Z"
            fill="#DDE7D5"
          />

          {/* Topographic Contour Lines */}
          <g fill="none" stroke="#D2C7B4" strokeWidth="1">
            <path d="M270,0 C285,75 360,125 560,150" />
            <path d="M210,0 C235,95 325,160 560,195" />
            <path d="M135,0 C175,115 280,195 560,245" />
            <path d="M35,315 C115,245 240,240 380,315" />
          </g>

          {/* Secondary Lanes */}
          <g fill="none" stroke="#E2D9C8" strokeWidth="7" strokeLinecap="round">
            <path d="M0,130 L175,145 L295,150 L410,165" />
            <path d="M295,150 L365,65 L445,35" />
            <path d="M165,215 L235,315" />
          </g>

          {/* Main Road: Old Rajpur Road */}
          <path
            d="M40,315 C105,260 140,235 190,195 C245,152 335,125 460,72 L560,30"
            fill="none"
            stroke="#FAF6EE"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M40,315 C105,260 140,235 190,195 C245,152 335,125 460,72 L560,30"
            fill="none"
            stroke="#D2C3BE"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />

          {/* Foothill Lane */}
          <path
            d="M235,165 L295,150 L335,142"
            fill="none"
            stroke="#FAF6EE"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Road & Area Labels */}
          <text
            x="405"
            y="42"
            fill="#53664D"
            fontSize="11"
            fontWeight="600"
            fontFamily="DM Sans, sans-serif"
            letterSpacing="1.2"
          >
            MALSI FOOTHILLS
          </text>
          <text
            x="88"
            y="252"
            transform="rotate(-32 88 252)"
            fill="#4F4541"
            fontSize="10"
            fontWeight="600"
            fontFamily="DM Sans, sans-serif"
            letterSpacing="0.8"
          >
            OLD RAJPUR ROAD
          </text>
          <text
            x="246"
            y="182"
            fill="#4F4541"
            fontSize="9"
            fontWeight="500"
            fontFamily="DM Sans, sans-serif"
          >
            Foothill Lane
          </text>

          {/* Clickable Landmark Pins */}
          {LANDMARKS.map((landmark) => {
            const isSelected = landmark.id === selectedId;
            return (
              <g
                key={landmark.id}
                transform={`translate(${landmark.x}, ${landmark.y})`}
                onClick={() => setSelectedId(landmark.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`${landmark.label}: ${landmark.detail}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(landmark.id);
                  }
                }}
              >
                {landmark.isPrimary ? (
                  <>
                    <circle
                      r={isSelected ? 22 : 18}
                      fill="#C58D52"
                      fillOpacity="0.22"
                    />
                    <circle
                      r="11"
                      fill="#302019"
                      stroke="#F8F4EC"
                      strokeWidth="2.5"
                    />
                    <circle r="3.5" fill="#C58D52" />
                    <g transform="translate(16, -8)">
                      <rect
                        x="0"
                        y="-10"
                        width="112"
                        height="22"
                        rx="4"
                        fill="#302019"
                      />
                      <text
                        x="8"
                        y="5"
                        fill="#F8F4EC"
                        fontSize="10.5"
                        fontWeight="600"
                        fontFamily="DM Sans, sans-serif"
                      >
                        The Pahadi Brew
                      </text>
                    </g>
                  </>
                ) : (
                  <>
                    <circle
                      r={isSelected ? 9 : 7}
                      fill={isSelected ? '#53664D' : '#F8F4EC'}
                      stroke="#53664D"
                      strokeWidth="2"
                    />
                    <text
                      x="12"
                      y="4"
                      fill="#302019"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="DM Sans, sans-serif"
                    >
                      {landmark.label}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </svg>

        {/* Map Controls */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in map"
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low/95 border border-outline-variant text-primary hover:bg-surface transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-tertiary"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out map"
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low/95 border border-outline-variant text-primary hover:bg-surface transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-tertiary"
          >
            <Minus className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset map view"
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low/95 border border-outline-variant text-primary hover:bg-surface transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-tertiary"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Map Status / Pin Caption Bar */}
      <div className="p-3.5 bg-surface-container-low border-t border-outline-variant flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <span className="font-label text-[12px] font-semibold text-primary block">
            {selectedLandmark.label}
          </span>
          <span className="font-body text-[13px] text-on-surface-variant">
            {selectedLandmark.detail}
          </span>
        </div>
        <span className="font-label text-[11px] leading-[14px] font-medium text-secondary shrink-0">
          Interactive Concept Map
        </span>
      </div>
    </div>
  );
}
