
import { Outlet } from 'react-router-dom'
import Header from '../components/layout/Header'
import AppSidebar from '../components/layout/AppSidebar'
import BottomNavigation from '../components/layout/BottomNavigation'

export default function MainLayout() {
    return (
        <div className="min-h-screen bg-[#f5f7f6]">
            <Header />

            <div className="flex">
                <AppSidebar />

                <main className="flex-1 min-w-0 p-4 md:p-8 pb-24 md:pb-8">
                    <div className="max-w-6xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>

            <BottomNavigation />
        </div>
    )
}
