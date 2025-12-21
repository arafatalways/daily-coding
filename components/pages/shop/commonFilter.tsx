"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function CommonFilter({
  data,
  param_text,
}: {
  data: string[];
  param_text: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [value, setValue] = useState<string[]>([]);
  const handleChange = (item: string, e: any) => {
    const params = new URLSearchParams(searchParams.toString());

    if (e.target.checked) {
      const isExist = value.find((v) => v == item);

      if (!isExist) {
        const udateValues = [...value, item];
        setValue(udateValues);

        params.set(param_text, udateValues.toString());
        router.push(`?${params.toString()}`);
        return;
      }
    }

    const updateValues = value.filter((v) => v != item);
    setValue(updateValues);

    params.set(param_text, updateValues.toString());
    router.push(`?${params.toString()}`);
  };
  console.log(value);

  return (
    <ul>
      {data.map((item, index) => (
        <li key={index}>
          <label className="text-sm inline-flex cursor-pointer py-1 hover:text-primary gap-x-1 items-center">
            <input
              onChange={(e) => handleChange(e.target.value, e)}
              type="checkbox"
              value={item}
            />
            <span className="capitalize">{item}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}
