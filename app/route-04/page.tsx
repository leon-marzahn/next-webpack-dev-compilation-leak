import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route04() {
  return (
    <>
      <h1>{title("/route-04")}</h1>
      <Counter start={4} />
      <Table seed={4} />
    </>
  );
}
