import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route08() {
  return (
    <>
      <h1>{title("/route-08")}</h1>
      <Counter start={8} />
      <Table seed={8} />
    </>
  );
}
