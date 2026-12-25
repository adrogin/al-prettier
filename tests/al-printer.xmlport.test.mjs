import { describe, it } from 'mocha';
import { expect } from 'chai';
import { alFormat } from './testUtils.mjs';

describe('Basic XMLPort structure', () => {
    it('Minimal XMLPort with properties', () => {
        const code = `
xmlport 50000 ImportExportXml {
    Caption = 'Dummy XML Port';
    FormatEvaluate = Xml;
    UseDefaultNamespace = true;
}
`;

        const expected = `xmlport 50000 ImportExportXml
{
  Caption = 'Dummy XML Port';
  FormatEvaluate = Xml;
  UseDefaultNamespace = true;
}
`;

        return alFormat(code).then(formattedCode => expect(formattedCode).to.equal(expected));
    });

    it('XMLPort with simple schema', () => {
        const code = `
xmlport 50001 MyTestXmlPort
{
    FormatEvaluate = Xml;
    UseDefaultNamespace = true;
    schema{
        textelement(RootNode){
            tableelement(TableElement; "TableElement Source")
            {
                MinOccurs = Zero;
                UseTemporary = true;
                fieldelement(DocumentNo; TableElement."Document No.")
                {
                MinOccurs = Zero;
    }}}
    }}
`;

        const expected = `xmlport 50001 MyTestXmlPort
{
  FormatEvaluate = Xml;
  UseDefaultNamespace = true;

  schema
  {
    textelement(RootNode)
    {
      tableelement(TableElement; "TableElement Source")
      {
        MinOccurs = Zero;
        UseTemporary = true;

        fieldelement(DocumentNo; TableElement."Document No.")
        {
          MinOccurs = Zero;
        }
      }
    }
  }
}
`;

        return alFormat(code).then(formattedCode => expect(formattedCode).to.equal(expected));
    });

    it('Multiple field elements', () => {
        const code = `
xmlport 50001 MyTestXmlPort
{
    schema{
        textelement(RootNode){
            tableelement(TableElement; "TableElement Source")
            {
                fieldelement(DocumentType; TableElement."Document Type")
                {}
                fieldelement(DocumentNo; TableElement."Document No.")
                {}
                fieldelement(DocumentDate; TableElement."Document Date")
                {}
                }}}}
`;

        const expected = `xmlport 50001 MyTestXmlPort
{
  schema
  {
    textelement(RootNode)
    {
      tableelement(TableElement; "TableElement Source")
      {
        fieldelement(DocumentType; TableElement."Document Type") { }
        fieldelement(DocumentNo; TableElement."Document No.") { }
        fieldelement(DocumentDate; TableElement."Document Date") { }
      }
    }
  }
}
`;

        return alFormat(code).then(formattedCode => expect(formattedCode).to.equal(expected));
    });

    it('Field element with properties and triggers', () => {
        const code = `
xmlport 50001 MyTestXmlPort
{
    schema{
        textelement(RootNode){
            tableelement(TableElement; "TableElement Source")
            {
                XmlName = 'XmlElementName';
                UseTemporary = true;
                fieldelement(DocumentType; TableElement."Document Type")
                {
                  MinOccurs = Zero;
                  MaxOccurs = Unbounded;
                  trigger OnAfterAssignField()
                  begin
                  end;
                }
                  trigger OnAfterGetRecord()
                  begin
                  end;
                }}}}
`;

        const expected = `xmlport 50001 MyTestXmlPort
{
  schema
  {
    textelement(RootNode)
    {
      tableelement(TableElement; "TableElement Source")
      {
        XmlName = 'XmlElementName';
        UseTemporary = true;

        fieldelement(DocumentType; TableElement."Document Type")
        {
          MinOccurs = Zero;
          MaxOccurs = Unbounded;

          trigger OnAfterAssignField()
          begin
          end;
        }

        trigger OnAfterGetRecord()
        begin
        end;
      }
    }
  }
}
`;

        return alFormat(code).then(formattedCode => expect(formattedCode).to.equal(expected));
    });

    it('Field element with triggers and no properties', () => {
        const code = `
xmlport 50001 MyTestXmlPort
{
    schema{
        textelement(RootNode){
            tableelement(TableElement; "TableElement Source")
            {
                fieldelement(DocumentType; TableElement."Document Type")
                {
                  trigger OnAfterAssignField()
                  begin
                  end;
                  trigger OnBeforePassField()
                  begin
                  end;
                }
                }}}}
`;

        const expected = `xmlport 50001 MyTestXmlPort
{
  schema
  {
    textelement(RootNode)
    {
      tableelement(TableElement; "TableElement Source")
      {
        fieldelement(DocumentType; TableElement."Document Type")
        {
          trigger OnAfterAssignField()
          begin
          end;

          trigger OnBeforePassField()
          begin
          end;
        }
      }
    }
  }
}
`;

        return alFormat(code).then(formattedCode => expect(formattedCode).to.equal(expected));
    });

    it('XmlPort with request page', () => {
        const code = `
xmlport 50001 MyTestXmlPort
{
    schema{
        textelement(RootNode){
            tableelement(TableElement; "TableElement Source")
            {
                fieldelement(DocumentType; TableElement."Document Type")
                {}
            }}}
    requestpage {
    layout{
            area(content)
            {
                group(Control2)
                {
                    ShowCaption = false;
                    field("SalesInvoiceHeader.""No."""; SalesInvoiceHeader."No.")
                    {
                        ApplicationArea = Basic, Suite;
                        Caption = 'Sales Invoice No.';
                        TableRelation = "Sales Invoice Header";
                    }
                }
            }
    }
    }
}
`;

        const expected = `xmlport 50001 MyTestXmlPort
{
  schema
  {
    textelement(RootNode)
    {
      tableelement(TableElement; "TableElement Source")
      {
        fieldelement(DocumentType; TableElement."Document Type") { }
      }
    }
  }

  requestpage
  {
    layout
    {
      area(content)
      {
        group(Control2)
        {
          ShowCaption = false;

          field("SalesInvoiceHeader.""No."""; SalesInvoiceHeader."No.")
          {
            ApplicationArea = Basic, Suite;
            Caption = 'Sales Invoice No.';
            TableRelation = "Sales Invoice Header";
          }
        }
      }
    }
  }
}
`;

        return alFormat(code).then(formattedCode => expect(formattedCode).to.equal(expected));
    });

    it('TextAttribute node inside a tableelement', () => {
        const code = `
xmlport 10012880 "LSC POS Fiscal Transaction"
{
    schema
    {
        tableelement(SourceTableName; "XML Source Table")
        {
            XmlName = 'Transaction';
            fieldattribute(Payment; SourceTableName.Payment)
            {
            }
            textattribute(CurrencyInfo)
            {}
        }
    }
}
`;

        const expected = `xmlport 10012880 "LSC POS Fiscal Transaction"
{
  schema
  {
    tableelement(SourceTableName; "XML Source Table")
    {
      XmlName = 'Transaction';

      fieldattribute(Payment; SourceTableName.Payment) { }
      textattribute(CurrencyInfo) { }
    }
  }
}
`;

        return alFormat(code).then(formattedCode => expect(formattedCode).to.equal(expected));
    });
});

