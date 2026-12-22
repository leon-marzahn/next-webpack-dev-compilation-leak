import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route02() {
  return (
    <>
      <h1>{title("/route-02")}</h1>
      <Counter start={2} />
      <Table seed={2} />
    </>
  );
}
