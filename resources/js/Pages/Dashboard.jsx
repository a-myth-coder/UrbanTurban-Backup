import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { useMemo } from 'react';

/**
 * Tiny helpers to draw simple sparklines/area charts with pure SVG (no libs)
 */
function buildSparkPath(data, { w = 160, h = 48, pad = 6 } = {}) {
    if (!data?.length) return { line: '', area: '' };
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const stepX = (w - pad * 2) / (data.length - 1);

    // scaleY so larger = higher visually
    const y = (v) => pad + (h - pad * 2) - ((v - min) / range) * (h - pad * 2);
    const x = (i) => pad + i * stepX;

    const points = data.map((v, i) => `${x(i)},${y(v)}`).join(' ');
    const line = `M ${x(0)},${y(data[0])} ` + data.map((v, i) => `L ${x(i)},${y(v)}`).join(' ');
    const area = `M ${x(0)},${y(data[0])} ${data.map((v, i) => `L ${x(i)},${y(v)}`).join(' ')} L ${x(data.length - 1)},${h - pad} L ${x(0)},${h - pad} Z`;
    return { line, area, points };
}

function TrendPill({ change = 0 }) {
    const up = change >= 0;
    return (
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${up ? 'text-green-700 bg-green-50' : 'text-red-700 bg-red-50'}`}>
            <svg width="12" height="12" viewBox="0 0 24 24" className={up ? '' : 'rotate-180'}>
                <path d="M12 4l6 8H6l6-8z" fill="currentColor" />
            </svg>
            {up ? '+' : ''}{change}%
        </span>
    );
}

function StatCard({ title, value, change, spark }) {
    const { line, area } = useMemo(() => buildSparkPath(spark ?? []), [spark]);
    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 flex flex-col gap-3">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-xs uppercase tracking-wide text-gray-500">{title}</p>
                    <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>
                </div>
                <TrendPill change={change} />
            </div>
            <svg className="w-full h-16" viewBox="0 0 160 48" preserveAspectRatio="none">
                <defs>
                    <linearGradient id={`grad-${title}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path d={area} fill="url(#grad-${title})" className="text-indigo-500"></path>
                <path d={line} fill="none" stroke="currentColor" strokeWidth="2" className="text-indigo-500"></path>
            </svg>
        </div>
    );
}

function SectionCard({ title, action, children }) {
    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between px-4 py-3 sm:px-5 border-b border-gray-100">
                <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
                {action}
            </div>
            <div className="p-4 sm:p-5">{children}</div>
        </div>
    );
}

