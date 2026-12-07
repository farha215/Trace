import { LucideIcon } from "lucide-react";

interface SpendingDataItem {
  name: string;
  value: number;
  color: string;
  icon: LucideIcon;
}

interface CustomPieChartProps {
  data: SpendingDataItem[];
  totalAmount: number;
}

export function CustomPieChart({ data, totalAmount }: CustomPieChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  // Calculate angles for each segment
  let currentAngle = 0;
  const segments = data.map((item, index) => {
    const percentage = item.value / total;
    const angle = percentage * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;
    
    return {
      ...item,
      percentage,
      angle,
      startAngle,
      endAngle,
      isLargest: index === 0, // First item (Food & Dining) gets special pill treatment
    };
  });

  // SVG parameters
  const size = 240;
  const center = size / 2;
  const outerRadius = 90;
  const innerRadius = 60;

  // Function to convert polar to cartesian coordinates
  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians),
    };
  };

  // Function to create arc path
  const describeArc = (x: number, y: number, radius: number, startAngle: number, endAngle: number) => {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    return [
      "M", start.x, start.y,
      "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y,
    ].join(" ");
  };

  return (
    <div className="relative w-full h-64">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="mx-auto"
      >
        {/* Draw donut segments */}
        {segments.map((segment, index) => {
          const outerArcOuter = describeArc(center, center, outerRadius, segment.startAngle, segment.endAngle);
          const outerArcInner = describeArc(center, center, innerRadius, segment.startAngle, segment.endAngle);
          
          const startOuter = polarToCartesian(center, center, outerRadius, segment.endAngle);
          const endOuter = polarToCartesian(center, center, outerRadius, segment.startAngle);
          const startInner = polarToCartesian(center, center, innerRadius, segment.endAngle);
          const endInner = polarToCartesian(center, center, innerRadius, segment.startAngle);

          const largeArcFlag = segment.endAngle - segment.startAngle <= 180 ? "0" : "1";

          const pathData = [
            "M", startOuter.x, startOuter.y,
            "A", outerRadius, outerRadius, 0, largeArcFlag, 0, endOuter.x, endOuter.y,
            "L", endInner.x, endInner.y,
            "A", innerRadius, innerRadius, 0, largeArcFlag, 1, startInner.x, startInner.y,
            "Z"
          ].join(" ");

          return (
            <path
              key={index}
              d={pathData}
              fill={segment.color}
              stroke="none"
            />
          );
        })}

        {/* Add label on largest segment */}
        {segments.map((segment, index) => {
          if (segment.isLargest) {
            const midAngle = (segment.startAngle + segment.endAngle) / 2;
            const labelRadius = (outerRadius + innerRadius) / 2 + 5;
            const labelPos = polarToCartesian(center, center, labelRadius, midAngle);
            
            return (
              <text
                key={`label-${index}`}
                x={labelPos.x}
                y={labelPos.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="white"
                fontSize="14"
                fontWeight="600"
              >
                ₹{(segment.value / 1000).toFixed(1)}K
              </text>
            );
          }
          return null;
        })}
      </svg>

      {/* Icons positioned around the chart */}
      <div className="absolute inset-0">
        {segments.map((segment, index) => {
          const midAngle = (segment.startAngle + segment.endAngle) / 2;
          const iconRadius = 110; // Position icons outside the chart
          const iconPos = polarToCartesian(center, center, iconRadius, midAngle);
          
          const Icon = segment.icon;
          
          // Special pill-shaped container for the largest segment
          if (segment.isLargest) {
            return (
              <div
                key={`icon-${index}`}
                className="absolute"
                style={{
                  left: `${iconPos.x}px`,
                  top: `${iconPos.y}px`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className="bg-white rounded-full px-4 py-6 shadow-md border border-[#C1BCB1] flex flex-col items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#313216] flex items-center justify-center">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs text-[#313216] whitespace-nowrap transform -rotate-90">
                    ₹{(segment.value / 1000).toFixed(1)}K
                  </span>
                </div>
              </div>
            );
          }
          
          return (
            <div
              key={`icon-${index}`}
              className="absolute"
              style={{
                left: `${iconPos.x}px`,
                top: `${iconPos.y}px`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div
                className="w-10 h-10 rounded-full border-2 flex items-center justify-center"
                style={{
                  backgroundColor: segment.color,
                  borderColor: segment.color,
                }}
              >
                <Icon className="w-5 h-5 text-white" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Center total */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-sm text-[#9F8C6B] mb-1">Total Spent</p>
        <p className="text-3xl text-[#313216] font-medium">₹{(totalAmount / 1000).toFixed(1)}K</p>
      </div>
    </div>
  );
}
