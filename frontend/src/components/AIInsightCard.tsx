import "../styles/AIInsightCard.css";

type AIInsightCardProps = {
    title: string;
    description: string;
};

function AIInsightCard({
    title,
    description,
}: AIInsightCardProps) {

    const isScore =
        title === "Business Score";

    const isRisk =
        title === "Risk Level";

    const isRecommendation =
        title.includes("Recommendation");

    return (

        <div className="insight-card">

            <div className="card-header">

                <h3>{title}</h3>

            </div>

            <div className="card-body">

                {isScore && (

                    <div className="score-box">

                        <span className="score-value">

                            {description}

                        </span>

                        <small>

                            AI Business Score

                        </small>

                    </div>

                )}

                {isRisk && (

                    <span
                        className={`risk-badge ${description.toLowerCase()}`}
                    >

                        {description}

                    </span>

                )}

                {isRecommendation && (

                    <div className="recommendation-box">

                        💡 {description}

                    </div>

                )}

                {!isScore &&
                    !isRisk &&
                    !isRecommendation && (

                        <p>{description}</p>

                    )}

            </div>

        </div>

    );

}

export default AIInsightCard;