export default function Dashboard() {
    // --- static sample data (swap with real props later) ---
    const kpis = [
        { title: 'Total Sales', value: '₹1,24,500', change: 12, spark: [12, 15, 10, 18, 22, 19, 25, 23, 28, 30, 27, 35] },
        { title: 'Orders', value: '384', change: 5.2, spark: [20, 22, 21, 25, 24, 26, 30, 28, 31, 32, 30, 34] },
        { title: 'New Customers', value: '73', change: -2.8, spark: [8, 7, 6, 9, 10, 8, 7, 9, 8, 7, 6, 7] },
        { title: 'Refunds', value: '₹1,950', change: -0.6, spark: [2, 3, 2, 2, 1, 2, 3, 1, 2, 2, 1, 1] },
    ];

    const salesTrend = [4200, 6100, 5400, 7200, 6800, 9100, 8400, 10300, 9600, 12000, 11400, 13900];
    const { line: salesLine, area: salesArea } = useMemo(() => buildSparkPath(salesTrend, { w: 640, h: 200, pad: 10 }), [salesTrend]);

    const recentOrders = [
        { id: 'ORD-10234', customer: 'Amit Singh', date: '2025-09-03', total: 2499, status: 'Paid' },
        { id: 'ORD-10233', customer: 'Riya Patel', date: '2025-09-03', total: 1599, status: 'Pending' },
        { id: 'ORD-10232', customer: 'Rahul Mehta', date: '2025-09-02', total: 999, status: 'Refunded' },
        { id: 'ORD-10231', customer: 'Priya Sharma', date: '2025-09-02', total: 3299, status: 'Paid' },
        { id: 'ORD-10230', customer: 'Vikram Rao', date: '2025-09-01', total: 1899, status: 'Paid' },
    ];

    const topProducts = [
        { name: 'Urban Hoodie', sku: 'URB-HOOD-01', sold: 142, stock: 18 },
        { name: 'Canvas Sneaker', sku: 'URB-SNK-12', sold: 118, stock: 42 },
        { name: 'Denim Jacket', sku: 'URB-DNM-07', sold: 95, stock: 9 },
        { name: 'Classic Tee', sku: 'URB-TEE-03', sold: 89, stock: 120 },
    ];

    const lowStock = topProducts.filter(p => p.stock < 20);

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold leading-tight text-gray-800">Admin Dashboard</h2>
                    <div className="flex items-center gap-2">
                        <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm bg-white border border-gray-200 hover:bg-gray-50">
                            <svg width="16" height="16" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" fill="none" /></svg>
                            Filters
                        </button>
                        <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-white bg-indigo-600 hover:bg-indigo-700">
                            <svg width="16" height="16" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="#fff" strokeWidth="2" fill="none" /></svg>
                            New Product
                        </button>
                    </div>
                </div>
            }
        >
            <Head title="Dashboard" />

            <div className="py-6 sm:py-8">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">

                    {/* KPI Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                        {kpis.map((k) => (
                            <StatCard key={k.title} title={k.title} value={k.value} change={k.change} spark={k.spark} />
                        ))}
                    </div>

                    {/* Sales Overview + Quick Actions */}
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
                        <SectionCard
                            title="Sales Overview (Last 12 months)"
                            action={
                                <div className="flex items-center gap-2">
                                    <button className="px-2.5 py-1 text-xs rounded-md border border-gray-200 hover:bg-gray-50">Export CSV</button>
                                    <button className="px-2.5 py-1 text-xs rounded-md border border-gray-200 hover:bg-gray-50">This Year</button>
                                </div>
                            }
                        >
                            <div className="space-y-4">
                                <div className="flex flex-wrap items-center gap-4">
                                    <div>
                                        <p className="text-xs text-gray-500">Total Revenue</p>
                                        <p className="text-lg font-semibold text-gray-900">₹1,24,500</p>
                                    </div>
                                    <TrendPill change={12.4} />
                                </div>
                                <div className="overflow-x-auto">
                                    <svg className="w-full h-52 min-w-[480px]" viewBox="0 0 640 200" preserveAspectRatio="none">
                                        <defs>
                                            <linearGradient id="rev-grad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.25" />
                                                <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                                            </linearGradient>
                                        </defs>
                                        <path d={salesArea} fill="url(#rev-grad)"></path>
                                        <path d={salesLine} fill="none" stroke="#6366f1" strokeWidth="2.5"></path>
                                    </svg>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'].map((m) => (
                                        <div key={m} className="text-xs text-gray-500">{m}</div>
                                    ))}
                                </div>
                            </div>
                        </SectionCard>

                        <SectionCard
                            title="Quick Actions"
                            action={null}
                        >
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {[
                                    { label: 'Add Product', icon: '➕' },
                                    { label: 'Manage Orders', icon: '🧾' },
                                    { label: 'Customers', icon: '👥' },
                                    { label: 'Discounts', icon: '🏷️' },
                                    { label: 'Inventory', icon: '📦' },
                                    { label: 'Settings', icon: '⚙️' },
                                ].map(a => (
                                    <button key={a.label} className="flex items-center gap-2 w-full rounded-lg border border-gray-200 px-3 py-2 hover:bg-gray-50">
                                        <span className="text-base">{a.icon}</span>
                                        <span className="text-sm font-medium text-gray-700">{a.label}</span>
                                    </button>
                                ))}
                            </div>
                        </SectionCard>
                    </div>

                    {/* Recent Orders + Top Products */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                        <SectionCard
                            title="Recent Orders"
                            action={<button className="text-xs text-indigo-600 hover:underline">View all</button>}
                        >
                            <div className="overflow-x-auto">
                                <table className="min-w-full text-sm">
                                    <thead>
                                        <tr className="text-left text-gray-500">
                                            <th className="py-2 pr-4">Order</th>
                                            <th className="py-2 pr-4">Customer</th>
                                            <th className="py-2 pr-4">Date</th>
                                            <th className="py-2 pr-4">Total</th>
                                            <th className="py-2">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentOrders.map((o) => (
                                            <tr key={o.id} className="border-t border-gray-100">
                                                <td className="py-2 pr-4 font-medium text-gray-900">{o.id}</td>
                                                <td className="py-2 pr-4 text-gray-700">{o.customer}</td>
                                                <td className="py-2 pr-4 text-gray-600">{o.date}</td>
                                                <td className="py-2 pr-4 text-gray-900 font-semibold">₹{o.total}</td>
                                                <td className="py-2">
                                                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs ${o.status === 'Paid' ? 'bg-green-50 text-green-700' : o.status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'}`}>
                                                        {o.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </SectionCard>

                        <SectionCard
                            title="Top Products"
                            action={<button className="text-xs text-indigo-600 hover:underline">Manage</button>}
                        >
                            <ul className="divide-y divide-gray-100">
                                {topProducts.map((p) => (
                                    <li key={p.sku} className="py-3 flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">{p.name}</p>
                                            <p className="text-xs text-gray-500">SKU: {p.sku}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm text-gray-700">Sold: <span className="font-semibold">{p.sold}</span></p>
                                            <p className={`text-xs ${p.stock < 15 ? 'text-red-600' : 'text-gray-500'}`}>Stock: {p.stock}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </SectionCard>

                        <SectionCard
                            title="Alerts"
                            action={null}
                        >
                            {lowStock.length ? (
                                <ul className="space-y-2">
                                    {lowStock.map((p) => (
                                        <li key={p.sku} className="flex items-start gap-2">
                                            <span className="mt-0.5 inline-flex h-2 w-2 rounded-full bg-amber-500"></span>
                                            <p className="text-sm text-gray-700">
                                                <span className="font-medium">{p.name}</span> is low on stock. Only <span className="font-semibold">{p.stock}</span> left.
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-sm text-gray-500">No alerts. You’re all set!</p>
                            )}
                        </SectionCard>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
