import DynamicTable from "../../../../components/DynamicTable/DynamicTable"



const MediaTable = () =>{


    const tableHeaders = [
        { label: "Header 1", key: "header1" },
        { label: "Header 2", key: "header2" },
        { label: "Header 3", key: "header3" },
    ];

    const tableData = [
        { header1: "Row 1 Col 1", header2: "Row 1 Col 2", header3: "Row 1 Col 3" },
        { header1: "Row 2 Col 1", header2: "Row 2 Col 2", header3: "Row 2 Col 3" },
        { header1: "Row 3 Col 1", header2: "Row 3 Col 2", header3: "Row 3 Col 3" },
    ];

    return <DynamicTable headers={tableHeaders} data={tableData} />;
}