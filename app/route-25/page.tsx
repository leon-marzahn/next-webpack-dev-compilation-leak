import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route25() {
  return (
    <>
      <h1>{title("/route-25")}</h1>
      <Counter start={25} />
      <Table seed={25} />
    </>
  );
}
