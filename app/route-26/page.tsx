import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route26() {
  return (
    <>
      <h1>{title("/route-26")}</h1>
      <Counter start={26} />
      <Table seed={26} />
    </>
  );
}
