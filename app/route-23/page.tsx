import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route23() {
  return (
    <>
      <h1>{title("/route-23")}</h1>
      <Counter start={23} />
      <Table seed={23} />
    </>
  );
}
