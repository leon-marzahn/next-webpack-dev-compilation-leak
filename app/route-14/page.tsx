import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route14() {
  return (
    <>
      <h1>{title("/route-14")}</h1>
      <Counter start={14} />
      <Table seed={14} />
    </>
  );
}
