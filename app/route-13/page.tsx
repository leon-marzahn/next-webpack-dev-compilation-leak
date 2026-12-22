import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route13() {
  return (
    <>
      <h1>{title("/route-13")}</h1>
      <Counter start={13} />
      <Table seed={13} />
    </>
  );
}
