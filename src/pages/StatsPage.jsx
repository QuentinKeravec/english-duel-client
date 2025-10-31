import { ProfileCard } from '../components/ProfileCard'
import { AchievementsProgress } from "../components/AchievementsProgress";

export function StatsPage() {
    return (
        <div className="max-w-4xl mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4 text-center">プロフィール</h1>
            <ProfileCard />
            <AchievementsProgress />
        </div>
    )
}