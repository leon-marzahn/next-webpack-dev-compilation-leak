import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route12() {
  return (
    <>
      <h1>{title("/route-12")}</h1>
      <Counter start={12} />
      <Table seed={12} />
    </>
  );
}
