import { RootState } from '../reduxStorage';

export const getSelectedAuthors = () => (state: RootState) =>
    state.assignAuthor.selectedAuthors;
