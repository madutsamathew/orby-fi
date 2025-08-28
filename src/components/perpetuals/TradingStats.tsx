export const TradingStats = () => {
  const stats = [
    { label: "24h Volume", value: "$124.5M" },
    { label: "Open Interest", value: "$45.2M" },
    { label: "Funding Rate", value: "0.0123%" },
    { label: "Index Price", value: "$253.08" },
  ];

  return (
    <div className="flex items-center space-x-8">
      {stats.map((stat) => (
        <div key={stat.label} className="text-right">
          <div className="text-xs text-muted-foreground">{stat.label}</div>
          <div className="text-sm font-medium">{stat.value}</div>
        </div>
      ))}
    </div>
  );
};