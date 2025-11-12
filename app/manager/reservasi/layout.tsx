import TravelTemplate from "@/Component/travelTemplate"
import MenuList from "../menuList"

export const metadata = {
    title: 'Reservasi | Eksplorasi Nusantara',
    description: 'Manajemen Pesanan dan Pemesanan Perjalanan',
}

type PropsLayout = {
    children: React.ReactNode
}

const ReservasiLayout = ({ children }: PropsLayout) => {
    return (
        <TravelTemplate
            title="Reservasi" // Title Halaman
            id="reservasi" // ID harus sesuai dengan ID di menuList.tsx
            menuList={MenuList}
        >
            {children}
        </TravelTemplate>
    )
}

export default ReservasiLayout