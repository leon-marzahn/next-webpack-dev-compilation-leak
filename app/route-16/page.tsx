import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route16() {
  return (
    <>
      <h1>{title("/route-16")}</h1>
      <Counter start={16} />
      <Table seed={16} />
    </>
  );
}
