import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export type dairy_type = {
  id: number;
  title: string;
  description: string;
  detail: string;
  date: string;
};

type initial = {
  dairies: dairy_type[];
  loading: boolean;
  error: string | null | undefined;
};

export const fetchDairies = createAsyncThunk(
  "dairy/fetchDairies",
  async () => {
    const api = await fetch("/api/fetchDairies");
    if (!api.ok) throw new Error("API is not working");
    const res = await api.json();
    return res as dairy_type[];
  }
);

const initialState: initial = {
  dairies: [],
  loading: false,
  error: null,
};

const dairySlice = createSlice({
  name: "dairy",
  initialState,
  reducers: {
    addDairy: (state, action) => {
      state.dairies.push(action.payload);
    },
    remove:(state,action)=>{
        const dairy=state.dairies.find(item=>item.id===action.payload);
        if(!dairy) return;
        state.dairies=state.dairies.filter((i)=>i.id!==action.payload)
    },
    update:(state,action)=>{
        const {id,title,description,detail,date}=action.payload
        const existing=state.dairies.find(d=>d.id===action.payload.id)
        if(existing){
            existing.id=id;
            existing.title=title;
            existing.description=description;
            existing.detail=detail;
            existing.date=date;
        }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDairies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDairies.fulfilled, (state, action) => {
        state.loading = false;
        state.dairies = action.payload;
      })
      .addCase(fetchDairies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {addDairy,remove,update} = dairySlice.actions
export default dairySlice.reducer;
