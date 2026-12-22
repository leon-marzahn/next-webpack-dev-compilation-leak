import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route06() {
  return (
    <>
      <h1>{title("/route-06")}</h1>
      <Counter start={6} />
      <Table seed={6} />
    </>
  );
}
