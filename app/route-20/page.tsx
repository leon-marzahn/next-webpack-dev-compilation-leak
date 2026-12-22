import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route20() {
  return (
    <>
      <h1>{title("/route-20")}</h1>
      <Counter start={20} />
      <Table seed={20} />
    </>
  );
}
