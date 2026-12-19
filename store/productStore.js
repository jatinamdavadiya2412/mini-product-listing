import { create } from "zustand";

const useProductStore = create((set) => ({
  searchText: "",
  selectedCategory: "All",

  setSearchText: (text) =>
    set({ searchText: text }),

  setSelectedCategory: (category) =>
    set({ selectedCategory: category }),
}));

export default useProductStore;