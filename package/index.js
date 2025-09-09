import { createServerFn } from "@tanstack/react-start";

export const getMessage = createServerFn().handler(() => {
  return "Server function in dependency";
});
