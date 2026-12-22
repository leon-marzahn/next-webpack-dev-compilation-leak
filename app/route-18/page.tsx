import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route18() {
  return (
    <>
      <h1>{title("/route-18")}</h1>
      <Counter start={18} />
      <Table seed={18} />
    </>
  );
}
