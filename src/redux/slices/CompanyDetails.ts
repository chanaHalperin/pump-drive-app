import { createSlice } from '@reduxjs/toolkit';

interface CompanyDetails {

}

interface CompanyState {
    companyDetails: CompanyDetails | null;
}

const initialState: CompanyState = {
    companyDetails: null,
};

const CompanyDetailsSlice = createSlice({
    name: 'company',
    initialState,
    reducers: {

    },
});

//After there are functions, remove the indentation.
// export const {  } = CompanyDetailsSlice.actions;

export default CompanyDetailsSlice.reducer;
