import { create } from 'zustand'

// Set by ArticleView, read by search and chat
export const useArticleStore = create((set) => ({
  articleId: null,
  setArticleId: (articleId) => set({ articleId }),
}))
