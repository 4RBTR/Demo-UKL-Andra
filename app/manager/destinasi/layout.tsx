import TravelTemplate from "@/Component/travelTemplate"
import MenuList from "../menuList"

export const metadata = {
    title: 'Destinasi | Eksplorasi Nusantara',
    description: 'Manajemen Destinasi Perjalanan',
}

type PropsLayout = {
    children: React.ReactNode
}

const DestinasiLayout = ({ children }: PropsLayout) => {
    return (
        <TravelTemplate
            title="Destinasi" // Title Halaman
            id="destinasi" // ID harus sesuai dengan ID di menuList.tsx
            menuList={MenuList}
        >
            {children}
        </TravelTemplate>
    )
}

export default DestinasiLayout