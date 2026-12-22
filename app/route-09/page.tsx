import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route09() {
  return (
    <>
      <h1>{title("/route-09")}</h1>
      <Counter start={9} />
      <Table seed={9} />
    </>
  );
}
