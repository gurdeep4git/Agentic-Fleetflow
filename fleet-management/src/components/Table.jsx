const Table = ({ columns, data, keyExtractor }) => {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full border-separate border-spacing-0 text-left">
        <thead className="bg-[#0077a5] text-white">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                className="border-b border-r border-[#00698f] px-4 py-3 text-sm font-semibold last:border-r-0"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, index) => (
            <tr
              key={keyExtractor ? keyExtractor(row, index) : index}
              className="border-b border-gray-200 hover:bg-[#f0fbfc]"
            >
              {columns.map((column) => {
                const value = row[column.key];

                return (
                  <td
                    key={column.key}
                    className="border-b border-r border-gray-300 px-4 py-3 text-sm text-gray-700 last:border-r-0"
                  >
                    {column.render
                      ? column.render(value, row)
                      : String(value ?? '-')}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;