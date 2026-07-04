import "../styles/AIInsightCard.css";

type AIInsightCardProps = {
    title: string;
    description: string;
};

function AIInsightCard({
    title,
    description,
}: AIInsightCardProps) {
    return (
        <div className="insight-card">
            <h3>{title}</h3>

            <p>{description}</p>
        </div>
    );
}

export default AIInsightCard;