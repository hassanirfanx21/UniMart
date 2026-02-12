import { motion } from 'motion/react';
import { useState } from 'react';

interface LineChartProps {
  data: { month: string; revenue: number }[];
}

export function EnhancedLineChart({ data }: LineChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const maxValue = Math.max(...data.map(d => d.revenue));
  const height = 200;
  const width = 100;
  const padding = 15;
  
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((d.revenue / maxValue) * (height - padding * 2)) - padding;
    return `${x},${y}`;
  }).join(' ');

  const areaPoints = `0,${height - padding} ${points} ${width},${height - padding}`;

  return (
    <div className="w-full h-[200px] relative">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full" preserveAspectRatio="none">
        {/* Grid lines */}
        <line x1="0" y1={height - padding} x2={width} y2={height - padding} stroke="#1e293b" strokeWidth="0.3" />
        <line x1="0" y1={height - padding - (height - padding * 2) * 0.33} x2={width} y2={height - padding - (height - padding * 2) * 0.33} stroke="#1e293b" strokeWidth="0.3" strokeDasharray="2,2" />
        <line x1="0" y1={height - padding - (height - padding * 2) * 0.66} x2={width} y2={height - padding - (height - padding * 2) * 0.66} stroke="#1e293b" strokeWidth="0.3" strokeDasharray="2,2" />
        
        {/* Gradient Fill */}
        <defs>
          <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        <motion.polygon
          points={areaPoints}
          fill="url(#lineGradient)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        />
        
        {/* Line */}
        <motion.polyline
          points={points}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
          filter="url(#glow)"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
        
        {/* Interactive Dots */}
        {data.map((d, i) => {
          const x = (i / (data.length - 1)) * width;
          const y = height - ((d.revenue / maxValue) * (height - padding * 2)) - padding;
          const isHovered = hoveredIndex === i;
          
          return (
            <g key={i}>
              {/* Larger invisible hit area */}
              <circle
                cx={x}
                cy={y}
                r="6"
                fill="transparent"
                vectorEffect="non-scaling-stroke"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              />
              
              {/* Outer circle */}
              <motion.circle
                cx={x}
                cy={y}
                r={isHovered ? "4" : "3"}
                fill="#06b6d4"
                vectorEffect="non-scaling-stroke"
                animate={{
                  r: isHovered ? 4 : 3,
                  filter: isHovered ? "drop-shadow(0 0 6px #06b6d4)" : "drop-shadow(0 0 0px #06b6d4)"
                }}
                transition={{ duration: 0.2 }}
                className="pointer-events-none"
              />
              
              {/* Inner circle */}
              <circle
                cx={x}
                cy={y}
                r="1.5"
                fill="#ffffff"
                vectorEffect="non-scaling-stroke"
                className="pointer-events-none"
              />
              
              {/* Vertical indicator line on hover */}
              {isHovered && (
                <motion.line
                  x1={x}
                  y1={y}
                  x2={x}
                  y2={height - padding}
                  stroke="#3b82f6"
                  strokeWidth="0.8"
                  strokeDasharray="3,3"
                  vectorEffect="non-scaling-stroke"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  transition={{ duration: 0.2 }}
                />
              )}
            </g>
          );
        })}
      </svg>
      
      {/* Tooltip */}
      {hoveredIndex !== null && (
        <motion.div
          className="absolute bg-[#151b2e] border border-[#3b82f6] px-3 py-1.5 rounded-lg shadow-lg pointer-events-none"
          style={{
            left: `${(hoveredIndex / (data.length - 1)) * 100}%`,
            top: '5%',
            transform: 'translateX(-50%)'
          }}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 5 }}
        >
          <div className="text-[10px] text-[#64748b] mb-0.5">{data[hoveredIndex].month}</div>
          <div className="text-white text-xs font-semibold">${data[hoveredIndex].revenue.toLocaleString()}</div>
        </motion.div>
      )}
      
      {/* Labels */}
      <div className="flex justify-between mt-1.5 text-[10px] text-[#64748b]">
        {data.map((d, i) => (
          <motion.span 
            key={i}
            className={hoveredIndex === i ? 'text-[#3b82f6] font-semibold' : ''}
            animate={{ 
              color: hoveredIndex === i ? '#3b82f6' : '#64748b',
              scale: hoveredIndex === i ? 1.05 : 1
            }}
            transition={{ duration: 0.2 }}
          >
            {d.month}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

interface BarChartProps {
  data: { category: string; sales: number }[];
}

export function EnhancedBarChart({ data }: BarChartProps) {
  const maxValue = Math.max(...data.map(d => d.sales));
  
  return (
    <div className="w-full h-[200px] flex flex-col">
      <div className="flex-1 flex items-end justify-around gap-2 px-2">
        {data.map((item, i) => {
          const height = (item.sales / maxValue) * 100;
          return (
            <motion.div 
              key={i} 
              className="flex-1 flex flex-col items-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="w-full flex items-end justify-center relative" style={{ height: '160px' }}>
                <motion.div
                  className="w-full bg-gradient-to-t from-[#3b82f6] to-[#06b6d4] rounded-t-lg relative group cursor-pointer shadow-md shadow-[#3b82f6]/30"
                  style={{ height: `${height}%` }}
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-[#151b2e] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity text-white text-[10px] whitespace-nowrap">
                    {item.sales}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
      <div className="flex justify-around mt-1.5 text-[10px] text-[#64748b]">
        {data.map((item, i) => (
          <span key={i} className="flex-1 text-center">{item.category}</span>
        ))}
      </div>
    </div>
  );
}

interface PieChartProps {
  data: { label: string; value: number; color: string }[];
}

export function EnhancedPieChart({ data }: PieChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = -90;
  
  const slices = data.map((item, i) => {
    const percentage = (item.value / total) * 100;
    const angle = (item.value / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;
    
    // Calculate path for pie slice
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;
    const radius = 70;
    const centerX = 100;
    const centerY = 100;
    
    const x1 = centerX + radius * Math.cos(startRad);
    const y1 = centerY + radius * Math.sin(startRad);
    const x2 = centerX + radius * Math.cos(endRad);
    const y2 = centerY + radius * Math.sin(endRad);
    
    const largeArc = angle > 180 ? 1 : 0;
    
    const pathData = [
      `M ${centerX} ${centerY}`,
      `L ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
      'Z'
    ].join(' ');
    
    return { ...item, pathData, percentage, startAngle, endAngle };
  });

  return (
    <div className="w-full h-[200px] flex items-center justify-center gap-6">
      <div className="relative w-[160px] h-[160px]">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <defs>
            {slices.map((slice, i) => (
              <filter key={i} id={`shadow-${i}`}>
                <feDropShadow dx="0" dy="0" stdDeviation="2" floodColor={slice.color} floodOpacity="0.5"/>
              </filter>
            ))}
          </defs>
          {slices.map((slice, i) => (
            <motion.path
              key={i}
              d={slice.pathData}
              fill={slice.color}
              className="cursor-pointer transition-all"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: hoveredIndex === i ? 0.9 : 1, scale: 1 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              whileHover={{ 
                filter: `url(#shadow-${i})`,
                scale: 1.03,
                transformOrigin: '100px 100px'
              }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
          ))}
          {/* Center circle for donut effect */}
          <circle cx="100" cy="100" r="45" fill="#0a0e1a" />
          <text x="100" y="95" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="600">
            Total
          </text>
          <text x="100" y="108" textAnchor="middle" fill="#64748b" fontSize="9">
            {total}
          </text>
        </svg>
      </div>
      
      {/* Legend */}
      <div className="flex flex-col gap-2">
        {slices.map((slice, i) => (
          <motion.div 
            key={i} 
            className={`flex items-center gap-2 cursor-pointer transition-all ${hoveredIndex === i ? 'scale-105' : ''}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 + 0.3 }}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div 
              className="w-3 h-3 rounded-sm shadow-md"
              style={{ backgroundColor: slice.color }}
            />
            <div className="flex flex-col">
              <span className="text-white text-xs">{slice.label}</span>
              <span className="text-[#64748b] text-[10px]">{slice.percentage.toFixed(1)}%</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

interface RadialProgressProps {
  value: number;
  max: number;
  label: string;
  color: string;
}

export function RadialProgress({ value, max, label, color }: RadialProgressProps) {
  const percentage = (value / max) * 100;
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-28 h-28">
        <svg className="w-full h-full transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="56"
            cy="56"
            r="40"
            stroke="#1e293b"
            strokeWidth="7"
            fill="none"
          />
          {/* Progress circle */}
          <motion.circle
            cx="56"
            cy="56"
            r="40"
            stroke={color}
            strokeWidth="7"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1, ease: "easeOut" }}
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${color})` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl text-white font-semibold">{percentage.toFixed(0)}%</span>
        </div>
      </div>
      <span className="text-xs text-[#cbd5e1]">{label}</span>
      <span className="text-[10px] text-[#64748b]">${value.toLocaleString()} / ${max.toLocaleString()}</span>
    </div>
  );
}
