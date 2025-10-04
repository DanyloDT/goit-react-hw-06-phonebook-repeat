import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  contacts: [],
};

const addPrepare = ({ name, number }) => {
  return {
    payload: {
      id: crypto.randomUUID(),
      name,
      number,
    },
  };
};

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addContact: {
      reducer: (state, action) => {
        state.contacts.push(action.payload);
      },
      prepare: addPrepare,
    },
    deleteContact: (state, action) => {
      state.contacts = state.contacts.filter(
        (contact) => contact.id !== action.payload
      );
    },
  },
});

// Action creators are generated for each case reducer function
export const { addContact, deleteContact } = contactsSlice.actions;

export const contactsReducer = contactsSlice.reducer;
