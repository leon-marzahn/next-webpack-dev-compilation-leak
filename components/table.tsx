import { rows, total } from "../lib/format";

export function Table({ seed }: { seed: number }) {
  const data = rows(seed);
  return (
    <table>
      <tbody>
        {data.map((row) => (
          <tr key={row.id}>
            <td>{row.id}</td>
            <td>{row.value}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td>Total</td>
          <td>{total(data)}</td>
        </tr>
      </tfoot>
    </table>
  );
}
