import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route30() {
  return (
    <>
      <h1>{title("/route-30")}</h1>
      <Counter start={30} />
      <Table seed={30} />
    </>
  );
}
