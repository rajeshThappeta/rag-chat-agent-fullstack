// Hard-coded data used until the backend is connected
export const sampleArticleId = '6b2b52a0c4f1a2b3c4d5e6f7'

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
