import { formData } from "@/app/(public)/create/action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import React from "react";

const page = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <form action={formData}>
        <label className="font-semibold" htmlFor="title">
          Title
        </label>
        <Input className="mb-4" type="text" placeholder="title" name="title" />

        <label className="font-semibold" htmlFor="">
          Description
        </label>
        <Textarea placeholder="Type your message here." name="description" />

        <Button className="font-semibold mt-4">Create</Button>
      </form>
    </div>
  );
};

export default page;
