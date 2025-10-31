import { createContext, useContext, useMemo, useState, useCallback } from 'react'

const ToastCtx = createContext(null)

export function ToastProvider({ children }) {
    const [items, setItems] = useState([]) // {id, icon, title, desc, tone}

    const toast = useCallback(({ icon='🏆', title, desc, tone='success', ttl=3000 }) => {
        const id = crypto.randomUUID()
        setItems(list => [...list, { id, icon, title, desc, tone }])
        setTimeout(() => setItems(list => list.filter(t => t.id !== id)), ttl)
    }, [])

    const api = useMemo(() => ({ toast }), [toast])

    return (
        <ToastCtx.Provider value={api}>
            {children}
            {/* Container DaisyUI (en bas à droite) */}
            <div className="toast toast-end z-50">
                {items.map(t => (
                    <div key={t.id} className={`alert ${t.tone === 'success' ? 'alert-success' : 'alert-info'}`}>
                        <span className="text-2xl">{t.icon}</span>
                        <div>
                            <div className="font-bold">{t.title}</div>
                            {t.desc && <div className="text-sm opacity-80">{t.desc}</div>}
                        </div>
                    </div>
                ))}
            </div>
        </ToastCtx.Provider>
    )
}

export function useToast() {
    const ctx = useContext(ToastCtx)
    if (!ctx) throw new Error('useToast must be used inside <ToastProvider>')
    return ctx
}
