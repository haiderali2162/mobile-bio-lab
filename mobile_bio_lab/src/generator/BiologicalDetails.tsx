export interface BioField {
    id: string;
    label: string;
    type: string;
    placeholder: string;
}


// export const biologicalDetailsForm: BioField[] = [
//     {
//         id: 'sampleid',
//         label: 'Sample ID',
//         type: 'text',
//         placeholder: 'Sample ID',
//     },
//     {
//         id: 'date',
//         label: 'Collection Date Time',
//         type: 'date',
//         placeholder: 'Collection Date',
//     },
//     {
//         id: 'time',
//         label: 'Collection Time',
//         type: 'time',
//         placeholder: 'Collection Time',
//     },
//     {
//         id: 'sampletype',
//         label: 'Sample Type',
//         type: 'text',
//         placeholder: 'Sample Type',
//     },
//     {
//         id: 'geolocation',
//         label: 'Geo Location',
//         type: 'text',
//         placeholder: 'Geo Location',
//     },
//     {
//         id: 'fieldcondition',
//         label: 'Field Condition',
//         type: 'text',
//         placeholder: 'Condition',
//     },
// ];

export const biologicalDetailsForm: BioField[] = [
    {
        id: 'sampleid',
        label: 'Sample ID',
        type: 'text',
        placeholder: 'Sample ID',
    },
    {
        id: 'date',
        label: 'Collection Date Time',
        type: 'date',
        placeholder: 'Collection Date',
    },
    {
        id: 'time',
        label: 'Collection Time',
        type: 'time',
        placeholder: 'Collection Time',
    },
    {
        id: 'sampletype',
        label: 'Sample Type',
        type: 'select',
        placeholder: 'Select Sample Type',
    },
    {
        id: 'geolocation',
        label: 'Geo Location',
        type: 'text',
        placeholder: 'Geo Location',
    },
    {
        id: 'fieldcondition',
        label: 'Field Condition',
        type: 'text',
        placeholder: 'Condition',
    },
];
