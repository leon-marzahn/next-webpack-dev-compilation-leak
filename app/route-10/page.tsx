import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route10() {
  return (
    <>
      <h1>{title("/route-10")}</h1>
      <Counter start={10} />
      <Table seed={10} />
    </>
  );
}
