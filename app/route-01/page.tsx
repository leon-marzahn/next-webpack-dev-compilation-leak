import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route01() {
  return (
    <>
      <h1>{title("/route-01")}</h1>
      <Counter start={1} />
      <Table seed={1} />
    </>
  );
}
