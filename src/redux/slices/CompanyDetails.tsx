import { createSlice } from '@reduxjs/toolkit';
// import type { PayloadAction } from '@reduxjs/toolkit';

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

export const {  } = CompanyDetailsSlice.actions;

export default CompanyDetailsSlice.reducer;
