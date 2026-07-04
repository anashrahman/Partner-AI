import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBusiness } from "../context/BusinessContext";
import "../styles/BusinessSelector.css";

const businesses = [
    { icon: "🏢", name: "Company" },
    { icon: "🎥", name: "Content Creator" },
    { icon: "🏥", name: "Hospital" },
    { icon: "🏫", name: "School" },
    { icon: "🚌", name: "Transport" },
    { icon: "🏪", name: "Retail Shop" },
    { icon: "🍽", name: "Restaurant" },
    { icon: "🏭", name: "Factory" },
    { icon: "➕", name: "Other" },
];

function BusinessSelector() {

    const [selected, setSelected] = useState("");

    const navigate = useNavigate();

    const { setBusinessType } = useBusiness();

    function continueHandler() {

        if (!selected) {

            alert("Please select a business type.");

            return;

        }

        setBusinessType(selected);

        localStorage.setItem("businessType", selected);

        console.log("Business Type Saved =", selected);

        navigate("/setup");

    }

    return (

        <div className="business-selector">

            <div className="business-header">

                <h1>Select Your Business</h1>

                <p>
                    Choose your business category to continue.
                </p>

            </div>

            <div className="business-grid">

                {businesses.map((item) => (

                    <button
                        type="button"
                        key={item.name}
                        className={
                            selected === item.name
                                ? "business-card active"
                                : "business-card"
                        }
                        onClick={() => setSelected(item.name)}
                    >

                        <span className="business-icon">
                            {item.icon}
                        </span>

                        <h3>{item.name}</h3>

                    </button>

                ))}

            </div>

            {selected && (

                <div className="selected-business">

                    <strong>
                        Selected:
                    </strong>{" "}

                    {selected}

                </div>

            )}

            <div className="business-action">

                <button
                    className="continue-btn"
                    disabled={!selected}
                    onClick={continueHandler}
                >

                    Continue →

                </button>

            </div>

        </div>

    );

}

export default BusinessSelector;