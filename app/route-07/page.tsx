import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route07() {
  return (
    <>
      <h1>{title("/route-07")}</h1>
      <Counter start={7} />
      <Table seed={7} />
    </>
  );
}
