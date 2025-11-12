import React from "react";
import TravelTemplate from "@/Component/travelTemplate";
import MenuList from "../menuList";

export const metadata = {
    title: "Profil | Eksplorasi Nusantara",
    description: "Halaman profil admin Eksplorasi Nusantara",
};

type PropsLayout = {
    children: React.ReactNode;
};

export default function ProfileLayout({ children }: PropsLayout) {
    return (
        <TravelTemplate
            title="Profil"
            id="profile" // ID harus sesuai dengan menuList.tsx
            menuList={MenuList}
        >
            {children}
        </TravelTemplate>
    );
}
