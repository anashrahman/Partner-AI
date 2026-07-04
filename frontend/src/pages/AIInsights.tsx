import { useEffect, useState } from "react";

import {
    getBusinesses,
    getAIAnalysis,
} from "../services/api";

import type {
    AIAnalysis,
} from "../services/api";

import AIInsightCard from "../components/AIInsightCard";

import "../styles/AIInsights.css";

function AIInsights() {

    const [businesses, setBusinesses] =
    useState<any[]>([]);

const [selectedBusiness, setSelectedBusiness] =
    useState("");

const [analysis, setAnalysis] =
    useState<AIAnalysis | null>(null);

const [loading, setLoading] =
    useState(true);

useEffect(() => {

    loadBusinesses();

}, []);

async function loadBusinesses() {

    try {

        const result: any =
            await getBusinesses();

        if (result.success) {

            setBusinesses(result.data);

            if (result.data.length > 0) {

                const firstBusiness =
                    result.data[0];

                setSelectedBusiness(
                    String(firstBusiness.id)
                );

                await loadAIAnalysis(
    firstBusiness.id
);

            }

        }

    } catch (error) {

        console.error(error);

    } finally {

        setLoading(false);

    }

}

async function loadAIAnalysis(
    businessId: number
) {

    try {

        setLoading(true);

        const result: any =
            await getAIAnalysis(
                businessId
            );

        if (result.success) {

            setAnalysis(
                result.data
            );

        }

    } catch (error) {

        console.error(error);

        alert(
            "Unable to load AI analysis."
        );

    } finally {

        setLoading(false);

    }

}

    return (

        <div className="ai-page">

            <h1>

                🤖 AI Business Insights

            </h1>

            <select
    value={selectedBusiness}
    onChange={async (e) => {

        setSelectedBusiness(
            e.target.value
        );

        await loadAIAnalysis(
            Number(e.target.value)
        );

    }}
>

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

{loading ? (

    <h2>

        Loading AI Insights...

    </h2>

) : analysis ? (

    <div className="insights-grid">

        <AIInsightCard
            title="Business Score"
            description={String(
                analysis.score
            )}
        />

        <AIInsightCard
            title="Risk Level"
            description={
                analysis.risk_level
            }
        />

        {analysis.recommendation.map(
            (
                item,
                index
            ) => (

                <AIInsightCard
                    key={index}
                    title={`Recommendation ${index + 1}`}
                    description={item}
                />

            )
        )}

    </div>

) : (

    <h2>

        No AI Analysis Found.

    </h2>

)}

        </div>

    );

}

export default AIInsights;