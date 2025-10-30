import { useEffect, useState } from 'react'
import { api } from '../lib/api.js'

export function ProfileCard() {
    const [profile, setProfile] = useState(null)

    useEffect(() => {
        api.get('/me/profile').then(res => setProfile(res.data))
    }, [])

    if (!profile) return <div className="loading loading-lg" />

    const p = profile.progress

    return (
        <div className="card bg-base-100 shadow">
            <div className="card-body">
                <div className="flex items-center justify-between">
                    <div className="text-xl font-bold">Lv. {p.level}</div>
                    <div>{profile.xp} XP</div>
                </div>

                <progress
                    className="progress progress-primary w-full"
                    value={Math.round(p.ratio * 100)}
                    max="100"
                ></progress>

                <div className="text-sm text-right">
                    {p.current} / {p.to_next} XP
                </div>
            </div>
        </div>
    )
}
