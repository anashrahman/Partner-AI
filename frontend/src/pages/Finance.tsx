import { useEffect, useState } from "react";
import {
    getBusinesses,
    updateFinance,
    updateFinanceRecord,
    deleteFinanceRecord,
} from "../services/api";

import "../styles/Finance.css";
import {
    ResponsiveContainer,
    LineChart,
    Line,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
} from "recharts";

interface Business {

    id: number;

    business_name: string;

}

interface FinanceRecord {

    id: number;

    business_id: number;

    month: string;

    year: number;

    revenue: number;

    expense: number;

    profit: number;

}

const months = [

    "January",

    "February",

    "March",

    "April",

    "May",

    "June",

    "July",

    "August",

    "September",

    "October",

    "November",

    "December",

];
const COLORS = [

    "#2563eb",

    "#16a34a",

    "#f59e0b",

    "#ef4444",

    "#8b5cf6",

];

const chartData = (
    history: FinanceRecord[]
) =>

    history.map((item) => ({

        month: item.month,

        revenue: item.revenue,

        expense: item.expense,

        profit: item.profit,

    }));

function Finance() {

    const [businesses, setBusinesses] =
        useState<Business[]>([]);

    const [history, setHistory] =
        useState<FinanceRecord[]>([]);

    const [selectedBusiness, setSelectedBusiness] =
        useState("");

    const [month, setMonth] =
        useState(months[new Date().getMonth()]);

    const [year, setYear] =
        useState(new Date().getFullYear());

    const [revenue, setRevenue] =
        useState("");

    const [expense, setExpense] =
        useState("");

    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] =
        useState(false);
    const [editingId, setEditingId] =
    useState<number | null>(null);    

    useEffect(() => {

        loadBusinesses();

    }, []);
        async function loadBusinesses() {

        try {

            const result: any =
                await getBusinesses();

            if (result.success) {

                setBusinesses(result.data);

                if (
                    result.data.length > 0
                ) {

                    const firstBusiness =
                        result.data[0];

                    setSelectedBusiness(
                        String(firstBusiness.id)
                    );

                    await loadFinanceHistory(
                        firstBusiness.id
                    );

                }

            }

        } catch (error) {

            console.error(error);

            alert(
                "Unable to load businesses."
            );

        } finally {

            setLoading(false);

        }

    }

    async function loadFinanceHistory(
        businessId: number
    ) {

        try {

            const token =
                localStorage.getItem("token");

            const response =
                await fetch(

                    `http://127.0.0.1:8000/api/finance/${businessId}`,

                    {

                        headers: {

                            Authorization:
                                `Bearer ${token}`,

                        },

                    }

                );

            const data =
                await response.json();

            setHistory(data);

        } catch (error) {

            console.error(error);

        }

    }     
        async function handleSaveFinance() {
        if (!selectedBusiness) {

            alert("Please select a business.");

            return;

        }

        if (!revenue || !expense) {

            alert("Please fill revenue and expense.");

            return;

        }

        try {

            setSaving(true);

            if (editingId !== null) {

    const result: any =
        await updateFinanceRecord(
            editingId,
            {
                month,
                year,
                revenue: Number(revenue),
                expense: Number(expense),
            }
        );

    if (result.success) {

        alert(
            "✅ Finance Updated Successfully"
        );

        setEditingId(null);

        setMonth(
    months[new Date().getMonth()]
);

setYear(
    new Date().getFullYear()
);

        setRevenue("");

        setExpense("");

        await loadFinanceHistory(
            Number(selectedBusiness)
        );

        return;

    }

}

            const result: any =
                await updateFinance(
                    Number(selectedBusiness),
                    {
                        month,
                        year,
                        revenue: Number(revenue),
                        expense: Number(expense),
                    }
                );

            if (result.success) {

                alert(
                    "✅ Finance Saved Successfully"
                );

                setRevenue("");

                setExpense("");

                await loadFinanceHistory(
                    Number(selectedBusiness)
                );

            } else {

                alert(
                    result.message ||
                    "Unable to save finance."
                );

            }

        } catch (error) {

            console.error(error);

            alert(
                "Backend connection failed."
            );

        } finally {

            setSaving(false);

        }

    } 

    function startEdit(
    item: FinanceRecord
) {

    setEditingId(item.id);

    setMonth(item.month);

    setYear(item.year);

    setRevenue(
        String(item.revenue)
    );

    setExpense(
        String(item.expense)
    );
    window.scrollTo({
    top: 0,
    behavior: "smooth",
});
}

