import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route03() {
  return (
    <>
      <h1>{title("/route-03")}</h1>
      <Counter start={3} />
      <Table seed={3} />
    </>
  );
}
