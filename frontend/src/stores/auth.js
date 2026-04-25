import { defineStore } from "pinia";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    isLoggedIn: false,
    user: null, // chứa name, email,...
    role: null, // user | admin
  }),

  getters: {
    isAdmin: (state) => state.role == 2,
    isUser: (state) => state.role == 1,
    isSuperAdmin: (state) => state.role === 3,
  },

  actions: {
    login({ user, role }) {
      this.isLoggedIn = true;
      this.user = user;
      this.role = role;
    },

    logout() {
      this.isLoggedIn = false;
      this.user = null;
      this.role = null;
    },
  },

  persist: true,
});


export const useFilterStore = defineStore("filterStore", {
  state: () => ({
    nxb: "",
    minPrice: 0,
    maxPrice: 1000000,
    theloai: "",
  }),
  actions: {
    resetFilters() {
      this.nxb = "";
      this.theloai = "";
      this.minPrice = 0;
      this.maxPrice = 1000000;
    },
  },
});
