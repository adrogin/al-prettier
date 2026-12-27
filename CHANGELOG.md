# Changelog

## Version v0.7.0

### Performance

- Parsing of large and complex files is significantly faster. The slowest files tested, which used to take between 5 and 28 seconds to parse, now take one second or less.

### Parsing & formatting fixes

- Alternative versions of a procedure signature in `#if`..`#else` blocks
- Alternative `else` branches of a **case** statement in `#if`..`#else` blocks
- **Asserterror** followed by an empty statement (`asserterror;`)
- Wildcard object names in permission sets, e.g. `codeunit * = X`
- Unquoted names with namespaces in **DotNet** assembly definitions and XMLport table elements
- **TestPage** and **TestRequestPage** variables referencing the page by ID, e.g. `TestPage 315`
- Separators in repeater controls
- Triggers, variables and procedures in the request page of a report extension
- Extra byte order mark at the beginning of a file no longer causes a parser error
- `else` following a terminated `if` statement in the last branch of a **case** statement is now printed as the `else` branch of the **case**, not of the `if`
- When a table had multiple field groups, the formatter printed the first one repeatedly instead of the others. All field groups are now printed correctly.
- Empty `modify()` blocks in table extensions no longer crash the formatter
- Files containing only comments no longer crash the formatter
- Procedures separated by global variables are now printed with a blank line between them when the variables are grouped

### VS Code extension

- The "ALPrettier" output channel no longer opens automatically when a file can't be formatted. Error details are still written to the channel.

## Version v0.6.1

- Support for new functionality in runtime 18: default interface implementation directly in the interface object.

## Version v0.6.0

### New features

- New formatting option `wrapOneParameterPerLine` allows to choose printing style for long lists of procedure parameters exceeding the max print width: whether to print each parameter on a separate line or fit as many as possible into the maximum line width.

### Formatting fix

- When `collapseEmptyBraces` option is enabled, braces without content are printed with a whitespace between them: `{ }` instead of `{}`. This is done to align printing with the Microsoft default formatter and AZ Code Outline.

## Version v0.5.1

### New features

- **DotNet** assembly definitions (`dotnet { assembly(...) { ... } }`, including `type()` declarations) can now be parsed and formatted.

### Parsing & formatting fixes
- Views in page extensions: page extensions can now add new views (`addfirst`/`addlast`), move existing views (`moveafter`/`movebefore`), and define analysis views.
- Page area properties (e.g. `Description`) are now parsed and printed, separated from the area's content elements.
- **OrderBy** property now supports ordering on multiple columns per direction, e.g. `OrderBy = descending(Column1, Column2), ascending(Column3, Column4);`.
- Comments placed around an interface header are now printed correctly.

## Version v0.5.0

### New features

- Batch formatting commands: new commands to format every .al file in the current folder or the whole workspace, with a cancellable progress notification.
- Dedicated output channel: parser errors are now reported once — in a new "ALPrettier" output channel — with file name, line, column, and the offending symbol.

### Parsing & formatting fixes
- **CalcFormula**: filter/upperlimit field references
- **CalcFormula** used as an identifier in expressions
- Nested parentheses in relation filter expressions now parse and print correctly
- Logical in expressions can now be combined with and/or (e.g. `X in [A, B, C] and (Y = Z)`, `if true in [A or B or C]` inside in brackets)
- **RunPageLink** property with a filter and an empty const() expression no longer fails to parse
- Page extension actions can add triggers - fixed parser error
- **OptionOrdinalValues** property
- Negative integer filters in table relations
- Verbatim strings in code statements
- Page labels in repeater controls
- Control add-in procedure/event attributes
- The **System** object in permission sets
- **FileUploadAction** in pages
- **CalcFormula** with an upperlimit filter
- **AddBefore/AddAfter** in report extension datasets
- Fixed parsing and formatting of cue groups inside grid controls
- Pragma directive placement in trigger lists now print correctly
- Trailing comments on the last procedure parameter no longer get displaced past the closing parenthesis.