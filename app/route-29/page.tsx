import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route29() {
  return (
    <>
      <h1>{title("/route-29")}</h1>
      <Counter start={29} />
      <Table seed={29} />
    </>
  );
}
