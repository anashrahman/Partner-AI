from openai import OpenAI

from app.core.config import settings


class AIService:

    def __init__(self):

        self.client = OpenAI(
            api_key=settings.GROQ_API_KEY,
            base_url="https://api.groq.com/openai/v1",
        )

    # ==========================
    # Business Analysis
    # ==========================

    def analyze_business(self, business: dict):

        revenue = float(business.get("revenue", 0))
        expense = float(business.get("expense", 0))
        profit = float(business.get("profit", 0))

        industry = business.get("industry", "")
        business_name = business.get("business_name", "")
        country = business.get("country", "")
        currency = business.get("currency", "")

        history = business.get("history", [])

        score = 50
        suggestions = []

        if profit > 0:
            score += 20
            suggestions.append(
                "Your business is currently profitable."
            )
        else:
            suggestions.append(
                "Your business is running at a loss. Reduce expenses and improve revenue."
            )

        if revenue > expense:
            score += 15

        profit_margin = (
            (profit / revenue) * 100
            if revenue > 0
            else 0
        )

        if profit_margin >= 30:
            score += 15
            suggestions.append(
                "Excellent profit margin."
            )
        elif profit_margin >= 15:
            score += 10
            suggestions.append(
                "Healthy profit margin."
            )
        else:
            suggestions.append(
                "Profit margin needs improvement."
            )

        if industry.lower() == "software":
            score += 10
            suggestions.append(
                "Software industry has strong growth potential."
            )

        score = min(score, 100)

        if score >= 80:
            risk_level = "Low"
        elif score >= 60:
            risk_level = "Medium"
        else:
            risk_level = "High"

        return {
            "business_name": business_name,
            "industry": industry,
            "country": country,
            "currency": currency,
            "revenue": revenue,
            "expense": expense,
            "profit": profit,
            "profit_margin": round(profit_margin, 2),
            "score": score,
            "risk_level": risk_level,
            "recommendation": suggestions,
            "history": history,
        }

    # ==========================
    # Business Aware AI Chat
    # ==========================

    def chat(
        self,
        message: str,
        business: dict,
    ):

        business_context = f"""
Business Details

Business Name: {business.get("business_name")}
Industry: {business.get("industry")}
Country: {business.get("country")}
Currency: {business.get("currency")}

Latest Financial Data

Revenue: {business.get("revenue")}
Expense: {business.get("expense")}
Profit: {business.get("profit")}
"""

        response = self.client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content": f"""
You are Partner AI.

You are an expert AI Business Consultant.

Business Context:

{business_context}

Rules:

1. Answer ONLY business-related questions.
2. Always use the business information above whenever it is relevant.
3. Give practical and actionable business advice.
4. Suggest ways to improve revenue, reduce expenses, increase profit, and grow the business.
5. If the user asks anything unrelated to business, politely refuse and ask them to ask a business-related question instead.
""",
                },
                {
                    "role": "user",
                    "content": message,
                },
            ],
            temperature=0.7,
            max_tokens=700,
        )

        return response.choices[0].message.content


ai_service = AIService()