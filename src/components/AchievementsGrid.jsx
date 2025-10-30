import { useEffect, useState } from 'react'
import { api } from '../lib/api.js'

export function AchievementsGrid() {
    const [achievements, setAchievements] = useState({ all: [], owned: [] })

    useEffect(() => {
        api.get('/me/achievements').then(res => setAchievements(res.data))
    }, [])

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {achievements.all.map(a => {
                const have = achievements.owned.find(o => o.id === a.id)
                return (
                    <div
                        key={a.id}
                        className={`card shadow ${
                            have ? 'bg-base-100' : 'bg-base-200 opacity-60'
                        }`}
                    >
                        <div className="card-body items-center">
                            <div className="text-4xl">{a.icon ?? '🏆'}</div>
                            <div className="font-bold">{a.title}</div>
                            <div className="text-sm text-center">{a.description}</div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
