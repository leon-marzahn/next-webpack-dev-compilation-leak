import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route11() {
  return (
    <>
      <h1>{title("/route-11")}</h1>
      <Counter start={11} />
      <Table seed={11} />
    </>
  );
}
