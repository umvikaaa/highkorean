export default function Home() {
    return (
        <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center">
            {/* 배경 데코레이션 */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -top-32 -left-32 h-64 w-64 rounded-full bg-sky-200/60 blur-3xl" />
                <div className="absolute -bottom-40 -right-20 h-72 w-72 rounded-full bg-indigo-200/70 blur-3xl" />
            </div>

            {/* 중앙 카드 */}
            <div className="relative z-10 w-full max-w-xl rounded-3xl border border-white/80 bg-white/80 px-8 py-10 shadow-xl backdrop-blur-xl">
                <div className="mb-8 flex flex-col items-center gap-2">
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-400">
                        HIGHKOREAN
                    </span>
                    <h1 className="text-center text-2xl font-semibold tracking-tight text-slate-900">
                        Выберите роль
                    </h1>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <a
                        href="/teacher/spaces"
                        className="group flex h-28 flex-col items-center justify-center rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50 to-blue-100/60 text-sky-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                    >
                        <span className="text-xs uppercase tracking-wide text-sky-500 group-hover:text-sky-600">
                            Для преподавателя
                        </span>
                        <span className="mt-1 text-lg font-semibold">
                            Я учитель
                        </span>
                    </a>

                    <a
                        href="/student/spaces"
                        className="group flex h-28 flex-col items-center justify-center rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-purple-100/60 text-violet-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                    >
                        <span className="text-xs uppercase tracking-wide text-violet-500 group-hover:text-violet-600">
                            Для студента
                        </span>
                        <span className="mt-1 text-lg font-semibold">
                            Я студент
                        </span>
                    </a>
                </div>
            </div>
        </div>
    );
}
