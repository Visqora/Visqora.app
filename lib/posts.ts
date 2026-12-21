export const posts = [{
  slug: 'test-order-automation',
  title: 'How to test order automation before going live',
  description: 'Use a sample order to check duplicate deliveries, late events and partial failures before connecting your storefront to inventory software.',
  steps: [
    ['Write down the expected result', 'In a test environment, start with ten available units of one SKU. Create order A for two units. Assuming stock is reserved on acceptance, expect eight available and two reserved. Check both values and the reservation record. A correct total alone can hide an incorrect allocation.'],
    ['Replay the same event', 'Deliver the order twice. The second delivery should leave eight available. Store a unique event identifier with the inventory change in one transaction. Also test a fresh event ID for the same order and line. A second message should not create a second reservation for that line.'],
    ['Interrupt the acknowledgement', 'Simulate a timeout after the inventory system accepts the reservation. Before retrying, look up the reservation by its original reference. If the result is uncertain, queue it for review. A timeout tells you what the caller observed, not whether the write succeeded.'],
    ['Reverse the event order', 'Cancel order A and then replay its older acceptance. Expect ten available units and no active reservation. Compare source versions or fetch the current order state before applying a late update. Record the reason for skipping it.'],
    ['Run in parallel before switching over', 'Calculate proposed changes without writing them to live inventory. Compare them with the manual process at the same cutoff time. Investigate each mismatch by order, SKU and event ID. Assign someone to pause writes and reconcile open orders if the two systems diverge.'],
  ],
  links: [['/services/automation', 'Workflow automation services'], ['/work/atomquest', 'Inventory management with AtomQuest']],
}]
