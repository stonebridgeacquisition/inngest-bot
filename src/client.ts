import { Inngest } from "inngest";

/**
 * Initialize the Inngest client
 * See https://www.inngest.com/docs/sdk/overview for SDK docs
 */
export const inngest = new Inngest({
  id: "salim-automates-bot",
  name: "Salim Automates Bot",
  // Automatically use INNGEST_EVENT_KEY and INNGEST_SIGNING_KEY from env
});
