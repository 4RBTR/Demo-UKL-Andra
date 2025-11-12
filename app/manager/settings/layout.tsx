import TravelTemplate from "@/Component/travelTemplate";
import MenuList from "../menuList";

export const metadata = {
    title: "Pengaturan | Eksplorasi Nusantara",
    description: "Halaman pengaturan sistem Eksplorasi Nusantara",
};

type PropsLayout = {
    children: React.ReactNode;
};

const SettingsLayout = ({ children }: PropsLayout) => {
    return (
        <TravelTemplate
            title="Pengaturan"
            id="settings" // pastikan ID ini sama dengan yang ada di menuList.tsx
            menuList={MenuList}
        >
            {children}
        </TravelTemplate>
    );
};

export default SettingsLayout;
