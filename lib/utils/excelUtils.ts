import ExcelJS from 'exceljs';
import { Ingredient } from '../types';

export const generateIngredientsExcel = async (): Promise<Blob> => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Ingredients Template');

    // Define headers
    const headers = [
        'Sl No',
        'Name*',
        'Description',
        'Type*',
        'Item Type',
        'Category*',
        'Subcategory',
        'concentration/viscosity',
        'Flavor',
        'Color',
        'Aroma',
        'pH Level',
        'Preservatives (Yes/No)',
        'Preservation Method',
        'Shelf Life (days)',
        'Storage Instructions',
        'Storage Temperature',
        'allergen',
        'hazard_classification',
        'Storage Location*',
        'unit',
        'cost per unit',
        'Min Usage',
        'Max Usage',
        'Alternative Ingredients (comma separated names)',
    ];

    // Add headers
    const headerRow = worksheet.addRow(headers);

    // Style headers
    headerRow.eachCell((cell) => {
        cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
        cell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: '0A9334' },
        };
        cell.alignment = { vertical: 'middle', horizontal: 'center' };
        cell.border = {
            top: { style: 'thin' },
            left: { style: 'thin' },
            bottom: { style: 'thin' },
            right: { style: 'thin' },
        };
    });

    // Set column widths
    const columnWidths = [
        8, 20, 30, 15, 30, 15, 15, 40, 15, 15, 15, 10, 30, 50, 15, 25, 20, 20, 35, 35, 15, 20, 12, 12, 50,
    ];
    worksheet.columns = columnWidths.map((width, i) => ({
        width,
        key: headers[i],
    }));

    // Data validations
    const typeValidation: ExcelJS.DataValidation = {
        type: 'list',
        allowBlank: false,
        showErrorMessage: true,
        formulae: ['"combo,solo"'],
    };

    const booleanValidation: ExcelJS.DataValidation = {
        type: 'list',
        allowBlank: true,
        showErrorMessage: true,
        formulae: ['"Yes,No"'],
    };

    const storageLocationValidation: ExcelJS.DataValidation = {
        type: 'list',
        allowBlank: false,
        showErrorMessage: true,
        formulae: ['"refrigerator,toppings,peristaltic,ghee_dispenser,garnishing"'],
    };

    // Apply validations to editable rows (2–11)
    for (let i = 2; i <= 11; i++) {
        worksheet.getCell(`D${i}`).dataValidation = typeValidation;
        worksheet.getCell(`M${i}`).dataValidation = booleanValidation;
        worksheet.getCell(`T${i}`).dataValidation = storageLocationValidation;
    }

    // // ✅ Protect sheet while allowing full typing & pasting
    // await worksheet.protect('ingredients@123', {
    //     selectLockedCells: true,
    //     selectUnlockedCells: true,
    //     formatCells: true,
    //     formatColumns: true,
    //     formatRows: true,
    //     insertColumns: true,
    //     insertRows: true,
    //     deleteColumns: true,
    //     deleteRows: true,
    //     sort: true,
    //     autoFilter: true,
    //     pivotTables: false,
    //     objects: true,   // required for paste
    //     scenarios: true, // required for paste
    // });

    // Return Excel buffer
    const buffer = await workbook.xlsx.writeBuffer();
    return new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
};

// ✅ Helper to trigger file download in browser
export const downloadExcel = (buffer: ArrayBuffer, filename: string) => {
    const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
};
