export function DifficultySwapEmoji({value,onChange}){
    const isHard = value === '難しい'
    return (
        <label className="swap swap-rotate text-9xl">
            <input type="checkbox" checked={isHard} onChange={()=>onChange(isHard?'やさしい':'難しい')} />
            <span className="swap-on">🥶</span>
            <span className="swap-off">😎</span>
        </label>
    )
}