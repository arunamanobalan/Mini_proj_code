import { createSlice } from "@reduxjs/toolkit";




const sampleArticles = [
  {
    id: "a1b2c3d4",
    title: "The Honest Woodcutter",
    content:
      "Once upon a time, a poor woodcutter was cutting wood near a river. Suddenly, his axe fell into the river. He was very sad and started crying. A river spirit appeared and asked what happened. The woodcutter explained his problem. The spirit brought a golden axe, but he said it was not his. Then she brought a silver axe, but again he refused. Finally, she brought his iron axe. He happily accepted it. The spirit was impressed by his honesty and gave him all three axes as a reward.",
    summary:
      "A woodcutter loses his axe, but his honesty earns him gold and silver axes.",
    tags: ["moral", "story", "honesty"],
    image:
      "https://images.unsplash.com/photo-1529070538774-1843cb3265df",
    publishedAt: new Date().toISOString(),
    author: {
      username: "Mano",
      email: "mano@example.com",
    },
  },

  {
    id: "b2c3d4e5",
    title: "The Boy Who Cried Wolf",
    content:
      "A shepherd boy was given the job of watching sheep. He felt bored, so he shouted 'Wolf! Wolf!' to trick villagers. The villagers came running but found no wolf. He laughed. He repeated this many times. One day, a real wolf came. The boy shouted for help, but no one believed him. The wolf attacked the sheep, and the boy learned a hard lesson.",
    summary:
      "A boy loses trust by lying repeatedly, so no one believes him when danger is real.",
    tags: ["moral", "truth", "story"],
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    publishedAt: new Date().toISOString(),
    author: {
      username: "Mithra",
      email: "mithra@example.com",
    },
  },

  {
    id: "c3d4e5f6",
    title: "The Thirsty Crow",
    content:
      "A thirsty crow was searching for water on a hot day. He found a pot with very little water inside. He tried to drink but could not reach it. Then he got an idea. He picked small stones and dropped them into the pot one by one. Slowly, the water level rose. Finally, the crow drank the water and flew away happily.",
    summary:
      "A clever crow uses stones to raise water level and solve his problem.",
    tags: ["wisdom", "story", "problem-solving"],
    image:
      "https://images.unsplash.com/photo-1501706362039-c06b2d715385",
    publishedAt: new Date().toISOString(),
    author: {
      username: "Lishara",
      email: "lisha@example.com",
    },
  },
];

const initialState = {
  articles: sampleArticles,
  drafts: [],
  editDraft: null,
  search: "",
};
const articleSlice = createSlice({
  name: "articles",
  initialState,

  reducers: {
    publishArticle: (state, action) => {
      state.articles.push(action.payload);
    },

    saveDraft: (state, action) => {
      const existingIndex = state.drafts.findIndex(
        (d) => d.id === action.payload.id
      );

      if (existingIndex !== -1) {
        state.drafts[existingIndex] = {
          ...action.payload,
        };
      } else {
        state.drafts.push({
          ...action.payload,
          id: action.payload.id ?? crypto.randomUUID(),
        });
      }
    },

    setEditDraft: (state, action) => {
      state.editDraft = action.payload;
    },

    clearEditDraft: (state) => {
      state.editDraft = null;
    },

    deleteDraft: (state, action) => {
      state.drafts = state.drafts.filter(
        (draft) => String(draft.id) !== String(action.payload)
      );
    },
    setSearch: (state, action) => {
      state.search = action.payload;
    },
  },
});

export const { publishArticle, saveDraft, setEditDraft, clearEditDraft,deleteDraft,setSearch } = articleSlice.actions;

export default articleSlice.reducer;