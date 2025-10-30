import { ProfileCard } from '../components/ProfileCard'
import { AchievementsGrid } from '../components/AchievementsGrid'

export function StatsPage() {
    return (
        <div className="max-w-4xl mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4 text-center">プロフィール</h1>
            <ProfileCard />

            <h2 className="text-2xl font-bold mt-8 mb-2 text-center">実績</h2>
            <AchievementsGrid />
        </div>
    )
}
