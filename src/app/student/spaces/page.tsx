const mockStudentSpaces = [
  {
    id: "1",
    name: "A1 Корейский для русскоязычных",
    todayHomeworkTitle: "Карточки: еда и напитки",
  },
];

export default function StudentSpacesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Мои классы (студент)
        </h1>
        <p className="text-sm text-slate-600">
          Выберите класс, чтобы посмотреть домашние задания и начать практику.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {mockStudentSpaces.map((space) => (
          <a
            key={space.id}
            href={`/student/spaces/${space.id}`}
            className="rounded-lg border bg-white p-4 shadow-sm hover:shadow-md transition"
          >
            <h2 className="font-semibold mb-1">{space.name}</h2>
            <p className="text-xs text-slate-600 mb-1">Сегодняшнее задание:</p>
            <p className="text-sm text-slate-800">
              {space.todayHomeworkTitle}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}


