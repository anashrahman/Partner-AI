import "../styles/DashboardCard.css";
type DashboardCardProps = {
    title: string;
    value: string;
};

function DashboardCard({ title, value }: DashboardCardProps) {
    return (
        <div className="dashboard-card">
            <h3>{title}</h3>
            <h2>{value}</h2>
        </div>
    );
}

export default DashboardCard;