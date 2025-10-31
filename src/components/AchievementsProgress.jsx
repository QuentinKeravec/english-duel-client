import { useEffect, useState } from 'react'
import { api } from '../lib/api.js'
import { ProgressBar } from './ProgressBar.jsx'

export function AchievementsProgress() {
    const [bars, setBars] = useState(null)

    useEffect(() => {
        api.get('/me/achievements/progress').then(res => setBars(res.data.bars))
    }, [])

    // +Skeletons
    if (!bars) {
        return (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="card bg-base-200 shadow">
                        <div className="card-body items-center text-center p-4">
                            <div className="skeleton h-10 w-10 mb-2" />
                            <div className="skeleton h-4 w-24 mb-2" />
                            <div className="skeleton h-3 w-full" />
                        </div>
                    </div>
                ))}
            </div>
        )
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {bars.map(b => {
                const percent =
                    b.percent ??
                    Math.min(
                        100,
                        Math.round(((b.current ?? 0) / Math.max(1, b.target ?? 100)) * 100)
                    )
                const unlocked = (b.owned ?? false) || percent >= 100

                return (
                    <div
                        key={b.code}
                        className={`card shadow transition ${
                            unlocked
                                ? 'bg-base-100'
                                : 'bg-base-200 opacity-70 hover:opacity-90'
                        }`}
                    >
                        <div className="card-body items-center text-center p-4">
                            <div className="text-4xl">{b.icon ?? '🏆'}</div>
                            <div className="font-bold">{b.title ?? b.code}</div>
                            {b.description && (
                                <div className="text-sm">{b.description}</div>
                            )}

                            {!unlocked ? (
                                <div className="w-full mt-2">
                                    {/* On réutilise ton composant ProgressBar pour rester DRY */}
                                    <ProgressBar {...b} percent={percent} />
                                </div>
                            ) : (
                                <div className="badge badge-success mt-2">解放済み</div>
                            )}
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
