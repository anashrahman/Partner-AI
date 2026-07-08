import { useEffect, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { getAIAnalysis } from "../services/api";
import type { AIAnalysis } from "../services/api";
import "../styles/AIAnalysis.css";
import {
    ResponsiveContainer,
    BarChart,
    LineChart,
    Line,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    Cell,
} from "recharts";

function AIAnalysisPage() {

    const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function loadAnalysis() {

            try {

                const businessId = Number(
                    localStorage.getItem("businessId")
                );

                if (!businessId) {

                    console.error("Business ID not found.");

                    setLoading(false);

                    return;

                }

                const result = await getAIAnalysis(
                    businessId
                );

                setAnalysis(result);

            } catch (error) {

                console.error("AI Analysis Error:", error);

            } finally {

                setLoading(false);

            }

        }

        loadAnalysis();

    }, []);

    if (loading) {

        return <h2>Loading AI Analysis...</h2>;

    }

    if (!analysis) {

        

        return <h2>No AI Analysis Found.</h2>;

    }

    const chartData = [

    
    {
        name: "Revenue",
        value: analysis.revenue,
    },
    {
        name: "Expense",
        value: analysis.expense,
    },
];

const profitHistory = analysis.history
    .filter(
        (item) =>
            item.month &&
            item.month !== "string" &&
            item.year > 0
    )
    .map((item) => ({
        month: `${item.month} ${item.year}`,
        profit: item.profit,
    }));

    const revenueHistory = analysis.history
    .filter(
        (item) =>
            item.month &&
            item.month !== "string" &&
            item.year > 0
    )
    .map((item) => ({
        month: `${item.month} ${item.year}`,
        revenue: item.revenue,
    }));

    const expenseHistory = analysis.history
    .filter(
        (item) =>
            item.month &&
            item.month !== "string" &&
            item.year > 0
    )
    .map((item) => ({
        month: `${item.month} ${item.year}`,
        expense: item.expense,
    }));

    async function downloadPDF() {

    const report = document.getElementById("ai-report");

    if (!report) return;

    const canvas = await html2canvas(report, {
        scale: 2,
    });

    const image = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const width = 210;

    const height =
        (canvas.height * width) / canvas.width;

    pdf.addImage(
        image,
        "PNG",
        0,
        0,
        width,
        height
    );

    pdf.save(
    `${analysis!.business_name}-AI-Report.pdf`
);

}

    return (

        

        <div
    id="ai-report"
    className="ai-analysis-container"
>

            <div className="ai-header">

             <div className="report-actions">

    <button
        className="pdf-btn"
        onClick={downloadPDF}
    >
        📄 Download PDF
    </button>

    <button
        className="print-btn"
        onClick={() => window.print()}
    >
        🖨 Print
    </button>

    <button
        className="share-btn"
        onClick={() => {

            if (navigator.share) {

                navigator.share({

                    title: "Partner AI Report",

                    text: "Business AI Analysis Report",

                    url: window.location.href,

                });

            } else {

                alert("Share is not supported in this browser.");

            }

        }}
    >
        📤 Share
    </button>

</div>

            <h1>🤖 Partner AI Analysis</h1>

            <p>
                Smart AI-powered business performance report
            </p>

        </div>

            

            <div className="ai-grid">

    <div className="ai-card">

        <h3>🏢 Business</h3>

        <div className="ai-value">

            {analysis.business_name}

        </div>

        <div className="ai-sub">

            {analysis.industry}

        </div>

    </div>

    <div className="ai-card">

        <h3>🌍 Location</h3>

        <div className="ai-value">

            {analysis.country}

        </div>

        <div className="ai-sub">

            Currency : {analysis.currency}

        </div>

    </div>

</div>

<div className="ai-grid">

    <div className="ai-card">

        <h3>💰 Revenue</h3>

        <div className="ai-value">
            ₹{analysis.revenue.toLocaleString()}
        </div>

    </div>

    <div className="ai-card">

        <h3>💸 Expense</h3>

        <div className="ai-value">
            ₹{analysis.expense.toLocaleString()}
        </div>

    </div>

    <div className="ai-card">

        <h3>📈 Profit</h3>

        <div className="ai-value">
            ₹{analysis.profit.toLocaleString()}
        </div>

    </div>

    <div className="ai-card">

        <h3>🤖 AI Score</h3>

        <div
            className={
                analysis.score >= 80
                    ? "ai-value score-high"
                    : analysis.score >= 60
                    ? "ai-value score-medium"
                    : "ai-value score-low"
            }
        >
            {analysis.score}/100
        </div>

    </div>

</div>

    
            <div className="ai-status-section">

    <div className="status-card">

        <span className="status-title">

            🤖 AI Score

        </span>

        <h2>{analysis.score}/100</h2>

    </div>

    <div className="status-card">

        <span className="status-title">

            ⚠ Risk Level

        </span>

        <div
            className={
                analysis.risk_level === "Low"
                    ? "risk-badge low"
                    : analysis.risk_level === "Medium"
                    ? "risk-badge medium"
                    : "risk-badge high"
            }
        >
            {analysis.risk_level}
        </div>

    </div>

</div>

<div className="profit-section">

    <div className="profit-header">

        <span>📈 Profit Margin</span>

        <strong>{analysis.profit_margin}%</strong>

    </div>

    <div className="profit-bar">

        <div
            className="profit-fill"
            style={{
                width: `${analysis.profit_margin}%`,
            }}
        />

    </div>

</div>

<div className="health-card">

    <h2>🏆 Business Health</h2>

    <h3>

        {analysis.score >= 80
            ? "Excellent"
            : analysis.score >= 60
            ? "Good"
            : "Needs Improvement"}

    </h3>

    <p>

        {analysis.score >= 80
            ? "Your business is financially stable with low operational risk."
            : analysis.score >= 60
            ? "Your business is performing well, but there is room for improvement."
            : "Your business needs strategic improvements to increase profitability and reduce risk."}

    </p>

</div>

<div className="chart-section">

    <h2>📊 Revenue vs Expense</h2>

    <ResponsiveContainer
        width="100%"
        height={320}
    >

        <BarChart
            data={chartData}
        >

            <CartesianGrid
    strokeDasharray="5 5"
    stroke="#e2e8f0"
/>

            <XAxis dataKey="name" />

            <YAxis
    tickFormatter={(value) =>
        `₹${(value / 1000).toFixed(0)}K`
    }
/>

            <Tooltip
    formatter={(value) => [
        `₹${Number(value).toLocaleString("en-IN")}`,
        "Amount",
    ]}
/>

<Legend />

            <Bar
    dataKey="value"
    radius={[10, 10, 0, 0]}
    animationDuration={1200}
>

    {chartData.map((entry, index) => (

        <Cell
            key={index}
            fill={
                entry.name === "Revenue"
                    ? "#22c55e"
                    : "#ef4444"
            }
        />

    ))}

</Bar>

        </BarChart>

    </ResponsiveContainer>

</div>

<div className="chart-section">

    <h2>📈 Profit Trend</h2>

    <ResponsiveContainer
        width="100%"
        height={320}
    >

        <LineChart
            data={profitHistory}
        >

            <CartesianGrid
                strokeDasharray="5 5"
                stroke="#e2e8f0"
            />

            <XAxis
                dataKey="month"
            />

            <YAxis
                tickFormatter={(value) =>
                    `₹${(value / 1000).toFixed(0)}K`
                }
            />

            <Tooltip
                formatter={(value) => [
                    `₹${Number(value).toLocaleString("en-IN")}`,
                    "Profit",
                ]}
            />

            <Legend />

            <Line
                type="monotone"
                dataKey="profit"
                stroke="#2563eb"
                strokeWidth={4}
                dot={{ r: 6 }}
                activeDot={{ r: 8 }}
            />

        </LineChart>

    </ResponsiveContainer>

</div>

<div className="chart-section">

    <h2>📈 Revenue Trend</h2>

    <ResponsiveContainer
        width="100%"
        height={320}
    >

        <LineChart
            data={revenueHistory}
        >

            <CartesianGrid
                strokeDasharray="5 5"
                stroke="#e2e8f0"
            />

            <XAxis
                dataKey="month"
            />

            <YAxis
                tickFormatter={(value) =>
                    `₹${(value / 1000).toFixed(0)}K`
                }
            />

            <Tooltip
                formatter={(value) => [
                    `₹${Number(value).toLocaleString("en-IN")}`,
                    "Revenue",
                ]}
            />

            <Legend />

            <Line
                type="monotone"
                dataKey="revenue"
                stroke="#22c55e"
                strokeWidth={4}
                dot={{ r: 6 }}
                activeDot={{ r: 8 }}
            />

        </LineChart>

    </ResponsiveContainer>

</div>

<div className="chart-section">

    <h2>📉 Expense Trend</h2>

    <ResponsiveContainer
        width="100%"
        height={320}
    >

        <LineChart
            data={expenseHistory}
        >

            <CartesianGrid
                strokeDasharray="5 5"
                stroke="#e2e8f0"
            />

            <XAxis
                dataKey="month"
            />

            <YAxis
                tickFormatter={(value) =>
                    `₹${(value / 1000).toFixed(0)}K`
                }
            />

            <Tooltip
                formatter={(value) => [
                    `₹${Number(value).toLocaleString("en-IN")}`,
                    "Expense",
                ]}
            />

            <Legend />

            <Line
                type="monotone"
                dataKey="expense"
                stroke="#ef4444"
                strokeWidth={4}
                dot={{ r: 6 }}
                activeDot={{ r: 8 }}
            />

        </LineChart>

    </ResponsiveContainer>

</div>

<div className="chart-section">

    <h2>📅 Monthly Finance Timeline</h2>

    <div className="timeline">

        {analysis.history
            .filter(
                (item) =>
                    item.month &&
                    item.month !== "string" &&
                    item.year > 0
            )
            .map((item, index) => (

                <div
                    className="timeline-item"
                    key={index}
                >

                    <div className="timeline-date">

                        {item.month} {item.year}

                    </div>

                    <div className="timeline-content">

                        <strong>
                            Revenue:
                        </strong>

                        ₹{item.revenue.toLocaleString()}

                        <br />

                        <strong>
                            Expense:
                        </strong>

                        ₹{item.expense.toLocaleString()}

                        <br />

                        <strong>
                            Profit:
                        </strong>

                        ₹{item.profit.toLocaleString()}

                    </div>

                </div>

            ))}

    </div>

</div>

<h2 className="recommendation-title">

    💡 AI Recommendations

</h2>

            <div className="recommendation-grid">

    {analysis.recommendation.map((item, index) => (

        <div
            key={index}
            className="recommendation-card"
        >

            <div className="recommendation-icon">

                🤖

            </div>

            <p>{item}</p>

        </div>

    ))}

</div>

        </div>

    );

}

export default AIAnalysisPage;
