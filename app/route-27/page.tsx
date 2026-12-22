import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route27() {
  return (
    <>
      <h1>{title("/route-27")}</h1>
      <Counter start={27} />
      <Table seed={27} />
    </>
  );
}
