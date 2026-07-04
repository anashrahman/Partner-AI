import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
    getDashboardOverview,
    getRevenueTrend,
    getExpenseTrend,
    getProfitTrend,
    getBusinessPerformance,
    getAIInsights,
    type Overview,
    type RevenueTrend,
    type ExpenseTrend,
    type ProfitTrend,
    type BusinessPerformance,
} from "../services/api";

import {
    ResponsiveContainer,
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

import "../styles/Dashboard.css";

export default function Dashboard() {

    const [overview, setOverview] = useState<Overview | null>(null);

    const [revenueTrend, setRevenueTrend] =
        useState<RevenueTrend[]>([]);

    const [expenseTrend, setExpenseTrend] =
        useState<ExpenseTrend[]>([]);

    const [profitTrend, setProfitTrend] =
        useState<ProfitTrend[]>([]);

    const [businessPerformance, setBusinessPerformance] =
        useState<BusinessPerformance[]>([]);

    const [insights, setInsights] =
        useState<string[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    function formatCurrency(value: number) {

        return new Intl.NumberFormat(
            "en-IN",
            {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
            }
        ).format(value);

    }
    async function loadDashboard() {

        try {

            setLoading(true);
            setError("");

            const [
                overviewRes,
                revenueRes,
                expenseRes,
                profitRes,
                businessRes,
                insightRes,
            ] = await Promise.all([

                getDashboardOverview(),
                getRevenueTrend(),
                getExpenseTrend(),
                getProfitTrend(),
                getBusinessPerformance(),
                getAIInsights(),

            ]);

            if (overviewRes.success) {
                setOverview(overviewRes.data);
            }

            if (revenueRes.success) {
                setRevenueTrend(revenueRes.data);
            }

            if (expenseRes.success) {
                setExpenseTrend(expenseRes.data);
            }

            if (profitRes.success) {
                setProfitTrend(profitRes.data);
            }

            if (businessRes.success) {
                setBusinessPerformance(businessRes.data);
            }

            if (insightRes.success) {
                setInsights(insightRes.data.insights);
            }

        } catch (err) {

            console.error(err);

            setError("Failed to load dashboard.");

        } finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        loadDashboard();

    }, []);

    if (loading) {

        return (
            <>
            <h1 style={{ color: "red", fontSize: "40px" }}>
                Dashboard Working
            </h1>
                <Sidebar />

                <div className="main-content">

                    <Navbar />

                    <div className="dashboard-loading">
                        <h2>Loading Dashboard...</h2>
                    </div>

                </div>
            </>
        );

    }

    if (error) {

        return (
            <>
                <Sidebar />

                <div className="main-content">

                    <Navbar />

                    <div className="dashboard-error">
                        <h2>{error}</h2>
                    </div>

                </div>
            </>
        );

    }

    return (
        <>
            <Sidebar />

            <div className="main-content">

                <Navbar />

                <div className="dashboard-container">

                    <div className="dashboard-header">

                        <div>

                            <h1>Executive Dashboard</h1>

                            <p>
                                Welcome to Partner AI Executive Center
                            </p>

                        </div>

                    </div>

                    <div className="dashboard-grid">

                        <div className="dashboard-card">

                        <h3>
                            Total Businesses
                        </h3>

                        <h2>
                            {overview?.total_businesses ?? 0}
                        </h2>

                    </div>

                    <div className="dashboard-card">

                        <h3>
                            Total Revenue
                        </h3>

                        <h2>
                            {formatCurrency(
                                overview?.total_revenue ?? 0
                            )}
                        </h2>

                    </div>

                    <div className="dashboard-card">

                        <h3>
                            Total Expense
                        </h3>

                        <h2>
                            {formatCurrency(
                                overview?.total_expense ?? 0
                            )}
                        </h2>

                    </div>

                    <div className="dashboard-card">

                        <h3>
                            Net Profit
                        </h3>

                        <h2>
                            {formatCurrency(
                                overview?.net_profit ?? 0
                            )}
                        </h2>

                    </div>

                </div>

                <div className="dashboard-grid">                        
                    <div className="dashboard-card">

                    <h3>
                        Profit Margin
                    </h3>

                    <h2>
                        {overview?.profit_margin ?? 0}%
                    </h2>

                </div>

                    <div className="dashboard-card">

                        <h3>
                            AI Score
                        </h3>

                        <h2>
                            {overview?.ai_score ?? 0}/100
                        </h2>

                    </div>

                    <div className="dashboard-card">

                        <h3>
                            Risk Level
                        </h3>

                        <h2>
                            {overview?.risk_level ?? "-"}
                        </h2>

                    </div>

                </div>

                <div className="dashboard-section">

                    <h2>
                        Revenue Trend
                    </h2>

                    <ResponsiveContainer
                        width="100%"
                        height={300}
                    >

                        <LineChart
                            data={revenueTrend}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                            />

                            <XAxis
                                dataKey="month"
                            />

                            <YAxis />

                            <Tooltip />

                            <Line
                                type="monotone"
                                dataKey="revenue"
                                stroke="#2563eb"
                                strokeWidth={3}
                            />

                        </LineChart>

                    </ResponsiveContainer>

                </div>

                <div className="dashboard-section">                       
                    <h2>
                    Expense Trend
                </h2>

                    <ResponsiveContainer
                        width="100%"
                        height={300}
                    >

                        <BarChart
                            data={expenseTrend}
                        >

                            <CartesianGrid
                                strokeDasharray="3 3"
                            />

                            <XAxis
                                dataKey="month"
                            />

                            <YAxis />

                            <Tooltip />

                            <Bar
                                dataKey="expense"
                                fill="#ef4444"
                                radius={[6, 6, 0, 0]}
                            />

                        </BarChart>

                    </ResponsiveContainer>

                </div>

                <div className="dashboard-section">

                    <h2>
                        Profit Trend
                    </h2>

                    <table className="dashboard-table">

                        <thead>

                            <tr>

                                <th>Month</th>

                                <th>Profit</th>

                            </tr>

                        </thead>

                        <tbody>

                            {profitTrend.map((item, index) => (

                                <tr key={index}>

                                    <td>
                                        {item.month}
                                    </td>

                                    <td>
                                        {formatCurrency(item.profit)}
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

                <div className="dashboard-section">                       
                    <h2>
                    Business Performance
                </h2>

                    <table className="dashboard-table">

                        <thead>

                            <tr>

                                <th>Business</th>

                                <th>Profit</th>

                            </tr>

                        </thead>

                        <tbody>

                            {businessPerformance.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan={2}
                                        style={{
                                            textAlign: "center",
                                        }}
                                    >
                                        No business data available.
                                    </td>

                                </tr>

                            ) : (

                                businessPerformance.map(
                                    (item, index) => (

                                        <tr key={index}>

                                            <td>
                                                {item.business}
                                            </td>

                                            <td>
                                                {formatCurrency(
                                                    item.profit
                                                )}
                                            </td>

                                        </tr>

                                    )
                                )

                            )}

                        </tbody>

                    </table>

                </div>

                <div className="dashboard-section">

                    <h2>
                        AI Insights
                    </h2>

                    <div className="ai-insights">

                        {insights.length === 0 ? (

                            <div className="insight-card">

                                <p>
                                    No AI insights available.
                                </p>

                            </div>

                        ) : (

                            insights.map(
                                (
                                    insight,
                                    index,
                                ) => (

                                    <div
                                        key={index}
                                        className="insight-card"
                                    >

                                        <p>
                                            💡 {insight}
                                        </p>

                                    </div>

                                )
                            )

                        )}

                    </div>

                </div>

                <div className="dashboard-section">

                    <h2>
                    Executive Summary
                </h2>

                    <div className="summary-grid">

                        <div className="summary-card">

                            <h4>
                                Financial Status
                            </h4>

                            <p>

                                {(overview?.net_profit ?? 0) >= 0
                                    ? "Business is currently operating in profit."
                                    : "Business is currently operating in loss."}

                            </p>

                        </div>

                        <div className="summary-card">

                            <h4>
                                Profit Margin
                            </h4>

                            <p>

                                Current Margin:

                                <strong>

                                    {" "}
                                    {overview?.profit_margin ?? 0}%

                                </strong>

                            </p>

                        </div>

                        <div className="summary-card">

                            <h4>
                                AI Recommendation
                            </h4>

                            <p>

                                {(overview?.risk_level ?? "") === "Low"
                                    ? "Business performance looks stable."
                                    : (overview?.risk_level ?? "") === "Medium"
                                        ? "Monitor revenue and expenses regularly."
                                        : "Immediate financial improvements are recommended."}

                            </p>

                        </div>

                    </div>

                </div>

                <div className="dashboard-footer">

                    <p>

                        Partner AI Executive Dashboard

                    </p>

                    <p>

                        Version 1.0

                    </p>

                </div>

            </div>

        </div >

        </>
    );

}