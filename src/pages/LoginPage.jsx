import { useState } from 'react'
import { api, setToken } from '../lib/api.js'

export function LoginPage({onLogin}){
    const [email,setEmail] = useState('demo@example.com')
    const [password,setPassword] = useState('password')
    const [loading,setLoading] = useState(false)
    const [err,setErr] = useState(null)

    const submit = async ()=>{
        setLoading(true); setErr(null)
        try{
            const {data} = await api.post('/auth/login',{email,password})
            setToken(data.token)
            onLogin()
        }catch(e){
            setErr(e?.response?.data?.message || 'ログインエラー')
        }finally{
            setLoading(false)
        }
    }

    return (
        <div className="max-w-md mx-auto mt-16">
            <div className="card bg-base-100 shadow-xl">
                <div className="card-body">
                    <h2 className="card-title">ログイン</h2>
                    <label className="form-control">
                        <span className="label-text">メール</span>
                        <input className="input input-bordered" value={email} onChange={e=>setEmail(e.target.value)}/>
                    </label>
                    <label className="form-control">
                        <span className="label-text">パスワード</span>
                        <input type="password" className="input input-bordered" value={password} onChange={e=>setPassword(e.target.value)}/>
                    </label>
                    {err && <div className="alert alert-error mt-2">{err}</div>}
                    <div className="card-actions justify-end">
                        <button className={`btn btn-primary ${loading?'loading':''}`} onClick={submit}>ログイン</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
