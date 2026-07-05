import { Beliefs } from "@/components/sections/Beliefs";
import { Current } from "@/components/sections/Current";
import { Dream } from "@/components/sections/Dream";
import { Hobbies } from "@/components/sections/Hobbies";
import { Knowledge } from "@/components/sections/Knowledge";

export function Thinking() {
  return (
    <>
      <Beliefs />
      <Current />
      <Dream />
      <Hobbies />
      <Knowledge />
    </>
  );
}
