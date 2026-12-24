# Assign support tickets

Two agents, Alex and Sam, share this queue. They need to see who owns each report.

- Add a nullable assignee to existing tickets with a migration. Keep current records.
- Allow assigning, reassigning and clearing an open ticket in the UI. Persist the change and display the owner after reload.
- Reject unknown agents and changes to resolved tickets in Rails with 422. A resolved ticket retains its last owner.
- Include an Unassigned filter. Client-side filtering is fine. No user accounts or notifications.

## Timebox

Allow 60 minutes after setup. Spend about 10 minutes exploring, 35 implementing,
10 testing and 5 walking through your changes. Add focused automated coverage,
demonstrate the user flow and explain one tradeoff or remaining risk.
Keep unrelated functionality intact. No deployment or authentication work is needed.
