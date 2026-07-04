import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    getBusinesses,
    updateBusiness,
    deleteBusiness,
} from "../services/api";

import "../styles/MyBusinesses.css";

interface Business {

    id: number;

    business_name: string;

    industry: string;

    country: string;

    currency?: string;

}

function MyBusinesses() {

    const navigate = useNavigate();

    const [businesses, setBusinesses] = useState<Business[]>([]);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [editingId, setEditingId] =
        useState<number | null>(null);

    const [editName, setEditName] =
        useState("");

    const [editIndustry, setEditIndustry] =
        useState("");

    const [editCountry, setEditCountry] =
        useState("");

    const [editCurrency, setEditCurrency] =
        useState("INR");

    useEffect(() => {

        loadBusinesses();

    }, []);

    async function loadBusinesses() {

        try {

            const result: any =
                await getBusinesses();

            if (result.success) {

                setBusinesses(result.data);

            }

        } catch (error) {

            console.error(error);

            alert("Unable to load businesses.");

        } finally {

            setLoading(false);

        }

    }

    function startEdit(
        business: Business
    ) {

        setEditingId(
            business.id
        );

        setEditName(
            business.business_name
        );

        setEditIndustry(
            business.industry
        );

        setEditCountry(
            business.country
        );

        setEditCurrency(
            business.currency || "INR"
        );

    }

    async function saveBusiness() {

        if (editingId === null)
            return;

        try {

            setSaving(true);

            const result: any =
                await updateBusiness(
                    editingId,
                    {
                        business_name:
                            editName,

                        industry:
                            editIndustry,

                        country:
                            editCountry,

                        currency:
                            editCurrency,
                    }
                );

            if (result.success) {

                alert(
                    "✅ Business Updated Successfully"
                );

                setEditingId(null);

                await loadBusinesses();

            } else {

                alert(
                    result.message
                );

            }

        } catch (error) {

            console.error(error);

            alert(
                "Unable to update business."
            );

        } finally {

            setSaving(false);

        }

    }

    async function removeBusiness(
        id: number
    ) {

        const confirmDelete =
            window.confirm(
                "Delete this business?"
            );

        if (!confirmDelete)
            return;

        try {

            const result: any =
                await deleteBusiness(id);

            if (result.success) {

                alert(
                    "✅ Business Deleted"
                );

                await loadBusinesses();

            } else {

                alert(
                    result.message
                );

            }

        } catch (error) {

            console.error(error);

            alert(
                "Unable to delete business."
            );

        }

    }  
        return (

        <div className="my-business-page">

            <div className="page-header">

                <div>

                    <h1>

                        🏢 My Businesses

                    </h1>

                    <p>

                        Manage all your businesses from one place.

                    </p>

                </div>

                <button
                    className="add-business-btn"
                    onClick={() =>
                        navigate("/business-selector")
                    }
                >

                    + Add Business

                </button>

            </div>

            {loading ? (

                <h2>

                    Loading...

                </h2>

            ) : businesses.length === 0 ? (

                <h2>

                    No Businesses Found.

                </h2>

            ) : (

                <div className="business-list">

                    {businesses.map((business) => (

                        <div
                            className="business-card"
                            key={business.id}
                        >

                            <div className="business-top">

                                {editingId === business.id ? (

                                    <input
                                        value={editName}
                                        onChange={(e) =>
                                            setEditName(
                                                e.target.value
                                            )
                                        }
                                    />

                                ) : (

                                    <h2>

                                        {business.business_name}

                                    </h2>

                                )}

                                <span className="active-badge">

                                    Active

                                </span>

                            </div>

                            {editingId === business.id ? (

                                <input
                                    value={editIndustry}
                                    onChange={(e) =>
                                        setEditIndustry(
                                            e.target.value
                                        )
                                    }
                                />

                            ) : (

                                <p className="business-type">

                                    {business.industry}

                                </p>

                            )}

                            {editingId === business.id ? (

                                <input
                                    value={editCountry}
                                    onChange={(e) =>
                                        setEditCountry(
                                            e.target.value
                                        )
                                    }
                                />

                            ) : (

                                <p className="business-country">

                                    🌍 {business.country}

                                </p>

                            )}

                            <div className="business-actions"> {editingId === business.id ? (

    <>

        <button
            className="edit-btn"
            onClick={saveBusiness}
            disabled={saving}
        >

            {saving ? "Saving..." : "💾 Save"}

        </button>

        <button
            className="delete-btn"
            onClick={() =>
                setEditingId(null)
            }
        >

            ❌ Cancel

        </button>

    </>

) : (

    <>

        <button
            className="edit-btn"
            onClick={() =>
                startEdit(business)
            }
        >

            ✏ Edit

        </button>

        <button
            className="delete-btn"
            onClick={() =>
                removeBusiness(
                    business.id
                )
            }
        >

            🗑 Delete

        </button>

    </>

)}

</div>

</div>

))}

</div>

)}

</div>

);

}

export default MyBusinesses;