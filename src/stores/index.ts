import { defineStore } from "pinia";
import type { PortfolioData } from "@/types/data";

const apiURL = "https://raw.githubusercontent.com/zubairmoerat/portfolioData/main/data/index.json";

interface State {
    data: PortfolioData | null
    loading: boolean
    error: string | null
}

export const usePortfolioStore = defineStore('portfolioStore', {
    state: (): State => ({
        data: null,
        loading: false,
        error: null
    }),
    getters: {
        experience: (state) => state.data?.experience ?? [],
        skills: (state) => state.data?.skills ?? [],
        projects: (state) => state.data?.projects ?? [],
        badges: (state) => state.data?.badges ?? [],
    },
    actions: {
        async fetchPortfolio() {
            this.loading = true
            this.error = null
            try{
                const response = await fetch(apiURL);
                if(!response.ok){
                    throw new Error(`HTTP error! Status:${response.status}`);
                }
                const json: PortfolioData = await response.json();
                this.data = json;
            }catch(error: any){
                this.error = error.message || "Failed to fetch portfolioData.";
            }finally {
                this.loading = false;
            }
        }
    }
})