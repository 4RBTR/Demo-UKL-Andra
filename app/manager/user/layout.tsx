import TravelTemplate from "@/Component/travelTemplate"
import MenuList from "../menuList"

export const metadata = {
    title: 'Pengguna | Eksplorasi Nusantara',
    description: 'Manajemen Data Pengguna dan Staf',
}

type PropsLayout = {
    children: React.ReactNode
}

const UserLayout = ({ children }: PropsLayout) => {
    return (
        <TravelTemplate
            title="Pengguna" // Title Halaman
            id="user" // ID harus sesuai dengan ID di menuList.tsx
            menuList={MenuList}
        >
            {children}
        </TravelTemplate>
    )
}

export default UserLayout