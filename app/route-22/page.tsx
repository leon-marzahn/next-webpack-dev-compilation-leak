import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route22() {
  return (
    <>
      <h1>{title("/route-22")}</h1>
      <Counter start={22} />
      <Table seed={22} />
    </>
  );
}
