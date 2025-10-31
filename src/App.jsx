import { useEffect, useState } from 'react'
import { api, setToken, getToken } from './lib/api.js'
import { LoginPage } from './pages/LoginPage'
import { SoloPage } from './pages/SoloPage'
import { StatsPage } from './pages/StatsPage'
import { ToastProvider} from "./components/ToastProvider";

export default function App(){
    const [authed, setAuthed] = useState(!!getToken())
    const [view, setView] = useState('solo')

    useEffect(()=>{
        const t = getToken()
        if(!t) return
        api.get('/me').catch(()=>{
            setToken(null)
            setAuthed(false)
        })
    },[])

    if (!authed) {
        return (
            <div className="min-h-full bg-base-200">
                <div className="navbar bg-base-100 shadow">
                    <div className="flex-1">
                        <span className="btn btn-ghost text-xl">English Duel</span>
                    </div>
                </div>
                <div className="container mx-auto p-4">
                    <LoginPage onLogin={()=>setAuthed(true)} />
                </div>
            </div>
        )
    }

    return (
        <ToastProvider>
            <div className="min-h-full bg-base-200">
                <div className="navbar bg-base-100 shadow">
                    <div className="flex-1">
                        <span className="btn btn-ghost text-xl">English Duel</span>
                    </div>
                    <div className="flex-none gap-2 pr-2">
                        <div className="join">
                            <button
                                className={`btn join-item ${view==='solo'?'btn-primary':'btn-ghost'}`}
                                onClick={()=>setView('solo')}
                            >
                                ソロモード
                            </button>
                            <button
                                className={`btn join-item ${view==='stats'?'btn-primary':'btn-ghost'}`}
                                onClick={()=>setView('stats')}
                            >
                                統計
                            </button>
                        </div>
                    </div>
                </div>

                <div className="container mx-auto p-4">
                    {view === 'solo' ? <SoloPage /> : <StatsPage />}
                </div>
            </div>
        </ToastProvider>
    )
}
