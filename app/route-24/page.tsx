import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route24() {
  return (
    <>
      <h1>{title("/route-24")}</h1>
      <Counter start={24} />
      <Table seed={24} />
    </>
  );
}
