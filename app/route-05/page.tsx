import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route05() {
  return (
    <>
      <h1>{title("/route-05")}</h1>
      <Counter start={5} />
      <Table seed={5} />
    </>
  );
}
