import { createContext, useContext, useState } from "react";

type BusinessContextType = {
    businessType: string;
    setBusinessType: (type: string) => void;
};

const BusinessContext = createContext<BusinessContextType>({
    businessType: "",
    setBusinessType: () => { },
});

export function BusinessProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const [businessType, setBusinessType] = useState("");

    return (
        <BusinessContext.Provider
            value={{ businessType, setBusinessType }}
        >
            {children}
        </BusinessContext.Provider>
    );
}

export function useBusiness() {
    return useContext(BusinessContext);
}