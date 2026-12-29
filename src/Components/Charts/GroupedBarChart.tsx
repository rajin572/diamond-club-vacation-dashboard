import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";

export interface BarSeries {
    key: string;
    label: string;
    color: string;
}

interface GroupedBarChartProps<T> {
    data: T[];
    xKey: keyof T & string;
    series: BarSeries[];
    height?: number;
    caption: string;
    formatValue?: (value: number) => string;
    formatTick?: (value: number) => string;
}

const tick = { fontSize: 12, fill: "#6b665c" };

const GroupedBarChart = <T extends object>({
    data,
    xKey,
    series,
    height = 220,
    caption,
    formatValue = String,
    formatTick = formatValue,
}: GroupedBarChartProps<T>) => {
    return (
        <div>
            {series.length > 1 && (
                <div className="flex items-center gap-5 mb-3">
                    {series.map((s) => (
                        <span key={s.key} className="flex items-center gap-1.5 text-xs text-secondbase-color font-medium">
                            <span className="size-2.5 rounded-sm" style={{ backgroundColor: s.color }} />
                            {s.label}
                        </span>
                    ))}
                </div>
            )}
            <div aria-hidden="true">
                <ResponsiveContainer width="100%" height={height}>
                    <BarChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 0 }} barGap={2}>
                        <CartesianGrid stroke="#ebe6dd" vertical={false} />
                        <XAxis dataKey={xKey} tick={tick} tickLine={false} axisLine={{ stroke: "#d9d2c5" }} />
                        <YAxis tick={tick} tickLine={false} axisLine={false} allowDecimals={false} tickFormatter={formatTick} width={48} />
                        <Tooltip
                            formatter={(value, name) => [formatValue(Number(value)), name]}
                            labelFormatter={(label) => `Week of ${label}`}
                            contentStyle={{ borderRadius: 8, fontSize: 12, borderColor: "#ebe6dd" }}
                            itemStyle={{ color: "#161616" }}
                            cursor={{ fill: "#faf7f1" }}
                        />
                        {series.map((s) => (
                            <Bar key={s.key} dataKey={s.key} name={s.label} fill={s.color} radius={[4, 4, 0, 0]} maxBarSize={24} />
                        ))}
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <table className="sr-only">
                <caption>{caption}</caption>
                <thead>
                    <tr>
                        <th>Week of</th>
                        {series.map((s) => <th key={s.key}>{s.label}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row) => (
                        <tr key={String(row[xKey])}>
                            <td>{String(row[xKey])}</td>
                            {series.map((s) => <td key={s.key}>{formatValue(Number(row[s.key as keyof T]))}</td>)}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default GroupedBarChart;
