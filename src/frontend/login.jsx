import React from 'react';

export default function Login() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 px-4 py-10 flex items-center justify-center">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
                <div className="mb-8 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-500/20 text-2xl font-semibold text-indigo-200">
                        P
                    </div>
                    <h1 className="text-3xl font-semibold text-white">Bienvenido</h1>
                    <p className="mt-2 text-sm text-slate-300">Inicia sesión para continuar</p>
                </div>

                <form className="space-y-4">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-200">Usuario</label>
                        <input
                            type="text"
                            placeholder="Ingresa tu usuario"
                            className="w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none ring-0 placeholder:text-slate-400 focus:border-indigo-400"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-200">Contraseña</label>
                        <input
                            type="password"
                            placeholder="Ingresa tu contraseña"
                            className="w-full rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-white outline-none placeholder:text-slate-400 focus:border-indigo-400"
                        />
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center text-slate-300">
                            <input type="checkbox" className="mr-2 rounded border-white/20 bg-slate-800" />
                            Recordarme
                        </label>
                        <a href="#" className="text-indigo-300 hover:text-indigo-200">
                            ¿Olvidaste tu contraseña?
                        </a>
                    </div>

                    <button
                        type="button"
                        className="w-full rounded-xl bg-indigo-500 px-4 py-3 font-semibold text-white transition hover:bg-indigo-400"
                    >
                        Confirmar
                    </button>
                </form>
            </div>
        </div>
    );
}
