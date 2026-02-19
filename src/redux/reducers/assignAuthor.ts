import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthorOrganization {
    id: number;
    name: string;
}

interface Author {
    id: number;
    full_name: string;
    science_id: string;
    organization?: AuthorOrganization;
    position_name?: string;
    affiliation_id?: number;
    organization_entered_manually?: boolean;
}

interface AssignAuthorState {
    selectedAuthors: Author[];
}

const initialState: AssignAuthorState = {
    selectedAuthors: [],
};

export const assignAuthorReducer = createSlice({
    name: 'assignAuthor',
    initialState,
    reducers: {
        addAuthor: (state, { payload }: PayloadAction<Author>) => {
            const authorExists = state.selectedAuthors.some(
                (author) => author.id === payload.id
            );

            if (!authorExists) {
                state.selectedAuthors = [...state.selectedAuthors, payload];
            }
        },

        updateAuthorOrganization: (
            state,
            {
                payload,
            }: PayloadAction<{
                authorId: number;
                organization: AuthorOrganization;
                position_name: string;
                affiliation_id?: number;
            }>
        ) => {
            const authorIndex = state.selectedAuthors.findIndex(
                (author) => author.id === payload.authorId
            );

            if (authorIndex !== -1) {
                state.selectedAuthors[authorIndex] = {
                    ...state.selectedAuthors[authorIndex],
                    organization: payload.organization,
                    position_name: payload.position_name,
                    affiliation_id: payload.affiliation_id,
                    organization_entered_manually: true,
                };
            }
        },

        removeAuthor: (state, { payload }: PayloadAction<number>) => {
            state.selectedAuthors = state.selectedAuthors.filter(
                (author) => author.id !== payload
            );
        },

        setSelectedAuthors: (state, { payload }: PayloadAction<Author[]>) => {
            state.selectedAuthors = payload;
        },

        clearAuthors: (state) => {
            state.selectedAuthors = [];
        },
    },
});

export const {
    addAuthor,
    updateAuthorOrganization,
    removeAuthor,
    setSelectedAuthors,
    clearAuthors,
} = assignAuthorReducer.actions;
export default assignAuthorReducer.reducer;
