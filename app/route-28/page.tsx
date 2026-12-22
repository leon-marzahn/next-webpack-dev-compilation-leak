import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route28() {
  return (
    <>
      <h1>{title("/route-28")}</h1>
      <Counter start={28} />
      <Table seed={28} />
    </>
  );
}
