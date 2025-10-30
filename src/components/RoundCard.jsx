import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

export function RoundCard({ jp, options, disabled, onPick, onAfterFeedback }) {
    const [selected, setSelected] = useState(null)
    const [result, setResult] = useState(null)
    const [correctIdx, setCorrectIdx] = useState(null)
    const [scoreDelta, setScoreDelta] = useState(null)

    const handlePick = async (i) => {
        if (selected !== null || disabled) return
        setSelected(i)
        const res = await onPick(i)
        setResult(!!res?.correct)
        setCorrectIdx(res?.correctIdx)
        setScoreDelta(res?.score_delta ?? 0)

        setTimeout(() => {
            setSelected(null)
            setResult(null)
            setCorrectIdx(null)
            setScoreDelta(null)
            onAfterFeedback?.()
        }, 900)
    }

    return (
        <div className="card bg-base-100 shadow-xl">
            <div className="card-body items-center">
                <div className="text-4xl md:text-6xl font-bold">{jp}</div>
                <div className="divider w-full">意味を選択してください</div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
                    {options.map((opt, i) => {
                        const isSelected = i === selected
                        const isCorrectBtn = result === false && i === correctIdx

                        let color = ''
                        if (result !== null) {
                            if (result === true) {
                                color = isSelected ? 'btn-success' : 'btn-disabled'
                            } else {
                                color = isSelected ? 'btn-error' : (isCorrectBtn ? 'btn-success' : 'btn-disabled')
                            }
                        }

                        let isDisabled = false
                        if (disabled) {
                            isDisabled = !isSelected
                        } else if (selected !== null) {
                            isDisabled = !(isSelected || isCorrectBtn)
                        }

                        return (
                            <div key={i} className="relative">
                                <button
                                    className={`btn btn-lg w-full transition-all ${color}`}
                                    disabled={isDisabled}
                                    onClick={() => handlePick(i)}
                                >
                                    {opt}
                                </button>

                                <AnimatePresence>
                                    {isSelected && scoreDelta !== null && (
                                        <motion.div
                                            key="score"
                                            initial={{ opacity: 0, y: 20, scale: 0.8 }}
                                            animate={{ opacity: 1, y: -30, scale: 1 }}
                                            exit={{ opacity: 0, y: -60, scale: 1.1 }}
                                            transition={{ duration: 0.6, ease: 'easeOut' }}
                                            className={`absolute left-1/2 -translate-x-1/2 text-2xl font-bold ${
                                                scoreDelta >= 0 ? 'text-green-500' : 'text-red-500'
                                            }`}
                                        >
                                            {scoreDelta >= 0 ? `+${scoreDelta}` : scoreDelta}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
