const API_URL = "http://127.0.0.1:8000";

// ===================================
// Generic API Response
// ===================================

export interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
}

// ===================================
// Dashboard Types
// ===================================

export interface Overview {
    total_businesses: number;
    total_revenue: number;
    total_expense: number;
    net_profit: number;
    profit_margin: number;
    ai_score: number;
    risk_level: string;
}

export interface RevenueTrend {
    month: string;
    revenue: number;
}

export interface ExpenseTrend {
    month: string;
    expense: number;
}

export interface ProfitTrend {
    month: string;
    profit: number;
}

export interface BusinessPerformance {
    business: string;
    profit: number;
} 
export interface AIInsights {
    insights: string[];
}

// ===================================
// Common Headers
// ===================================

function authHeaders(): HeadersInit {

    return {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
    };

}

// ===================================
// Generic Request
// ===================================

async function apiRequest<T>(
    url: string,
    options: RequestInit = {}
): Promise<T> {

    const response = await fetch(url, options);

    if (!response.ok) {
        throw new Error(`API Error : ${response.status}`);
    }

    return response.json();

} 
// ===================================
// Business APIs
// ===================================
export interface BusinessResponse {
    id: number;
    business_name: string;
    industry: string;
    country: string;
    currency: string;
    owner_id: number;
}
export async function createBusiness(
    data: unknown
): Promise<ApiResponse<BusinessResponse>> {

    return apiRequest<ApiResponse<BusinessResponse>>(
        `${API_URL}/api/business/create`,
        {
            method: "POST",
            headers: authHeaders(),
            body: JSON.stringify(data),
        }
    );

}

export async function getBusinesses(): Promise<ApiResponse<unknown>> {

    return apiRequest<ApiResponse<unknown>>(
        `${API_URL}/api/business/my-businesses`,
        {
            headers: authHeaders(),
        }
    );

}

// ===================================
// Authentication APIs
// ===================================

export async function registerUser(
    data: unknown
): Promise<ApiResponse<unknown>> {

    return apiRequest<ApiResponse<unknown>>(
        `${API_URL}/api/auth/register`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        }
    );

}

export async function loginUser(
    data: unknown
): Promise<ApiResponse<unknown>> {

    return apiRequest<ApiResponse<unknown>>(
        `${API_URL}/api/auth/login`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        }
    );

}

// ===================================
// Finance APIs
// ===================================

export async function updateFinance(
    businessId: number,
    data: {
        month: string;
        year: number;
        revenue: number;
        expense: number;
    }
): Promise<ApiResponse<any>> {

    return apiRequest<ApiResponse<any>>(
        `${API_URL}/api/finance/${businessId}`,
        {
            method: "POST",
            headers: authHeaders(),
            body: JSON.stringify(data),
        }
    );

}



// ===================================
// AI Analysis API
// ===================================

export async function analyzeBusiness(
    id: number
): Promise<ApiResponse<unknown>> {

    return apiRequest<ApiResponse<unknown>>(
        `${API_URL}/api/ai/analyze/${id}`,
        {
            headers: authHeaders(),
        }
    );

}

export interface AIHistory {

    month: string;

    year: number;

    revenue: number;

    expense: number;

    profit: number;

}

export interface AIAnalysis {

    business_name: string;

    industry: string;

    country: string;

    currency: string;

    revenue: number;

    expense: number;

    profit: number;

    profit_margin: number;

    score: number;

    risk_level: string;

    recommendation: string[];

    history: AIHistory[];

}
export async function getAIAnalysis(
    businessId: number
): Promise<AIAnalysis> {

    return apiRequest<AIAnalysis>(
        `${API_URL}/api/ai/analyze/${businessId}`,
        {
            headers: authHeaders(),
        }
    );

}

// ===================================
// AI Chat API
// ===================================

