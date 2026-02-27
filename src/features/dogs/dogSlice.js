import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchBreeds = createAsyncThunk(
  "dogs/fetchBreeds",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("https://dog.ceo/api/breeds/list/all");
      const data = await res.json();
      return Object.keys(data.message);
    } catch {
      return rejectWithValue("Failed to fetch breeds");
    }
  }
);

export const fetchBreedImages = createAsyncThunk(
  "dogs/fetchBreedImages",
  async (breed, { rejectWithValue }) => {
    try {
      const res = await fetch(
        `https://dog.ceo/api/breed/${breed.toLowerCase()}/images`
      );
      const data = await res.json();

      if (data.status !== "success") {
        return rejectWithValue("Breed not found");
      }

      return data.message;
    } catch {
      return rejectWithValue("Failed to fetch images");
    }
  }
);

const dogSlice = createSlice({
  name: "dogs",
  initialState: {
    breeds: [],
    images: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBreeds.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBreeds.fulfilled, (state, action) => {
        state.loading = false;
        state.breeds = action.payload;
      })
      .addCase(fetchBreeds.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchBreedImages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBreedImages.fulfilled, (state, action) => {
        state.loading = false;
        state.images = action.payload;
      })
      .addCase(fetchBreedImages.rejected, (state, action) => {
        state.loading = false;
        state.images = [];
        state.error = action.payload;
      });
  },
});

export default dogSlice.reducer;