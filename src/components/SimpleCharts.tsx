interface LineChartProps {
  data: { month: string; revenue: number }[];
}

export function SimpleLineChart({ data }: LineChartProps) {
  const maxValue = Math.max(...data.map(d => d.revenue));
  const height = 300;
  const width = 100;
  const padding = 20;
  
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((d.revenue / maxValue) * (height - padding * 2)) - padding;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="w-full h-[300px]">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full" preserveAspectRatio="none">
        {/* Grid lines */}
        <line x1="0" y1={height - padding} x2={width} y2={height - padding} stroke="#1e293b" strokeWidth="0.5" />
        <line x1="0" y1={height - padding - (height - padding * 2) * 0.25} x2={width} y2={height - padding - (height - padding * 2) * 0.25} stroke="#1e293b" strokeWidth="0.5" strokeDasharray="2,2" />
        <line x1="0" y1={height - padding - (height - padding * 2) * 0.5} x2={width} y2={height - padding - (height - padding * 2) * 0.5} stroke="#1e293b" strokeWidth="0.5" strokeDasharray="2,2" />
        <line x1="0" y1={height - padding - (height - padding * 2) * 0.75} x2={width} y2={height - padding - (height - padding * 2) * 0.75} stroke="#1e293b" strokeWidth="0.5" strokeDasharray="2,2" />
        
        {/* Line */}
        <polyline
          points={points}
          fill="none"
          stroke="#3b82f6"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
        
        {/* Dots */}
        {data.map((d, i) => {
          const x = (i / (data.length - 1)) * width;
          const y = height - ((d.revenue / maxValue) * (height - padding * 2)) - padding;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="2"
              fill="#06b6d4"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>
      
      {/* Labels */}
      <div className="flex justify-between mt-2 text-xs text-[#64748b]">
        {data.map((d, i) => (
          <span key={i}>{d.month}</span>
        ))}
      </div>
    </div>
  );
}

interface BarChartProps {
  data: { category: string; sales: number }[];
}

export function SimpleBarChart({ data }: BarChartProps) {
  const maxValue = Math.max(...data.map(d => d.sales));
  
  return (
    <div className="w-full h-[300px] flex flex-col">
      <div className="flex-1 flex items-end justify-around gap-4 px-4">
        {data.map((item, i) => {
          const height = (item.sales / maxValue) * 100;
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex items-end justify-center" style={{ height: '250px' }}>
                <div
                  className="w-full bg-gradient-to-t from-[#3b82f6] to-[#06b6d4] rounded-t-lg transition-all duration-300 hover:opacity-80"
                  style={{ height: `${height}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex justify-around mt-2 text-xs text-[#64748b]">
        {data.map((item, i) => (
          <span key={i} className="flex-1 text-center">{item.category}</span>
        ))}
      </div>
    </div>
  );
}
