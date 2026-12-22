import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route15() {
  return (
    <>
      <h1>{title("/route-15")}</h1>
      <Counter start={15} />
      <Table seed={15} />
    </>
  );
}
