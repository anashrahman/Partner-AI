import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBusiness } from "../context/BusinessContext";
import { createBusiness } from "../services/api";

import "../styles/BusinessSetupWizard.css";

interface BusinessForm {

    businessName: string;

    country: string;

    currency: string;

    ownerName: string;

    ownerEmail: string;

    ownerPhone: string;

    description: string;

}

const countries = [

    "India",

    "United States",

    "United Kingdom",

    "Canada",

    "Australia",

    "Germany",

    "Japan",

    "Singapore",

];

const currencies = [

    "INR",

    "USD",

    "EUR",

    "GBP",

    "JPY",

    "AUD",

    "SGD",

];

function BusinessSetupWizard() {

    const navigate = useNavigate();

    const { businessType } = useBusiness();

const selectedBusinessType =
    businessType || localStorage.getItem("businessType") || "";

    const [step, setStep] = useState(1);

    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState<BusinessForm>({

        businessName: "",

        country: "India",

        currency: "INR",

        ownerName: "",

        ownerEmail: "",

        ownerPhone: "",

        description: "",

    });

    function updateField(

        key: keyof BusinessForm,

        value: string

    ) {

        setForm((prev) => ({

            ...prev,

            [key]: value,

        }));

    }

    function nextStep() {

        if (step < 3) {

            setStep(step + 1);

        }

    }

    function previousStep() {

        if (step > 1) {

            setStep(step - 1);

        }

    } 
        async function handleCreateBusiness() {

        if (

            !form.businessName ||

            !selectedBusinessType ||

            !form.country ||

            !form.currency

        ) {

            alert("Please fill all required fields.");

            return;

        }

        try {

            setLoading(true);

            const result = await createBusiness({

                business_name: form.businessName,

                industry: selectedBusinessType,

                country: form.country,

                currency: form.currency,

                owner_name: form.ownerName,

                owner_email: form.ownerEmail,

                owner_phone: form.ownerPhone,

                description: form.description,

            });

            if (result.success) {

        const businessData = result.data as { id: number };

localStorage.setItem(
    "businessId",
    businessData.id.toString()
);

    alert("✅ Business Created Successfully!");

    navigate("/dashboard");

}
            

                else {

                alert(

                    result.message ||

                    "Unable to create business."

                );

            }

        } catch (error) {

            console.error(error);

            alert("❌ Backend connection failed.");

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="wizard-container">

            <div className="wizard-header">

                <h1>

                    🤖 Partner AI Setup

                </h1>

                <p>

                    Configure your business in a few simple steps.

                </p>

            </div>

            <div className="progress-container">

                <div

                    className="progress-fill"

                    style={{

                        width: `${(step / 3) * 100}%`,

                    }}

                />

            </div>

            <p className="step-text">

                Step {step} of 3

            </p>

                        {/* ==========================
                STEP 1
            =========================== */}

            {step === 1 && (

                <div className="wizard-card">

                    <h2>

                        Business Information

                    </h2>

                    <div className="form-group">

                        <label>

                            Business Name

                        </label>

                        <input
                            type="text"
                            placeholder="Enter Business Name"
                            value={form.businessName}
                            onChange={(e) =>
                                updateField(
                                    "businessName",
                                    e.target.value
                                )
                            }
                        />

                    </div>

                    <div className="form-row">

                        <div className="form-group">

                            <label>

                                Business Type

                            </label>

                            <input
                                type="text"
                                value={selectedBusinessType}
                                readOnly
                            />

                        </div>

                        <div className="form-group">

                            <label>

                                Country

                            </label>

                            <select
                                value={form.country}
                                onChange={(e) =>
                                    updateField(
                                        "country",
                                        e.target.value
                                    )
                                }
                            >

                                {countries.map((country) => (

                                    <option
                                        key={country}
                                        value={country}
                                    >

                                        {country}

                                    </option>

                                ))}

                            </select>

                        </div>

                    </div>

                    <div className="form-group">

                        <label>

                            Currency

                        </label>

                        <select
                            value={form.currency}
                            onChange={(e) =>
                                updateField(
                                    "currency",
                                    e.target.value
                                )
                            }
                        >

                            {currencies.map((currency) => (

                                <option
                                    key={currency}
                                    value={currency}
                                >

                                    {currency}

                                </option>

                            ))}

                        </select>

                    </div>

                    <div className="wizard-buttons">

                        <button
                            className="next-btn"
                            onClick={nextStep}
                        >

                            Next →

                        </button>

                    </div>

                </div>

            )}

            {/* ==========================
                STEP 2
            =========================== */}

            {step === 2 && (

                <div className="wizard-card">

                    <h2>

                        Owner Information

                    </h2>

                                        <div className="form-group">

                        <label>

                            Owner Name

                        </label>

                        <input
                            type="text"
                            placeholder="Enter Owner Name"
                            value={form.ownerName}
                            onChange={(e) =>
                                updateField(
                                    "ownerName",
                                    e.target.value
                                )
                            }
                        />

                    </div>

                    <div className="form-row">

                        <div className="form-group">

                            <label>

                                Email Address

                            </label>

                            <input
                                type="email"
                                placeholder="example@email.com"
                                value={form.ownerEmail}
                                onChange={(e) =>
                                    updateField(
                                        "ownerEmail",
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                        <div className="form-group">

                            <label>

                                Phone Number

                            </label>

                            <input
                                type="tel"
                                placeholder="+91 XXXXX XXXXX"
                                value={form.ownerPhone}
                                onChange={(e) =>
                                    updateField(
                                        "ownerPhone",
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                    </div>

                    <div className="form-group">

                        <label>

                            Business Description

                        </label>

                        <textarea
                            rows={5}
                            placeholder="Tell us about your business..."
                            value={form.description}
                            onChange={(e) =>
                                updateField(
                                    "description",
                                    e.target.value
                                )
                            }
                        />

                    </div>

                    <div className="wizard-buttons">

                        <button
                            className="back-btn"
                            onClick={previousStep}
                        >

                            ← Back

                        </button>

                        <button
                            className="next-btn"
                            onClick={nextStep}
                        >

                            Next →

                        </button>

                    </div>

                </div>

            )}

            {/* ==========================
                STEP 3
            =========================== */}

            {step === 3 && (

                <div className="wizard-card">

                    <h2>

                        Review Business

                    </h2> 

                                        <div className="review-grid">

                        <div className="review-item">

                            <span>Business Name</span>

                            <strong>

                                {form.businessName || "-"}

                            </strong>

                        </div>

                        <div className="review-item">

                            <span>Business Type</span>

                            <strong>

                                {localStorage.getItem("businessType") || businessType || "-"}

                            </strong>

                        </div>

                        <div className="review-item">

                            <span>Country</span>

                            <strong>

                                {form.country || "-"}

                            </strong>

                        </div>

                        <div className="review-item">

                            <span>Currency</span>

                            <strong>

                                {form.currency || "-"}

                            </strong>

                        </div>

                        <div className="review-item">

                            <span>Owner Name</span>

                            <strong>

                                {form.ownerName || "-"}

                            </strong>

                        </div>

                        <div className="review-item">

                            <span>Email</span>

                            <strong>

                                {form.ownerEmail || "-"}

                            </strong>

                        </div>

                        <div className="review-item">

                            <span>Phone</span>

                            <strong>

                                {form.ownerPhone || "-"}

                            </strong>

                        </div>

                        <div className="review-item full-width">

                            <span>Description</span>

                            <strong>

                                {form.description || "No description"}

                            </strong>

                        </div>

                    </div>

                    <div className="wizard-buttons">

                        <button
                            className="back-btn"
                            onClick={previousStep}
                        >

                            ← Back

                        </button>

                        <button
                            className="create-btn"
                            onClick={handleCreateBusiness}
                            disabled={loading}
                        >

                            {loading
                                ? "Creating..."
                                : "🚀 Create AI Dashboard"}

                        </button>

                    </div>

                </div>

            )} 
                    </div>

    );

}

export default BusinessSetupWizard;