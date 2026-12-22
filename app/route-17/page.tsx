import { Counter } from "../../components/counter";
import { Table } from "../../components/table";
import { title } from "../../lib/format";

export default function Route17() {
  return (
    <>
      <h1>{title("/route-17")}</h1>
      <Counter start={17} />
      <Table seed={17} />
    </>
  );
}
