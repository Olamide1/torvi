/** Short role names for Meta custom_data.role. Pure, so both browser and server code can import it. */
const ROLE_SHORT: Record<string, string> = {
  product_manager: "pm",
  ops_leader: "ops",
  consultant: "consultant",
};

export function metaRole(role?: string | null): string | undefined {
  if (!role) return undefined;
  return ROLE_SHORT[role] ?? role; // founder / team_lead pass through unchanged
}
