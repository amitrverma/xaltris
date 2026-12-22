export const requirement = "Allow customers to cancel their orders."

export const perspectives = [
  {
    name: "Business",
    question: "When is an order eligible for cancellation?",
    effect: "If orders may only be cancelled before dispatch, both the shipment process and the customer screen need to reflect the same rule.",
    related: [2, 3],
  },
  {
    name: "Product",
    question: "Can customers cancel just one item?",
    effect: "Allowing partial cancellation changes the way individual items, discounts and refund amounts are recorded.",
    related: [4, 5],
  },
  {
    name: "UX",
    question: "What should the customer see?",
    effect: "The order may be cancelled while the refund is still pending. The customer needs to understand both states.",
    related: [5, 8],
  },
  {
    name: "Architecture",
    question: "What if dispatch starts at the same time?",
    effect: "The software needs to handle cancellation and dispatch together so a cancelled order is not inadvertently shipped.",
    related: [0, 7],
  },
  {
    name: "Data",
    question: "What information do we need to retain?",
    effect: "Keeping the order, cancellation and refund records lets support understand what happened and recover when needed.",
    related: [5, 8],
  },
  {
    name: "Integration",
    question: "How do we work with the payment provider?",
    effect: "The refund request, its cost and its eventual result all need to be accounted for in the software.",
    related: [4, 9],
  },
  {
    name: "Security",
    question: "Who is allowed to cancel?",
    effect: "Only someone with permission should be able to cancel an eligible order. The software must check this, not just hide a button.",
    related: [0, 4],
  },
  {
    name: "Quality",
    question: "What if someone retries the request?",
    effect: "Repeated requests should not trigger a second refund. This shapes how the feature is built and how it is tested.",
    related: [3, 5],
  },
  {
    name: "Operations",
    question: "What if a refund fails?",
    effect: "Support needs to see which refunds have failed and recover them without cancelling the order again.",
    related: [4, 5],
  },
  {
    name: "Commercial",
    question: "Who absorbs non-refundable payment charges?",
    effect: "The agreed policy changes the amount refunded and the explanation shown to the customer.",
    related: [0, 2],
  },
] as const

export const comparison = {
  title: 'Not all iteration is the same.',
  rework: {
    title: 'Avoidable rework',
    steps: ['Design and build', 'Discover an avoidable omission', 'Revisit design and code'],
    outcome: 'Time spent revisiting earlier work',
  },
  iteration: {
    title: 'Productive iteration',
    steps: ['Design and build', 'Learn through testing and use', 'Refine and extend software'],
    outcome: 'Time spent moving the software forward',
  },
} as const
