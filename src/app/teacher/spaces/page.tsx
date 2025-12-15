const mockSpaces = [
  {
    id: "1",
    name: "A1 Корейский для русскоязычных",
    studentsCount: 8,
    homeworksCount: 12,
  },
  {
    id: "2",
    name: "Индивидуальный урок — Анна",
    studentsCount: 1,
    homeworksCount: 5,
  },
];

export default function TeacherSpacesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Мои классы (учитель)
          </h1>
          <p className="text-sm text-slate-600">
            Создавайте классы, приглашайте студентов и выдавайте домашние
            задания.
          </p>
        </div>
        <button className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
          Создать новый класс
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {mockSpaces.map((space) => (
          <a
            key={space.id}
            href={`/teacher/spaces/${space.id}`}
            className="rounded-lg border bg-white p-4 shadow-sm hover:shadow-md transition"
          >
            <h2 className="font-semibold mb-1">{space.name}</h2>
            <p className="text-xs text-slate-600 mb-2">
              Студентов: {space.studentsCount} · Домашних заданий:{" "}
              {space.homeworksCount}
            </p>
            <p className="text-xs text-slate-500">
              Нажмите, чтобы увидеть студентов и домашние задания.
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}


