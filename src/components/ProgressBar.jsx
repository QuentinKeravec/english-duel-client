export function ProgressBar({ icon, label, current, target, pct }) {
    const show = `${current} / ${target}`
    return (
        <div className="w-full">
            <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                    <span className="text-xl">{icon}</span>
                    <span className="font-semibold">{label}</span>
                </div>
                <span className="text-sm opacity-70">{show}</span>
            </div>
            <div className="relative">
                <progress className="progress progress-primary w-full" value={pct} max="100"></progress>
                <div className="absolute inset-0 flex items-center justify-center text-xs font-bold pointer-events-none">
                    {pct}%
                </div>
            </div>
        </div>
    )
}
