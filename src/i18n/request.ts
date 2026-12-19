import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async () => {
  const locale = "hi";

  return {
    locale,
    messages: (await import("../messages/hi.json")).default,
  };
});
