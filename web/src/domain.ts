export type Ticket = {
  id: number;
  subject: string;
  customer: string;
  priority: string;
  resolved: boolean;
};
export const status = (t: Pick<Ticket, "resolved" | "priority">) =>
  t.resolved ? "Resolved" : t.priority + " priority";
