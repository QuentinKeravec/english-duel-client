import { useState } from 'react'
import { api } from '../lib/api.js'
import { DifficultySwapEmoji } from '../components/DifficultySwapEmoji'
import { RoundCard } from '../components/RoundCard'
import { useToast } from "../components/ToastProvider";

export function SoloPage(){
    const [difficulty,setDifficulty] = useState('やさしい') // 'easy' | 'hard'
    const [count,setCount] = useState(10)
    const [match,setMatch] = useState(null)
    const [cursor,setCursor] = useState(0)
    const [picking,setPicking] = useState(false)
    const [score,setScore] = useState(0)
    const [corrects,setCorrects] = useState(0)

    const current = match?.rounds?.[cursor]

    const start = async ()=>{
        setMatch(null); setCursor(0); setScore(0); setCorrects(0);
        const {data} = await api.post('/solo/start',{ rounds_count: count, difficulty })
        setMatch(data)
    }

    const { toast } = useToast()

    const pick = async (i)=>{
        if(!current) return
        setPicking(true)
        try{
            const {data} = await api.post(`/rounds/${current.id}/answer`,{ chosen_idx: i })
            setScore(data.total_score ?? (score + data.score_delta))
            setCorrects(prev => prev + (data.correct ? 1 : 0))

            if (Array.isArray(data.unlocked) && data.unlocked.length > 0) {
                data.unlocked.forEach(a => {
                    toast({
                        icon: a.icon || '🏆',
                        title: a.title || '実績を解除！',
                        desc: a.description || a.code,
                        tone: 'success',
                        ttl: 3500,
                    })
                })
            }

            // toast Level Up
            if (data.leveled_up) {
                toast({
                    icon: '🌟',
                    title: `レベルアップ！ Lv. ${data.level}`,
                    desc: `${data.progress.current} / ${data.progress.to_next} XP`,
                    tone: 'success',
                    ttl: 4000,
                })
            }

            return { correct: data.correct, correctIdx: data.correct_idx, score_delta: data.score_delta }
        } finally {
            setPicking(false)
        }
    }

    const finished = match && cursor >= match.rounds.length

    return (
        <div className="max-w-3xl mx-auto">
            {!match && (
                <div className="card bg-base-100 shadow-xl">
                    <div className="card-body">
                        <h2 className="card-title">ソロモード</h2>

                        <div className="flex items-center gap-4">
                            難易度 <DifficultySwapEmoji value={difficulty} onChange={setDifficulty} />
                        </div>

                        <label className="form-control max-w-xs mt-2">
                            <span className="label-text">出題数</span>
                            <input
                                type="range" min={5} max={50} step={5}
                                value={count} onChange={e=>setCount(parseInt(e.target.value))}
                                className="range"
                            />
                            <div className="text-right text-sm mt-1">{count} 問</div>
                        </label>

                        <div className="card-actions justify-end mt-4">
                            <button className="btn btn-primary" onClick={start}>スタート</button>
                        </div>
                    </div>
                </div>
            )}

            {match && !finished && current && (
                <div className="mt-6">
                    <div className="flex items-center justify-between mb-3">
                        <div className="badge badge-lg w-24">{cursor+1} / {match.rounds_count}</div>
                        <div className="stat place-items-end">
                            <div className="stat-value text-primary">{score}</div>
                        </div>
                    </div>

                    <RoundCard
                        jp={current.word?.jp ?? '日本語'}
                        options={current.options}
                        disabled={picking}
                        onPick={pick}
                        onAfterFeedback={() => setCursor(c => c + 1)}
                    />
                </div>
            )}

            {finished && (
                <div className="mt-8">
                    <div className="card bg-base-100 shadow-xl">
                        <div className="card-body items-center">
                            <h2 className="card-title">結果</h2>
                            <div className="stats shadow">
                                <div className="stat">
                                    <div className="stat-title">スコア</div>
                                    <div className="stat-value">{score}</div>
                                </div>
                                <div className="stat">
                                    <div className="stat-title">正解数</div>
                                    <div className="stat-value">{corrects}</div>
                                </div>
                                <div className="stat">
                                    <div className="stat-title">問題数</div>
                                    <div className="stat-value">{match?.rounds_count}</div>
                                </div>
                            </div>
                            <div className="card-actions mt-4">
                                <button className="btn" onClick={()=>setMatch(null)}>もう一度</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
