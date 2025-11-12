import TravelTemplate from "@/Component/travelTemplate";
import MenuList from "../menuList";

export const metadata = {
    title: "Tentang | Eksplorasi Nusantara",
    description: "Halaman tentang Eksplorasi Nusantara",
};

type PropsLayout = {
    children: React.ReactNode;
};

const AboutLayout = ({ children }: PropsLayout) => {
    return (
        <TravelTemplate
            title="Tentang"
            id="about" // ID harus sama dengan yang ada di menuList.tsx
            menuList={MenuList}
        >
            {children}
        </TravelTemplate>
    );
};

export default AboutLayout;
