import { createSlice } from '@reduxjs/toolkit';

interface CompanyDetails {
    _placeholder?: string;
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

export default CompanyDetailsSlice.reducer;
