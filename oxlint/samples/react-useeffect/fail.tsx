// 期待結果: oxlint / eslint で error (no-restricted-imports)
import { useEffect, useState } from "react";

export const Fail = () => {
  const [name, setName] = useState("");
  useEffect(() => {
    document.title = name;
  }, [name]);
  return <p>{name}</p>;
};