async function handleDelete(
    id: number
) {

    const confirmDelete =
        window.confirm(
            "Delete this finance record?"
        );

    if (!confirmDelete)
        return;

    try {

        const result: any =
            await deleteFinanceRecord(
                id
            );

        if (result.success) {

            alert(
                "✅ Finance Deleted Successfully"
            );

            
                Number(selectedBusiness)
            

        }

    } catch (error) {

        console.error(error);

        alert(
            "Unable to delete finance."
        );

    }

}

    const totalRevenue =
        history.reduce(
            (sum, item) =>
                sum + item.revenue,
            0
        );

    const totalExpense =
        history.reduce(
            (sum, item) =>
                sum + item.expense,
            0
        );
        

    const totalProfit =
        history.reduce(
            (sum, item) =>
                sum + item.profit,
            0
        );
        const financeChartData =
            chartData(history);

        const pieData = [

            {
                name: "Revenue",
                value: totalRevenue,
            },

    {
        name: "Expense",
        value: totalExpense,
    },

    {
        name: "Profit",
        value: totalProfit,
    },

];     
        
        return (

        <div className="finance-page">

            <div className="finance-header">

                <h1>

                    💰 Finance Management

                </h1>

                <p>

                    Manage revenue, expenses and profits.

                </p>

            </div>

            <div className="finance-card">

                <div className="form-group">

                    <label>

                        Business

                    </label>

                    <select
                        value={selectedBusiness}
                        onChange={async (e) => {

                            setSelectedBusiness(
                                e.target.value
                            );
                            await loadFinanceHistory(
                            
                                Number(e.target.value)
                                    
                                
                            );

                        }}
                    >

                        <option value="">

                            Select Business

                        </option>

                        {businesses.map(
                            (business) => (

                                <option
                                    key={business.id}
                                    value={business.id}
                                >

                                    {business.business_name}

                                </option>

                            )
                        )}

                    </select>

                </div>

                <div className="finance-row">

                    <div className="form-group">

                        <label>

                            Month

                        </label>

                        <select
                            value={month}
                            onChange={(e) =>
                                setMonth(
                                    e.target.value
                                )
                            }
                        >

                            {months.map((m) => (

                                <option
                                    key={m}
                                    value={m}
                                >

                                    {m}

                                </option>

                            ))}

                        </select>

                    </div>

                    <div className="form-group">

                        <label>

                            Year

                        </label>

                        <input
                            type="number"
                            value={year}
                            onChange={(e) =>
                                setYear(
                                    Number(
                                        e.target.value
                                    )
                                )
                            }
                        />

                    </div>

                </div>

                <div className="finance-row">

                    <div className="form-group">

                        <label>

                            Revenue

                        </label>

                        <input
                            type="number"
                            placeholder="Revenue"
                            value={revenue}
                            onChange={(e) =>
                                setRevenue(
                                    e.target.value
                                )
                            }
                        />

                    </div>

                    <div className="form-group">

                        <label>

                            Expense

                        </label>

                        <input
                            type="number"
                            placeholder="Expense"
                            value={expense}
                            onChange={(e) =>
                                setExpense(
                                    e.target.value
                                )
                            }
                        />

                    </div>

                </div>

                <button
                    className="save-btn"
                    onClick={handleSaveFinance}
                    disabled={saving}
                >

                    {saving
    ? "Saving..."
    : editingId !== null
    ? "💾 Update Finance"
    : "💾 Save Finance"}

                </button>

            </div>             <div className="summary-grid">

                <div className="summary-card">

                    <h3>Total Revenue</h3>

                    <h2>

                        ₹ {totalRevenue.toLocaleString()}

                    </h2>

                </div>

                <div className="summary-card">

                    <h3>Total Expense</h3>

                    <h2>

                        ₹ {totalExpense.toLocaleString()}

                    </h2>

                </div>

                <div className="summary-card">

                    <h3>Total Profit</h3>

                    <h2>

                        ₹ {totalProfit.toLocaleString()}

                    </h2>

                </div>

            </div>

            <div className="finance-history">

                <h2>

                    📊 Finance History

                </h2>

                {loading ? (

                    <h3>

                        Loading...

                    </h3>

                ) : history.length === 0 ? (

                    <h3>

                        No Finance Records Found.

                    </h3>

                ) : (

                    <table className="finance-table">

                        <thead>

                            <tr>

                                <th>Month</th>

                                <th>Year</th>

                                <th>Revenue</th>

                                <th>Expense</th>

                                <th>Profit</th>
                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {history.map((item) => (

                                <tr key={item.id}>

                                    <td>

                                        {item.month}

                                    </td>

                                    <td>

                                        {item.year}

                                    </td>

                                    <td>

                                        ₹ {item.revenue.toLocaleString()}

                                    </td>

                                    <td>

                                        ₹ {item.expense.toLocaleString()}

                                    </td>

                                    <td>

                                        ₹ {item.profit.toLocaleString()}

                                    </td>
                                    <td>

    <button
        className="edit-btn"
        onClick={() =>
            startEdit(item)
        }
    >
        ✏ Edit
    </button>

    <button
        className="delete-btn"
        onClick={() =>
            handleDelete(item.id)
        }
    >
        🗑 Delete
    </button>

</td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                )}

            </div> 
            <div className="finance-charts">

    <div className="chart-card">

        <h2>📈 Revenue Trend</h2>

        <ResponsiveContainer
            width="100%"
            height={300}
        >

            <LineChart
                data={financeChartData}
            >

                <CartesianGrid
                    strokeDasharray="3 3"
                />

                <XAxis
                    dataKey="month"
                />

                <YAxis />

                <Tooltip />

                <Legend />

                <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#2563eb"
                    strokeWidth={3}
                />

            </LineChart>

        </ResponsiveContainer>

    </div>
    <div className="chart-card">

    <h2>📊 Expense Trend</h2>

    <ResponsiveContainer
        width="100%"
        height={300}
    >

        <BarChart
            data={financeChartData}
        >

            <CartesianGrid
                strokeDasharray="3 3"
            />

            <XAxis
                dataKey="month"
            />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
                dataKey="expense"
                fill="#ef4444"
            />

        </BarChart>

    </ResponsiveContainer>

</div>
<div className="chart-card">

    <h2>🥧 Profit Distribution</h2>

    <ResponsiveContainer
        width="100%"
        height={320}
    >

        <PieChart>

            <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label
            >

                {pieData.map((_, index) => (

                    <Cell
                        key={index}
                        fill={
                            COLORS[
                                index % COLORS.length
                            ]
                        }
                    />

                ))}

            </Pie>

            <Tooltip />

            <Legend />

        </PieChart>

    </ResponsiveContainer>

</div>
</div>
                    </div>


    );

}

export default Finance;