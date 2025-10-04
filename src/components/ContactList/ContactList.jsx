import { useDispatch, useSelector } from 'react-redux';
import { StyledBtnDelete, StyledItem, StyledList } from './ContactList.styled';
import { selectContacts, selectFilter } from '../../redux/selector';
import { deleteContact } from '../../redux/contactsSlice';

export const ContactList = () => {
  const contacts = useSelector(selectContacts);
  const filter = useSelector(selectFilter);
  const dispatch = useDispatch();

  const getFilteredData = () => {
    return contacts.filter((el) =>
      el.name.toLowerCase().includes(filter.toLowerCase().trim())
    );
  };

  const filteredData = getFilteredData();
  return (
    <StyledList>
      {filteredData.map(({ id, name, number }) => (
        <StyledItem key={id}>
          <span>
            {name}: {number}
          </span>
          <StyledBtnDelete
            type="button"
            onClick={() => dispatch(deleteContact(id))}
          >
            Delete
          </StyledBtnDelete>
        </StyledItem>
      ))}
    </StyledList>
  );
};
