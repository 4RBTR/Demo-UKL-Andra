import TravelTemplate from "@/Component/travelTemplate";
import MenuList from "../menuList";

export const metadata = {
    title: "Sejarah | Eksplorasi Nusantara",
    description: "Halaman sejarah dan perjalanan Eksplorasi Nusantara",
};

type PropsLayout = {
    children: React.ReactNode;
};

const SejarahLayout = ({ children }: PropsLayout) => {
    return (
        <TravelTemplate
            title="Sejarah"
            id="sejarah" // ID harus sesuai dengan menuList.tsx
            menuList={MenuList}
        >
            {children}
        </TravelTemplate>
    );
};

export default SejarahLayout;
