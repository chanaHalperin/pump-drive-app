export interface IDropDownList {
    castings: Array<IDropDownListItem>,
    pumps: Array<IDropDownListItem>,
    hoses: Array<IDropDownListItem>,
    concretes: Array<IDropDownListItem>,
    strengths: Array<IDropDownListItem>,
    sedimentations: Array<IDropDownListItem>,
    exposureLevels: Array<IDropDownListItem>,
    aggregates: Array<IDropDownListItem>,
    tzorechs: Array<IDropDownListItem>,
    finishConcretes: Array<IDropDownListItem>,
    payments: Array<IDropDownListItem>,
    paymentStatuses: Array<IDropDownListItem>,
    orderStatuses: Array<IDropDownListItem>,
    pumpStatuses: Array<IDropDownListItem>,
    orderSources: Array<IDropDownListItem>,
    orderStatusesAccess: Array<IDropDownListItem>,
    alertStatuses: Array<IDropDownListItem>,
}

export interface IDropDownListItem{
    KodParit: number,
    TeurParit: string
}