export async function sendMessage(
    message: string,
    businessId: number
): Promise<{ reply: string }> {

    return apiRequest<{ reply: string }>(
        `${API_URL}/api/chat/`,
        {
            method: "POST",
            headers: authHeaders(),
            body: JSON.stringify({
                message,
                business_id: businessId,
            }),
        }
    );

}
// ===================================
// Dashboard APIs
// ===================================

export async function getDashboardOverview(): Promise<ApiResponse<Overview>> {

    return apiRequest<ApiResponse<Overview>>(
        `${API_URL}/api/dashboard/overview`,
        {
            headers: authHeaders(),
        }
    );

}

// ===================================
// Update Finance Record
// ===================================

export async function updateFinanceRecord(
    financeId: number,
    data: {
        month: string;
        year: number;
        revenue: number;
        expense: number;
    }
): Promise<ApiResponse<any>> {

    return apiRequest<ApiResponse<any>>(
        `${API_URL}/api/finance/${financeId}`,
        {
            method: "PUT",
            headers: authHeaders(),
            body: JSON.stringify(data),
        }
    );

}


// ===================================
// Delete Finance Record
// ===================================

export async function deleteFinanceRecord(
    financeId: number
): Promise<ApiResponse<any>> {

    return apiRequest<ApiResponse<any>>(
        `${API_URL}/api/finance/${financeId}`,
        {
            method: "DELETE",
            headers: authHeaders(),
        }
    );

}

export async function getRevenueTrend(): Promise<ApiResponse<RevenueTrend[]>> {

    return apiRequest<ApiResponse<RevenueTrend[]>>(
        `${API_URL}/api/dashboard/revenue-trend`,
        {
            headers: authHeaders(),
        }
    );

}

export async function getExpenseTrend(): Promise<ApiResponse<ExpenseTrend[]>> {

    return apiRequest<ApiResponse<ExpenseTrend[]>>(
        `${API_URL}/api/dashboard/expense-trend`,
        {
            headers: authHeaders(),
        }
    );

}

export async function getProfitTrend(): Promise<ApiResponse<ProfitTrend[]>> {

    return apiRequest<ApiResponse<ProfitTrend[]>>(
        `${API_URL}/api/dashboard/profit-trend`,
        {
            headers: authHeaders(),
        }
    );

}

export async function getBusinessPerformance(): Promise<ApiResponse<BusinessPerformance[]>> {

    return apiRequest<ApiResponse<BusinessPerformance[]>>(
        `${API_URL}/api/dashboard/business-performance`,
        {
            headers: authHeaders(),
        }
    );

}

export async function getAIInsights(): Promise<ApiResponse<AIInsights>> {

    return apiRequest<ApiResponse<AIInsights>>(
        `${API_URL}/api/dashboard/insights`,
        {
            headers: authHeaders(),
        }
    );

}  
// ===================================
// Update Business
// ===================================

export async function updateBusiness(
    id: number,
    data: unknown
): Promise<ApiResponse<unknown>> {

    return apiRequest<ApiResponse<unknown>>(
        `${API_URL}/api/business/${id}`,
        {
            method: "PUT",
            headers: authHeaders(),
            body: JSON.stringify(data),
        }
    );

}

// ===================================
// Delete Business
// ===================================

export async function deleteBusiness(
    id: number
): Promise<ApiResponse<unknown>> {

    return apiRequest<ApiResponse<unknown>>(
        `${API_URL}/api/business/${id}`,
        {
            method: "DELETE",
            headers: authHeaders(),
        }
    );

} 

// ===================================
// Business Data APIs
// ===================================

export interface BusinessDataPayload {
    revenue: number;
    expenses: number;
    sales: number;
    customers: number;
    employees: number;
    products: number;
}

export async function saveBusinessData(
    businessId: number,
    data: BusinessDataPayload
): Promise<ApiResponse<unknown>> {

    return apiRequest<ApiResponse<unknown>>(
        `${API_URL}/api/business/${businessId}/data`,
        {
            method: "POST",
            headers: authHeaders(),
            body: JSON.stringify(data),
        }
    );

}