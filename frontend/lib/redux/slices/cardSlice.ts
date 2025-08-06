import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Book } from "@/lib/types";
type CardItem = Book & { count: number };

const cardSlice = createSlice({
  name: "card",
  initialState: [] as CardItem[],
  reducers: {
    addItem: (state, action: PayloadAction<Book>) => {
      const existingItem = state.find((item) => item.id === action.payload.id);
      if (existingItem) {
        existingItem.count += 1;
      } else {
        state.push({ ...action.payload, count: 1 });
      }
    },
    extractItem: (state, action: PayloadAction<{ id: string }>) => {
      const index = state.findIndex((item) => item.id === action.payload.id);
      if (index !== -1) {
        if (state[index].count > 1) {
          state[index].count -= 1;
        } else {
          state.splice(index, 1); // Remove item if count == 1
        }
      }
    },
    clearCard: () => {
      return [];
    },
  },
});

export const { addItem, extractItem, clearCard } = cardSlice.actions;
/*
if we right console.log(cardSlice.actions)
{
  addItem: function(payload) { return { type: 'card/addItem', payload } },
  extractItem: function(payload) { return { type: 'card/extractItem', payload } },
  clearCard: function() { return { type: 'card/clearCard' } },
}*/
export default cardSlice.reducer;
/*
function reducer(state = initialState, action) {
  switch(action.type) {
    case 'cart/addToCart':
      // logic to add item to cart
      return updatedState;
    case 'cart/removeFromCart':
      // logic to remove item
      return updatedState;
    case 'cart/clearCart':
      // logic to clear cart
      return updatedState;
    default:
      return state;
  }
}*/
