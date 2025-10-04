import { Component, useState } from 'react';
import { StyledBtnAdd, StyledForm, StyledInput } from './ContactForm.styled';
import { useDispatch, useSelector } from 'react-redux';
import { addContact } from '../../redux/contactsSlice';
import { selectContacts } from '../../redux/selector';

const INITIAL_STATE = {
  name: '',
  number: '',
};

export const ContactForm = () => {
  const [state, setState] = useState({ ...INITIAL_STATE });
  const { name, number } = state;

  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setState({ ...state, [name]: value });
  };

  const onSubmit = (e) => {
    e.preventDefault();

    const findName = contacts.find(
      (elem) => elem.name.toLowerCase() === name.toLowerCase()
    );
    if (findName) {
      alert(`${name} is already in contacts.`);
      return;
    }

    dispatch(addContact({ name, number }));
    setState({ ...INITIAL_STATE });
  };

  return (
    <StyledForm onSubmit={onSubmit}>
      <StyledInput
        type="text"
        name="name"
        value={name}
        required
        onChange={handleChange}
      />
      <StyledInput
        type="tel"
        name="number"
        value={number}
        required
        onChange={handleChange}
      />
      <StyledBtnAdd>Add</StyledBtnAdd>
    </StyledForm>
  );
};
