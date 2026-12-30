// Hard-coded data used until the backend is connected
// Same fields as the API: the list uses preview, a single article uses content
export const sampleArticles = [
  {
    _id: '6b2b52a0c4f1a2b3c4d5e6f7',
    title: 'JavaScript Closures',
    preview: 'A closure lets a function keep access to the variables of its outer scope, even after the ...',
    content:
      'A closure lets a function keep access to the variables of its outer scope, even after the outer function has returned. Closures are commonly used for data privacy and callbacks.',
  },
  {
    _id: '6b2b52a0c4f1a2b3c4d5e6f8',
    title: 'Intermittent Fasting',
    preview: 'Intermittent fasting is an eating pattern that cycles between periods of fasting and ...',
    content:
      'Intermittent fasting is an eating pattern that cycles between periods of fasting and eating. Common methods include the 16/8 method and the 5:2 diet.',
  },
  {
    _id: '6b2b52a0c4f1a2b3c4d5e6f9',
    title: 'React Hooks',
    preview: 'Hooks let function components use state and other React features. useState stores a value ...',
    content:
      'Hooks let function components use state and other React features. useState stores a value and useEffect runs code after rendering.',
  },
]

export const sampleSearchResult = {
  answer:
    'A closure lets a function keep access to the variables of its outer scope, even after the outer function has returned.',
  relevantChunks: [
    { chunkIndex: 0, score: 0.87, chunkText: 'A closure is a function bundled with references to its surrounding state.' },
    { chunkIndex: 1, score: 0.71, chunkText: 'Closures are commonly used for data privacy and callbacks.' },
  ],
}

export const sampleChatReply = {
  answer: 'This is a sample reply. The real answer will come from the backend.',
  toolResult: { name: 'search_academic_papers' },
}

export const sampleResearchResult = {
  answer:
    'This is a sample summary. The research agent will combine published papers, clinical trials and drug safety information.',
  toolsUsed: [
    { name: 'search_biomedical_papers' },
    { name: 'search_clinical_trials' },
    { name: 'get_drug_safety_information' },
  ],
}
