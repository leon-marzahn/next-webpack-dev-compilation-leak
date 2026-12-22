import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route21() {
  return (
    <>
      <h1>{title("/route-21")}</h1>
      <Counter start={21} />
      <Table seed={21} />
    </>
  );
}
