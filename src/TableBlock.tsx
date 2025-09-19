type TableProps = {
  title: string;
  columns: string[];
  data: string[][];
};

export default function TableBlock({ title, columns, data }: TableProps) {
  return (
    <div className="bg-white p-4 rounded-xl shadow w-fit">
      <h3 className="font-bold mb-2">{title}</h3>
      <table className="table-auto border-collapse">
        <thead>
          <tr>
            {columns.map((col, i) => (
              <th
                key={i}
                className="px-3 py-2 text-sm font-semibold bg-pink-100 text-pink-800 border border-gray-200"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className="px-3 py-2 text-sm border border-gray-200 text-gray-700"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
