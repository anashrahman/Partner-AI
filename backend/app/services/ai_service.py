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

        budget = int(business.get("budget", 0))
        business_type = business.get("business_type", "")

        score = 50
        suggestions = []

        if budget >= 1000000:
            score += 25
            suggestions.append(
                "Strong starting budget. Focus on scaling."
            )
        else:
            suggestions.append(
                "Increase capital if possible."
            )

        if business_type == "Company":
            score += 10

        elif business_type == "Hospital":
            score += 15

        elif business_type == "Restaurant":
            score += 8

        score = min(score, 100)

        return {
            "business_score": score,
            "suggestions": suggestions,
            "status": "Analysis Complete",
        }

    # ==========================
    # AI Chat
    # ==========================

    def chat(self, message: str):

        response = self.client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content": """
You are Partner AI.

You are an expert in:

Business
Finance
Marketing
Sales
Operations
Startup
HR
Content Creation

Always answer professionally.
Always give practical business advice.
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