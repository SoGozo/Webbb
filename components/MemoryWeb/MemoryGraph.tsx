'use client';

import { useEffect, useRef, useState } from 'react';

type Node = {
  id: string;
  label: string;
  x: number;
  y: number;
  scale: number;
  delay: number;
};

type MemoryGraphProps = {
  visible: boolean;
  reducedMotion: boolean;
  scale: number;
  opacity: number;
  translateX: number;
};

export function MemoryGraph({ visible, reducedMotion, scale, opacity, translateX }: MemoryGraphProps) {
  const [nodes] = useState<Node[]>(() => [
    { id: 'center', label: 'Your Query', x: 0, y: 0, scale: 1, delay: 0 },
    { id: 'node1', label: 'API Call', x: -150, y: -100, scale: 0.8, delay: 100 },
    { id: 'node2', label: 'Documentation', x: 150, y: -80, scale: 0.75, delay: 200 },
    { id: 'node3', label: 'Code Snippet', x: -120, y: 120, scale: 0.85, delay: 150 },
    { id: 'node4', label: 'Related Context', x: 140, y: 100, scale: 0.7, delay: 250 },
  ]);

  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [zoomLevel, setZoomLevel] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      const deltaX = e.clientX - lastMouse.current.x;
      const deltaY = e.clientY - lastMouse.current.y;
      setRotation((prev) => ({
        x: Math.max(-10, Math.min(10, prev.x + deltaY * 0.1)),
        y: Math.max(-10, Math.min(10, prev.y + deltaX * 0.1)),
      }));
      lastMouse.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      lastMouse.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      setZoomLevel((prev) => Math.max(0.8, Math.min(1.2, prev - e.deltaY * 0.001)));
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousedown', handleMouseDown);
      container.addEventListener('wheel', handleWheel, { passive: false });
    }
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      if (container) {
        container.removeEventListener('mousedown', handleMouseDown);
        container.removeEventListener('wheel', handleWheel);
      }
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [reducedMotion]);

  return (
    <div
      id="memoryGraphContainer"
      ref={containerRef}
      className="relative h-[600px] flex items-center justify-center cursor-grab active:cursor-grabbing"
      style={{
        opacity: visible ? opacity : 0,
        transform: reducedMotion 
          ? `scale(${scale})` 
          : `scale(${visible ? scale * zoomLevel : 0.3}) translateX(${translateX}px)`,
        transition: reducedMotion 
          ? 'opacity 0.8s cubic-bezier(0.25, 0.8, 0.25, 1), transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)' 
          : 'all 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)',
        willChange: visible ? 'transform, opacity' : 'auto',
      }}
    >
      <div
        className="relative w-full h-full"
        style={{
          transform: reducedMotion 
            ? 'none' 
            : `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transformStyle: 'preserve-3d',
          transition: 'transform 0.1s ease-out',
        }}
      >
        {/* Edges */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
          {nodes.slice(1).map((node) => (
            <line
              key={`edge-${node.id}`}
              x1="50%"
              y1="50%"
              x2={`calc(50% + ${node.x}px)`}
              y2={`calc(50% + ${node.y}px)`}
              stroke={hoveredNode === node.id ? '#ffffff' : '#1a1a1a'}
              strokeWidth="2"
              style={{
                opacity: visible ? 1 : 0,
                filter: hoveredNode === node.id ? 'drop-shadow(0 0 8px #ffffff)' : 'none',
                transition: 'all 0.3s ease-in-out',
                transitionDelay: `${node.delay}ms`,
              }}
            />
          ))}
        </svg>

        {/* Nodes */}
        {nodes.map((node) => (
          <div
            key={node.id}
            className="absolute"
            style={{
              left: '50%',
              top: '50%',
              transform: reducedMotion 
                ? `translate(-50%, -50%) translate(${node.x}px, ${node.y}px) scale(${node.scale})`
                : `translate(-50%, -50%) translate(${visible ? node.x : 0}px, ${visible ? node.y : 0}px) scale(${visible ? node.scale * (hoveredNode === node.id ? 1.1 : 1) : 0.3})`,
              opacity: visible ? 1 : 0,
              transition: reducedMotion 
                ? 'opacity 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)' 
                : `all 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)`,
              transitionDelay: `${node.delay}ms`,
              willChange: visible ? 'transform, opacity' : 'auto',
              zIndex: hoveredNode === node.id ? 10 : 1,
            }}
            onMouseEnter={() => setHoveredNode(node.id)}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <div
              className="relative flex flex-col items-center"
              style={{
                transition: 'transform 0.2s ease-in-out',
              }}
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center text-sm font-medium"
                style={{
                  background: node.id === 'center' ? 'linear-gradient(135deg, #ffffff 0%, #d0d0d0 100%)' : '#0a0a0a',
                  color: node.id === 'center' ? '#000000' : '#ffffff',
                  border: `2px solid ${hoveredNode === node.id ? '#ffffff' : '#2a2a2a'}`,
                  boxShadow: hoveredNode === node.id 
                    ? '0 0 20px rgba(255, 255, 255, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.15)' 
                    : '0 4px 12px rgba(0, 0, 0, 0.8)',
                }}
              >
                {node.id === 'center' ? '🔍' : '📄'}
              </div>
              <span className="mt-2 text-sm text-[#ffffff] whitespace-nowrap">
                {node.label}
              </span>
              {hoveredNode === node.id && (
                <div
                  className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-[#0a0a0a] px-3 py-2 rounded-lg text-xs text-[#ffffff] whitespace-nowrap border border-[#2a2a2a]"
                  style={{
                    opacity: 0,
                    animation: 'fadeIn 0.15s ease-in-out 0.15s forwards',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.9)',
                  }}
                >
                  {node.label} details
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}