describe('Nested XMLPort elements', () => {
    it('TableElement inside TableElement', () => {
        const code = `
xmlport 50000 ImportExportXml {
    schema
    {
        textelement(Root)
        {
            tableelement(DocumentHeader; "Document Header")
            {
                tableelement("Document Line"; "Document Line")
                {
                    LinkFields = Code = field(Code);
                    LinkTable = DocumentHeader;
                    MinOccurs = Zero;
                    fieldelement(Code; DocumentLine.Code) {}
                }
            }
        }
    }
}
`;

        const expected = `xmlport 50000 ImportExportXml
{
  schema
  {
    textelement(Root)
    {
      tableelement(DocumentHeader; "Document Header")
      {
        tableelement("Document Line"; "Document Line")
        {
          LinkFields = Code = field(Code);
          LinkTable = DocumentHeader;
          MinOccurs = Zero;

          fieldelement(Code; DocumentLine.Code) { }
        }
      }
    }
  }
}
`;

        return alFormat(code).then(formattedCode => expect(formattedCode).to.equal(expected));
    });

    it('Nested TableElement with multiple linked fields in the LinkFields property', () => {
        const code = `
xmlport 50000 ImportExportXml {
    schema
    {
        tableelement(DocumentHeader; "Document Header")
        {
            tableelement("Document Line"; "Document Line")
            {
                LinkFields=Code=field(Code),Type=field(Type);
                LinkTable = DocumentHeader;
            }
        }
    }
}
`;

        const expected = `xmlport 50000 ImportExportXml
{
  schema
  {
    tableelement(DocumentHeader; "Document Header")
    {
      tableelement("Document Line"; "Document Line")
      {
        LinkFields = Code = field(Code), Type = field(Type);
        LinkTable = DocumentHeader;
      }
    }
  }
}
`;

        return alFormat(code).then(formattedCode => expect(formattedCode).to.equal(expected));
    });

    it('Table element with a namespace in the source table name', () => {
        const code = `xmlport 50000 MyXmlPort
{
    schema
    {
        textelement(Root)
        {
            tableelement(CapLedgEntry; Microsoft.Manufacturing.Capacity."Capacity Ledger Entry")
            {
                XmlName = 'CapLedgEntry';
            }
        }
    }
}
`;

        return alFormat(code, { tabWidth: 4 }).then(formattedCode =>
            expect(formattedCode).to.equal(code))
    });
});
