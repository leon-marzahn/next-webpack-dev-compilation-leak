import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route19() {
  return (
    <>
      <h1>{title("/route-19")}</h1>
      <Counter start={19} />
      <Table seed={19} />
    </>
  );
}
